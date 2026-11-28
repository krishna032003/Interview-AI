import React from 'react';
import './InterviewCompleteModal.css';

/** Full-screen modal shown when the interview ends */
const InterviewCompleteModal = () => {
  return (
    <div className="icm-overlay">
      <div className="icm-box">
        <h2 className="icm-title">Thank You — Interview Complete!</h2>
        <p className="icm-message">Your interview has finished. You may safely close this tab now.</p>
        <p className="icm-subtext">
          Your responses have been submitted and are being evaluated automatically.<br />
          If selected, you will receive an email with next steps.
        </p>
      </div>
    </div>
  );
};

export default InterviewCompleteModal;