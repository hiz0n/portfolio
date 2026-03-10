"use client";

import { useState } from "react";
import { sendContactEmail } from "./contact.service";
import styles from "./ContactForm.module.scss";

const initial = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle");
  const [alert, setAlert] = useState("");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setAlert("");

    if (form.website) return;

    // ✅ 전부 필수
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setAlert("모든 항목을 입력해 주세요.");
      return;
    }

    if (!isEmail(form.email)) {
      setAlert("이메일 형식이 올바르지 않습니다.");
      return;
    }

    try {
      setStatus("sending");
      await sendContactEmail(form);
      setStatus("success");
      setAlert("전송이 완료되었습니다.");
      setForm(initial);
    } catch {
      setStatus("error");
      setAlert("전송에 실패했습니다. 다시 시도해 주세요.");
    }
  };

  return (
    <form onSubmit={onSubmit} className={styles.form}>
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        className={styles.honeypot}
      />

      <div className={styles.row}>
        <input name="name" value={form.name} onChange={onChange} placeholder="Name *" />
        <input name="email" value={form.email} onChange={onChange} placeholder="Email *" />
      </div>

      <input name="subject" value={form.subject} onChange={onChange} placeholder="Subject *" />

      <textarea
        name="message"
        value={form.message}
        onChange={onChange}
        rows={8}
        placeholder="Message *"
      />

      {/* ✅ 버튼 위 단일 메시지 */}
      {alert && <p className={status === "success" ? styles.success : styles.warning}>{alert}</p>}

      <button type="submit" disabled={status === "sending"} className={styles.button}>
        {status === "sending" ? "SENDING..." : "SEND"}
      </button>
    </form>
  );
}
