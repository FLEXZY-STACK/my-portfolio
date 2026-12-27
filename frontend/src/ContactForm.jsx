import { useState } from "react";

export default function ContactForm() {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false); const project = new URLSearchParams(window.location.search).get("project"); const ask = project ? `Please give me access to your project "${project}". My GitHub username is: ` : "";

  async function send(e) {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    setNote("");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (res.ok) {
        setNote("Message sent. Thank you!");
        form.reset();
      } else {
        setNote("Not sent. Check your email address and write at least 10 characters.");
      }
    } catch {
      setNote("Not sent. Please try again later.");
    }
    setBusy(false);
  }

  return (
    <form className="card" onSubmit={send}>
      <h2>Let’s connect</h2>
      <label>Name<input name="name" required minLength="2" maxLength="100" /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Message<textarea name="body" defaultValue={ask} rows="5" required minLength="10" maxLength="2000" /></label>
      <button className="button" disabled={busy}>{busy ? "Sending..." : "Send message"}</button>
      <p role="status">{note}</p>
    </form>
  );
}
