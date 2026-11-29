import React from "react";
import { Link } from "react-router-dom";

const LEGAL_CONTENT = {
  terms: {
    title: "Terms & Conditions",
    updated: "November 2026",
    sections: [
      {
        heading: "1. Service Overview",
        body: "Interview AI (hire-karo-ai.vercel.app) provides AI-assisted candidate screening, automated interview scheduling, resume analysis, and structured evaluation reports for recruiters and organizations.",
      },
      {
        heading: "2. Accounts & Usage",
        body: "You are responsible for maintaining the confidentiality of your account credentials and for all campaigns, invites, and evaluations initiated from your account. You agree not to misuse the platform or attempt unauthorized access.",
      },
      {
        heading: "3. Credits & Payments",
        body: "Interview credits purchased on Interview AI are billed in INR via Razorpay. Each completed or initiated candidate interview consumes credits as displayed on the Buy Credits modal at the time of purchase.",
      },
      {
        heading: "4. Limitation of Liability",
        body: "AI-generated interview scores and reports are decision-support tools. Final hiring decisions remain solely the responsibility of the recruiter or organization.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    updated: "November 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "We collect recruiter account details (name, email, company name) and candidate interview data (resume text, interview responses, and evaluation scores) solely to deliver the automated interview workflow.",
      },
      {
        heading: "2. How We Use Data",
        body: "Data is used to authenticate users, send interview invitation emails, generate AI interview questions and reports, and process credit purchases securely through Razorpay.",
      },
      {
        heading: "3. Payment Security",
        body: "We do not store your card, UPI, or bank account credentials on our servers. All payment transactions are processed securely by Razorpay.",
      },
      {
        heading: "4. Contact & Data Requests",
        body: "For data access or deletion requests, email us at krishna032003@gmail.com.",
      },
    ],
  },
  refund: {
    title: "Refund & Cancellation Policy",
    updated: "November 2026",
    sections: [
      {
        heading: "1. Credit Purchases",
        body: "Interview credits are digital service units added to your account immediately upon successful payment.",
      },
      {
        heading: "2. Cancellation & Refunds",
        body: "If a payment is deducted from your account without credits being added, or if you experience a duplicate charge, please contact us within 7 days at krishna032003@gmail.com with your payment ID.",
      },
      {
        heading: "3. Refund Timeline",
        body: "Approved refunds are processed back to the original payment method within 5–7 business days.",
      },
    ],
  },
  contact: {
    title: "Contact Us",
    updated: "November 2026",
    sections: [
      {
        heading: "Support & Billing Inquiries",
        body: "Operator: Krishna Sahu (Interview AI) | Email: krishna032003@gmail.com | Website: https://hire-karo-ai.vercel.app",
      },
      {
        heading: "Response Time",
        body: "We respond to all support, billing, and refund queries within 24–48 business hours.",
      },
    ],
  },
};

export default function LegalPage({ type = "terms" }) {
  const page = LEGAL_CONTENT[type] || LEGAL_CONTENT.terms;

  return (
    <div style={{ minHeight: "100vh", background: "#F7F7FC", fontFamily: "'Sora', sans-serif", padding: "48px 20px" }}>
      <div style={{ maxWidth: "760px", margin: "0 auto", background: "#fff", borderRadius: "16px", padding: "36px 28px", border: "1px solid rgba(0,0,0,0.07)" }}>
        <Link to="/" style={{ display: "inline-block", marginBottom: "20px", color: "#6265F4", textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}>
          ← Back to Interview AI
        </Link>
        <h1 style={{ margin: "0 0 8px", fontSize: "1.75rem", color: "#0D0D1A" }}>{page.title}</h1>
        <p style={{ margin: "0 0 28px", fontSize: "0.85rem", color: "#6B7280" }}>Last updated: {page.updated}</p>
        {page.sections.map((sec) => (
          <div key={sec.heading} style={{ marginBottom: "22px" }}>
            <h2 style={{ margin: "0 0 8px", fontSize: "1.05rem", color: "#0D0D1A" }}>{sec.heading}</h2>
            <p style={{ margin: 0, fontSize: "0.92rem", color: "#4B5563", lineHeight: 1.7 }}>{sec.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
