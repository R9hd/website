import { useState } from "react";

// Sends through FormSubmit, the same service the previous site used.
export default function ContactForm({ email, t }) {
  const [status, setStatus] = useState("idle");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value={t.subject} />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" className="sr-only" tabIndex={-1} autoComplete="off" />
      <label className="field">
        <span>{t.name}</span>
        <input name="name" required autoComplete="name" />
      </label>
      <label className="field">
        <span>{t.email}</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field">
        <span>{t.message}</span>
        <textarea name="message" rows={5} required />
      </label>
      <button className="button button-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
      <p className="form-status" role="status">
        {status === "sent" && t.sent}
        {status === "error" && t.error(email)}
      </p>
    </form>
  );
}
