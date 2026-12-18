import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

// EmailJS IDs are public by design (browser SDK). New service/template
// created by the owner for production use.
const EMAILJS_SERVICE_ID = "service_6uj9stq";
const EMAILJS_TEMPLATE_ID = "template_or3git9";
const EMAILJS_PUBLIC_KEY = "jEIuhqX3UxhH8hJWv";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === "sending") return;

    // Honeypot: real visitors never fill this hidden field.
    if (form.current.company?.value) {
      setStatus("sent");
      form.current.reset();
      return;
    }

    setStatus("sending");
    emailjs
      .sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form.current,
        EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("sent");
          form.current.reset();
        },
        () => {
          setStatus("error");
        }
      );
  };

  const inputClass =
    "w-full mb-2 px-4 py-3 rounded-md bg-black border border-gray-600 text-gray-200 placeholder-gray-500 outline-none focus:border-blue-500 transition";

  return (
    <section id="contact" className="relative py-20 bg-[#080808]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold !text-yellow-400 mb-4">
          Contact Me
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed text-sm md:text-base">
          Have a project in mind or want to collaborate? I’m always open to new
          opportunities and ideas.
          <br />
          Use the form below to get in touch, and I’ll respond as quickly as
          possible.
        </p>

        <form
          ref={form}
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto bg-[#080808] p-8"
        >
          <input
            type="text"
            name="from_name"
            placeholder="Your Name"
            required
            className={inputClass}
          />

          <input
            type="email"
            name="from_email"
            placeholder="Your Email"
            required
            className={inputClass}
          />

          {/* Honeypot anti-spam field — hidden from real visitors */}
          <input
            type="text"
            name="company"
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Message"
            required
            className={`${inputClass} mb-6 resize-none`}
          />

          <div className="text-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="px-8 py-2 mt-2 rounded bg-blue-600 text-black text-sm font-medium hover:bg-yellow-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === "sending" ? "Sending..." : "Send"}
            </button>
          </div>

          {status === "sent" && (
            <p className="mt-4 text-sm text-green-400" role="status">
              Message sent successfully! I will get back to you soon.
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 text-sm text-red-400" role="alert">
              Failed to send your message. Please try again, or email me
              directly at{" "}
              <a
                href="mailto:adityapatil9355@gmail.com"
                className="underline hover:text-red-300"
              >
                adityapatil9355@gmail.com
              </a>
              .
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
