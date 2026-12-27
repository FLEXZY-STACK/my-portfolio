import { useState } from "react";

export default function AddAchievement() {
  const [note, setNote] = useState("");

  async function upload(e) {
    e.preventDefault();
    const form = e.target;
    const body = new FormData(form);
    const password = body.get("password");
    body.delete("password");
    setNote("Uploading...");
    try {
      const res = await fetch("/api/achievements", {
        method: "POST",
        headers: { "x-admin-password": password },
        body,
      });
      const result = await res.json();
      if (res.ok) {
        form.reset();
        window.location.reload();
      } else {
        setNote(typeof result.detail === "string" ? result.detail : "Check the form.");
      }
    } catch {
      setNote("Upload failed. Is the backend running?");
    }
  }

  return (
    <form className="card" onSubmit={upload} style={{ maxWidth: 500, margin: "1rem 0" }}>
      <h2>Add an achievement</h2>
      <label>Title<input name="title" required minLength="3" maxLength="150" /></label>
      <label>Certificate<input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg" required /></label>
      <label>Admin password<input name="password" type="password" required /></label>
      <button className="button">Upload</button>
      <p role="status">{note}</p>
    </form>
  );
}
