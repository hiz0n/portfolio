import emailjs from "@emailjs/browser";

export async function sendContactEmail(form) {
  return emailjs.send(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    {
      name: form.name || "",
      email: form.email,
      subject: form.subject || "",
      message: form.message,
    },
    { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY }
  );
}
