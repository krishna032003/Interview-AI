import express from "express";
import authenticate from "../middleware/authenticate.js";
import {
  getCreditsBalance,
  createRazorpayOrder,
  verifyRazorpayPayment
} from "../controllers/paymentController.js";

const router = express.Router();

router.get("/balance", authenticate, getCreditsBalance);
router.post("/create-order", authenticate, createRazorpayOrder);
router.post("/verify-payment", authenticate, verifyRazorpayPayment);

export default router;
