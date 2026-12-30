import { useState, type FormEvent } from "react";
import "../styles/ContactPageStyle.scss";
import Navbar from "../components/nav-bar";
import Footer from "../components/footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    const emailBody =
      "Hi, my name is " + trimmedName + ".\n\n" +
      "Message:\n" + trimmedMessage;

    window.location.href =
      "mailto:berxwork@gmail.com" +
      "?subject=" + encodeURIComponent(trimmedSubject) +
      "&body=" + encodeURIComponent(emailBody);

    setStatus("Your default email app should open with your message ready to send.");
  }

  return (
    <>
      <Navbar />

      <main>
        <section className="contact-layout">
          <div className="contact-copy">
            <span className="eyebrow">Get in touch</span>
            <h1>Let's create something extraordinary.</h1>
            <p>Have an idea, a question, or a project in mind? Send us a message and let's start a conversation.</p>
            <div className="contact-details">
              <div>
                <span>Email</span>
                <a href="mailto:berxwork@gmail.com">berxwork@gmail.com</a>
              </div>
              <div>
                <span>Response time</span>
                <p>Usually within 1-2 business days</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>
            <div className="form-row">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell us about your idea..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit">Send message</button>
            <p className="form-status" role="status" aria-live="polite">
              {status}
            </p>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}
