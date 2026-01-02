import React, { useRef } from "react";
import emailjs from '@emailjs/browser'

function Contact() {
  const form = useRef();

  const handleSubmit = (e) =>{
    e.preventDefault();
    emailjs.sendForm(
      "service_hoi0m9f",
      "template_hselshi",
      form.current,
      "ziInLccmUlXPNlEVj"
    ).then(
      (result) =>{
        console.log("SUCCESS!", result.text);
          alert("✅ Message Sent Successfully!");
          form.current.reset(); 
      },
      (error)=>{
        console.log("FAILED...", error.text);
          alert("❌ Failed to Send Message. Try again!");
      }
    )

  }

  return (
    <section id="contact" className="contact py-5 text-dark">
      
      <div className="container">
        <h2 className="text-contact fw-bold mb-4 text-center">Contact Me</h2>
           <p className="text-center text-gray-500 max-w-2xl mx-auto mb-25">
          Have a project in mind or want to collaborate? I’m always open to new opportunities and ideas. Use the form below to get in touch, and I’ll respond as quickly as possible.
        </p>
        <form className="mx-auto" ref={form} onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
          <div className="mb-3">
            <input type="text" name="name" className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-300 focus:bg-white focus:border-yellow-400 outline-none transition-all bg-gray-100 border border-gray-300 focus:bg-white focus:border-yellow-400 focus:ring-0 " placeholder="Your Name" required />
          </div>
          <div className="mb-3">
            <input type="email" className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-300 focus:bg-white focus:border-yellow-400 outline-none transition-all" name="email" placeholder="Your Email" required />
          </div>
          <div className="mb-3">
            <textarea className="w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-300 focus:bg-white focus:border-yellow-400 outline-none transition-all" name="message" rows="4" placeholder="Message" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary d-block mx-auto">Send</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
