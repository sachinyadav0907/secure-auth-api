const forgotPasswordTemplate = (name, otp) => {
  return `
    <div style="font-family: Arial, sans-serif;">
      <h2>Hello ${name},</h2>

      <p>We received a request to reset your password.</p>

      <p>Your password reset OTP is:</p>

      <h1
        style="
          letter-spacing:5px;
          background:#f5f5f5;
          display:inline-block;
          padding:12px 24px;
          border-radius:8px;
        "
      >
        ${otp}
      </h1>

      <p>This OTP expires in <strong>10 minutes</strong>.</p>

      <p>If you didn't request this, simply ignore this email.</p>
    </div>
  `;
};

export default forgotPasswordTemplate;