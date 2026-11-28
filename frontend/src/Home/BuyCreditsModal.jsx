import React, { useState, useEffect } from "react";
import { getCookie } from "../utils/cookieUtils";
import "./BuyCreditsModal.css";

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const BuyCreditsModal = ({ isOpen, onClose, onSuccess, currentCredits = 0 }) => {
  const [selectedPreset, setSelectedPreset] = useState(10);
  const [customCredits, setCustomCredits] = useState("10");
  const [pricePerCredit, setPricePerCredit] = useState(100);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const presets = [5, 10, 25, 50];

  useEffect(() => {
    // Fetch price per credit from backend configuration
    const fetchConfig = async () => {
      try {
        const token = getCookie("token");
        if (!token) return;
        const res = await fetch(`${process.env.REACT_APP_API_BASE_URL}/payment/balance`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (res.ok && data.success) {
          if (data.pricePerCredit) setPricePerCredit(data.pricePerCredit);
        }
      } catch (err) {
        console.error("Failed to load credit pricing config:", err);
      }
    };
    if (isOpen) {
      fetchConfig();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const numCredits = parseInt(customCredits || "0", 10);
  const totalAmountINR = numCredits > 0 ? numCredits * pricePerCredit : 0;

  const handlePresetSelect = (val) => {
    setSelectedPreset(val);
    setCustomCredits(String(val));
    setError("");
  };

  const handleCustomChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d+$/.test(val)) {
      setCustomCredits(val);
      setSelectedPreset(presets.includes(Number(val)) ? Number(val) : null);
      setError("");
    }
  };

  const handlePayment = async () => {
    if (!numCredits || numCredits < 1) {
      setError("Please select or enter at least 1 credit to purchase.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = getCookie("token");
      if (!token) {
        setError("You are not logged in. Please sign in again.");
        setLoading(false);
        return;
      }

      // Load Razorpay Checkout Script
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded && !process.env.REACT_APP_ALLOW_MOCK_PAYMENT) {
        console.warn("Razorpay script failed to load from CDN. Using direct verification fallback.");
      }

      // Step 1: Create Order on Backend
      const orderRes = await fetch(`${process.env.REACT_APP_API_BASE_URL}/payment/create-order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ creditsCount: numCredits }),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.success) {
        throw new Error(orderData.message || "Failed to initiate payment order.");
      }

      // Step 2: Launch Razorpay Checkout Modal or Mock Payment Flow
      if (window.Razorpay && !orderData.isMock) {
        const options = {
          key: orderData.key,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "Interview AI",
          description: `Purchase ${numCredits} Candidate Interview Credits`,
          order_id: orderData.orderId,
          handler: async function (response) {
            try {
              // Verify Payment on Backend
              const verifyRes = await fetch(`${process.env.REACT_APP_API_BASE_URL}/payment/verify-payment`, {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  creditsCount: numCredits,
                }),
              });

              const verifyData = await verifyRes.json();

              if (verifyRes.ok && verifyData.success) {
                onSuccess(verifyData.credits);
                onClose();
              } else {
                setError(verifyData.message || "Payment verification failed.");
              }
            } catch (vErr) {
              console.error("Verification error:", vErr);
              setError("Payment verification encountered an error.");
            } finally {
              setLoading(false);
            }
          },
          modal: {
            ondismiss: function () {
              setLoading(false);
            },
          },
          theme: {
            color: "#6265F4",
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on("payment.failed", function (resp) {
          console.error("Payment failed:", resp.error);
          setError(resp.error?.description || "Payment failed. Please try again.");
          setLoading(false);
        });
        rzp.open();
      } else {
        // Mock / Development Sandbox Payment Flow
        console.log("Processing direct verification for order:", orderData.orderId);
        const verifyRes = await fetch(`${process.env.REACT_APP_API_BASE_URL}/payment/verify-payment`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            razorpay_order_id: orderData.orderId,
            razorpay_payment_id: `pay_mock_${Date.now()}`,
            razorpay_signature: "mock_signature",
            creditsCount: numCredits,
          }),
        });

        const verifyData = await verifyRes.json();

        if (verifyRes.ok && verifyData.success) {
          onSuccess(verifyData.credits);
          onClose();
        } else {
          setError(verifyData.message || "Payment verification failed.");
        }
        setLoading(false);
      }
    } catch (err) {
      console.error("Payment initiation error:", err);
      setError(err.message || "An unexpected error occurred during payment processing.");
      setLoading(false);
    }
  };

  return (
    <div className="bcm-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bcm-modal">
        {/* Header */}
        <div className="bcm-header">
          <h2 className="bcm-header-title">
            <span>⚡</span> Buy Interview Credits
          </h2>
          <p className="bcm-header-subtitle">
            1 Credit = 1 Candidate Interview. Top up instantly via Razorpay.
          </p>
          <button className="bcm-close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="bcm-body">
          {/* Rate banner */}
          <div className="bcm-info-banner">
            <span className="bcm-info-label">Current Rate:</span>
            <span className="bcm-info-rate">₹{pricePerCredit} / Interview Credit</span>
          </div>

          {/* Quick presets */}
          <div className="bcm-section-label">Select Credits Quantity</div>
          <div className="bcm-presets">
            {presets.map((val) => (
              <button
                key={val}
                className={`bcm-preset-btn ${selectedPreset === val ? "active" : ""}`}
                onClick={() => handlePresetSelect(val)}
              >
                {val}
                <span>Credits</span>
              </button>
            ))}
          </div>

          {/* Custom input */}
          <div className="bcm-custom-input-group">
            <label className="bcm-custom-label">Or enter custom quantity:</label>
            <div className="bcm-input-wrapper">
              <input
                type="number"
                min="1"
                max="1000"
                value={customCredits}
                onChange={handleCustomChange}
                placeholder="e.g. 15"
                className="bcm-input"
              />
            </div>
          </div>

          {/* Price Calculation Summary */}
          <div className="bcm-summary-card">
            <div className="bcm-summary-row">
              <span>Selected Credits:</span>
              <strong>{numCredits || 0} Credits</strong>
            </div>
            <div className="bcm-summary-row">
              <span>Rate per credit:</span>
              <span>₹{pricePerCredit}</span>
            </div>
            <div className="bcm-summary-row total">
              <span>Total Payable Amount:</span>
              <span className="amount">₹{totalAmountINR.toLocaleString()}</span>
            </div>
          </div>

          {error && <div className="bcm-error">⚠️ {error}</div>}

          {/* Pay Button */}
          <button
            className="bcm-pay-btn"
            onClick={handlePayment}
            disabled={loading || !numCredits || numCredits < 1}
          >
            {loading ? "Processing..." : `Pay ₹${totalAmountINR.toLocaleString()} via Razorpay`}
          </button>

          <div className="bcm-footer-note">
            🔒 256-bit SSL Secure Payment powered by Razorpay
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyCreditsModal;
