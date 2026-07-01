const welcomeTemplate = (name) => {
  return `
    <div style="font-family: Arial, sans-serif;">
      <h2>Welcome ${name}! 🎉</h2>

      <p>Your email has been successfully verified.</p>

      <p>Your account is now active.</p>

      <p>Thank you for joining us.</p>
    </div>
  `;
};

export default welcomeTemplate;