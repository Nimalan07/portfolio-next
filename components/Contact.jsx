"use client";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs.send(
      "service_mg4i2ah",
      "template_zagqedb",
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message
      },
      "wEV3PtpbhlLgCT1Lo"
    ).then(
      () => {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      },
      () => {
        setStatus("error");
      }
    );
  };

  return (
    <section id="contact" className="section contact">
      <h2>Get In Touch</h2>

    <p className="contact-intro">
  Interested in AI/ML, software development, data analytics,
  internships, or collaboration opportunities?
  Feel free to reach out and I'll get back to you as soon as possible.
</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <p style={{ color: "#0f766e", marginTop: "1rem" }}>
            Message sent successfully!
          </p>
        )}

        {status === "error" && (
          <p style={{ color: "red", marginTop: "1rem" }}>
            Something went wrong. Try again.
          </p>
        )}
      </form>
    </section>
  );
}
