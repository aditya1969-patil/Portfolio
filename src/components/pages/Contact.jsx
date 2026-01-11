import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_hoi0m9f",
        "template_hselshi",
        form.current,
        "ziInLccmUlXPNlEVj"
      )
      .then(
        () => {
          alert("✅ Message Sent Successfully!");
          form.current.reset();
        },
        () => {
          alert("❌ Failed to Send Message. Try again!");
        }
      );
  };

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
          className="max-w-xl mx-auto
             
             bg-[#080808]p-8"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full mb-2 px-4 py-3 rounded-md
               bg-black border border-gray-600
               text-gray-200 placeholder-gray-500
               outline-none focus:border-blue-500 transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full mb-2 px-4 py-3 rounded-md
               bg-black border border-gray-600
               text-gray-200 placeholder-gray-500
               outline-none focus:border-blue-500 transition"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Message"
            required
            className="w-full mb-6 px-4 py-3 rounded-md
               bg-black border border-gray-600
               text-gray-200 placeholder-gray-500
               outline-none focus:border-blue-500 transition resize-none"
          />

          <div className="text-center">
            <button
              type="submit"
              className="px-8 py-2 mt-2 rounded
                 bg-blue-600 text-black text-sm font-medium
                 hover:bg-yellow-500 transition"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Contact;
