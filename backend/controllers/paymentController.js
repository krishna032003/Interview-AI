import crypto from "crypto";
import Razorpay from "razorpay";
import User from "../models/User.js";
import PaymentTransaction from "../models/PaymentTransaction.js";

/** Returns true when global mock payments are enabled or the user's email is in TEST_USER_EMAILS. */
const isMockAllowedForUser = async (userId) => {
  if (process.env.ALLOW_MOCK_PAYMENT === "true") return true;
  const allowlist = (process.env.TEST_USER_EMAILS || "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (allowlist.length === 0) return false;
  const user = await User.findById(userId).select("email").lean();
  return Boolean(user?.email && allowlist.includes(user.email.trim().toLowerCase()));
};

// GET /api/payment/balance
export const getCreditsBalance = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const user = await User.findById(userId).select("credits username email");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const pricePerCredit = parseInt(process.env.CREDIT_PRICE_INR || "100", 10);

    // If credits field is undefined for older users, set it to default 10
    if (user.credits === undefined || user.credits === null) {
      user.credits = 10;
      await user.save();
    }

    return res.json({
      success: true,
      credits: user.credits,
      pricePerCredit,
    });
  } catch (error) {
    console.error("Error fetching credits balance:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// POST /api/payment/create-order
export const createRazorpayOrder = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { creditsCount } = req.body;
    const numCredits = parseInt(creditsCount, 10);

    if (isNaN(numCredits) || numCredits < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid credits count. Please enter a number greater than 0.",
      });
    }

    const pricePerCredit = parseInt(process.env.CREDIT_PRICE_INR || "100", 10);
    const totalAmountINR = numCredits * pricePerCredit;
    const amountInPaise = totalAmountINR * 100; // Razorpay expects amount in paise

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const allowMockPayment = await isMockAllowedForUser(userId);

    let order;
    let isMock = false;

    if (allowMockPayment) {
      order = {
        id: `order_mock_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        amount: amountInPaise,
        currency: "INR",
      };
      isMock = true;
    } else if (keyId && keySecret) {
      try {
        const razorpay = new Razorpay({
          key_id: keyId,
          key_secret: keySecret,
        });

        order = await razorpay.orders.create({
          amount: amountInPaise,
          currency: "INR",
          receipt: `receipt_cred_${Date.now()}`,
          notes: {
            userId: String(userId),
            creditsCount: String(numCredits),
          },
        });
      } catch (rzpErr) {
        console.error("Razorpay API order creation error:", rzpErr);
        return res.status(502).json({
          success: false,
          message: "Unable to create Razorpay order. Please try again.",
        });
      }
    } else {
      return res.status(503).json({
        success: false,
        message: "Payment service is not configured.",
      });
    }

    // Save transaction record in MongoDB
    await PaymentTransaction.create({
      userId,
      razorpayOrderId: order.id,
      creditsPurchased: numCredits,
      amountPaid: totalAmountINR,
      currency: "INR",
      status: "created",
    });

    return res.status(201).json({
      success: true,
      orderId: order.id,
      amount: amountInPaise,
      amountINR: totalAmountINR,
      currency: "INR",
      key: keyId,
      isMock,
      creditsCount: numCredits,
      pricePerCredit,
    });
  } catch (error) {
    console.error("Error creating Razorpay order:", error);
    return res.status(500).json({ success: false, message: "Failed to create payment order" });
  }
};

// POST /api/payment/verify-payment
export const verifyRazorpayPayment = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id) {
      return res.status(400).json({ success: false, message: "Missing order ID" });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const isMockOrder = razorpay_order_id.startsWith("order_mock_");

    let isSignatureValid = false;

    if (isMockOrder && (await isMockAllowedForUser(userId))) {
      // Mock order verification for testing or allowlisted TEST_USER_EMAILS
      isSignatureValid = true;
    } else if (razorpay_signature && razorpay_payment_id) {
      const generatedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      isSignatureValid = generatedSignature === razorpay_signature;
    }

    if (!isSignatureValid) {
      await PaymentTransaction.findOneAndUpdate(
        { razorpayOrderId: razorpay_order_id },
        { status: "failed" }
      );
      return res.status(400).json({ success: false, message: "Payment verification failed. Invalid signature." });
    }

    // Only the authenticated user's order may be verified. The conditional
    // update makes retries idempotent, so one payment cannot add credits twice.
    const transaction = await PaymentTransaction.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id, userId, status: "created" },
      {
        $set: {
          razorpayPaymentId: razorpay_payment_id || `pay_mock_${Date.now()}`,
          razorpaySignature: razorpay_signature || "mock_sig",
          status: "paid",
        },
      },
      { new: true }
    );

    if (!transaction) {
      const existingTransaction = await PaymentTransaction.findOne({
        razorpayOrderId: razorpay_order_id,
        userId,
      });
      if (existingTransaction?.status === "paid") {
        const user = await User.findById(userId).select("credits");
        return res.json({
          success: true,
          message: "Payment was already applied.",
          credits: user?.credits ?? 0,
        });
      }
      return res.status(400).json({ success: false, message: "Payment order not found." });
    }

    const numCredits = transaction.creditsPurchased;

    // Atomically increment HR user's available credits in database
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $inc: { credits: numCredits } },
      { new: true }
    );

    return res.json({
      success: true,
      message: `Successfully purchased ${numCredits} credits!`,
      credits: updatedUser ? updatedUser.credits : 0,
    });
  } catch (error) {
    console.error("Error verifying Razorpay payment:", error);
    return res.status(500).json({ success: false, message: "Server error verifying payment" });
  }
};
