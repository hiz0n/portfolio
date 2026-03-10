'use client';

import emailjs from '@emailjs/browser';

export default function EmailJSTestPage() {
  const sendTest = async () => {
    try {
      const res = await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          name: 'EmailJS Test',
          email: 'test@example.com',
          subject: 'EmailJS standalone test',
          message: 'If you receive this email, EmailJS works ✅',
        },
        {
          publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        }
      );

      console.log('SUCCESS:', res);
      alert('메일 전송 성공! 받은편지함/스팸함 확인');
    } catch (err) {
      console.error('FAILED:', err);
      alert('전송 실패. 콘솔 확인');
    }
  };

  return (
    <main style={{ padding: 40 }}>
      <h1>EmailJS Test</h1>
      <button onClick={sendTest} style={{ padding: '12px 20px' }}>
        Send test email
      </button>
    </main>
  );
}
