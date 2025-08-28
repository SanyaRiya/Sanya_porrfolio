import React, { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = e => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:singriya9473@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <div>
          <h2>Contact</h2>
          <form className="form" onSubmit={onSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={onChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={onChange} required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" value={form.message} onChange={onChange} required />
            </label>
            <button className="btn btn-primary" type="submit">Send</button>
          </form>
        </div>
        <aside className="contact-side">
          <div className="card">
            <p><strong>Email:</strong> <a href="mailto:singriya9473@gmail.com">singriya9473@gmail.com</a></p>
            <p><strong>GitHub:</strong> <a href="https://github.com/SanyaRiya" target="_blank">SanyaRiya</a></p>
            <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/sanya-singh-7ab89b27b" target="_blank">sanya-singh</a></p>
            <p><strong>LeetCode:</strong> <a href="https://leetcode.com/u/Sanya17/" target="_blank">Sanya17</a></p>
          </div>
        </aside>
      </div>
    </section>
  );
}
