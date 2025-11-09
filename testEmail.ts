import "dotenv/config";
import { transporter } from "./src/helpers/email.helper";

const test = async () => {
  try {
    const info = await transporter.sendMail({
      from: `"SHARPLOOK" <${process.env.EMAIL_USER}>`,
      to: "adekunlesamuel123@gmail.com",
      subject: "SMTP Test",
      text: " Your Gmail SMTP works perfectly!",
    });
    console.log(" Email sent:", info.response);
  } catch (err: any) {
    console.error(" Error:", err.message);
  }
};

test();

// npx ts-node testEmail.ts
