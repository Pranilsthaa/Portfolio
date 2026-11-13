import { BiLogoGmail } from "react-icons/bi";
import { FaMapLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa";
import { useRef, useState } from "react";
import axios from "axios";

const emptyForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const submitting = useRef(false);

  function handleTextChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setStatus(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setLoading(true);
    setStatus(null);
    try {
      await axios.post("https://mailapi-production-c6d4.up.railway.app/submit", formData, { timeout: 15000 });
      setStatus({ type: "success", message: "Thank you. Your message has been sent." });
      setFormData(emptyForm);
    } catch {
      setStatus({ type: "error", message: "Your message couldn’t be sent. Please try again or email me directly at pranilstha322@gmail.com." });
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  return (
    <div className="section-content">
      <p className="eyebrow">Contact</p>
      <h2 id="contact-title">Let’s talk about your project</h2>
      <p className="section-intro">Have a project in mind or a question about my work? Send me a message.</p>
      <div className="contact-grid">
        <address className="contact-details">
          <div><BiLogoGmail aria-hidden="true" /><div><span>Email</span><a href="mailto:pranilstha322@gmail.com">pranilstha322@gmail.com</a></div></div>
          <div><FaMapLocationDot aria-hidden="true" /><div><span>Based in</span><p>Tilottama-15, Lumbini Province, Nepal</p></div></div>
          <div><FaPhone aria-hidden="true" /><div><span>Phone</span><a href="tel:+9779847016459">+977 9847016459</a></div></div>
        </address>
        <form className="contact-form" onSubmit={handleSubmit} aria-busy={loading}>
          <fieldset disabled={loading}>
            <legend className="sr-only">Send a message</legend>
            <div className="form-row">
              <label htmlFor="contact-name">Name<input id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={handleTextChange} required maxLength={100} /></label>
              <label htmlFor="contact-email">Email<input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleTextChange} required maxLength={254} /></label>
            </div>
            <label htmlFor="contact-subject">Subject<input id="contact-subject" name="subject" value={formData.subject} onChange={handleTextChange} required maxLength={200} /></label>
            <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={5} value={formData.message} onChange={handleTextChange} required maxLength={5000} /></label>
            <button type="submit" className="button button-primary" disabled={loading}>{loading ? "Sending…" : "Send message"}</button>
          </fieldset>
          <div role="status" aria-live="polite" className={`form-status ${status?.type ?? ""}`}>{status?.message}</div>
        </form>
      </div>
    </div>
  );
};
export default Contact;
