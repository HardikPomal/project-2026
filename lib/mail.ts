import nodemailer from "nodemailer";

const getTransport = () => {
    return nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });
};

export const sendOtpEmail = async (email: string, code: string, type: "REGISTER" | "RESET") => {
    const isRegister = type === "REGISTER";
    const subject = isRegister ? "Verify your email address" : "Reset your password";
    const title = isRegister ? "Welcome!" : "Password Reset";
    const message = isRegister
        ? "Use the verification code below to complete your registration."
        : "Use the verification code below to reset your password. If you didn't request this, ignore this email.";

    const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; text-align: center;">
      <h2 style="color: #333;">${title}</h2>
      <p style="color: #666; font-size: 16px;">${message}</p>
      <div style="background-color: #f4f4f4; padding: 20px; margin: 30px 0; border-radius: 8px;">
        <h1 style="font-size: 32px; letter-spacing: 4px; margin: 0; color: #000;">${code}</h1>
      </div>
      <p style="color: #999; font-size: 14px;">This code will expire in 15 minutes.</p>
    </div>
  `;

    try {
        const transport = getTransport();
        await transport.sendMail({
            from: Object.is(process.env.GMAIL_USER, undefined)
                ? '"Auth Server" <auth@localhost>'
                : `"Auth" <${process.env.GMAIL_USER}>`,
            to: email,
            subject,
            html,
        });
        return true;
    } catch (error) {
        console.error("Error sending email:", error);
        return false;
    }
};
