import "../../App.css";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

export default function GetInTouch() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setSuccess(false);

    const data = {
      from_name: `${form.firstName} ${form.lastName}`,
      reply_to: form.email,
      phone: form.phone,
      message: form.message,
    };

    const toastId = toast.loading("Sending message...");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        data,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        toast.success("Message sent successfully <3", { id: toastId });
        setSuccess(true);
        setForm({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
      })
      .catch((err) => {
        console.error(err);
        toast.error("Failed to send message", { id: toastId });
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
    }

  return (
    <section className="w-full flex justify-center py-18 px-4">
      <div className="w-full max-w-7xl relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* ================= LEFT ================= */}
          <div className="rounded-2xl w-full border md:col-span-1 h-fit border-white/10 bg-[#1B1E23]/80 backdrop-blur-xl p-8 mt-8 sm:mt-24">
            <h2 className="text-2xl lg:text-8xl font-semibold mb-6">
              Get in <span className="text-pink-500 italic">Touch</span>
            </h2>

            <div className="space-y-2 text-lg">
              <p className="italic font-bold text-[#1B3AD3]">E-mail</p>
              <p className="break-all font-poppins text-white/90">
                carolinamorellichaves@gmail.com
              </p>

              <div className=" flex gap-8 md:flex-col lg:flex-row text-white mt-8">
                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/ana-carolina-morelli-chaves-8959a0228/"
                  target="_blank">
                    
                  <button className="Btn">
                    <span className="BG"></span>
                    <span className="svgContainer">
                    <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill="white"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M22.23 0H1.77C.79 0 0 .774 0 1.727v20.545C0 23.227.79 24 1.77 24h20.46C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.23 0zM7.06 20.452H3.56V9h3.5v11.452zM5.31 7.433c-1.12 0-2.03-.92-2.03-2.05 0-1.13.91-2.05 2.03-2.05s2.03.92 2.03 2.05c0 1.13-.91 2.05-2.03 2.05zM20.45 20.452h-3.5v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95v5.66h-3.5V9h3.36v1.56h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.19 2.32 4.19 5.34v6.35z"/>
                      </svg>
                    </span>
                  </button>
                </a>
                  
                {/* Github */}
                <a 
                  href="https://github.com/annacarolinma"
                  target="_blank"
       
                >
                  <button className="Btn">
                    <span className="BG"></span>
                    <span className="svgContainer">
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill="white"
                      >
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.21.09 1.85 1.24 1.85 1.24 1.07 1.84 2.8 1.31 3.48 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.96 0-1.32.47-2.39 1.24-3.23-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 013-.4c1.02 0 2.05.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.12 3.17.77.84 1.23 1.91 1.23 3.23 0 4.63-2.8 5.65-5.48 5.95.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.58C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </span>
                  </button>
                </a>
                

                {/* Behance */}
                <a href="https://www.behance.net/anaCarolinak" target="_blank" >
                  <button className="Btn">
                    <span className="BG"></span>
                    <span className="svgContainer">
                      <svg
                        viewBox="0 0 576 512"
                        fill="white"
                        height="1.6em"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M232 237.2c31.8-15.2 48.4-38.2 48.4-74 0-70.6-52.6-87.8-113.3-87.8H0v354.4h171.8c64.4 0 124.9-30.9 124.9-102.9 0-44.5-21.1-77.4-64.7-89.7zM77.9 135.9H151c28.1 0 53.4 7.9 53.4 40.5 0 30.1-19.7 42.2-47.5 42.2h-79v-82.7zm83.3 233.7H77.9V272h84.9c34.3 0 56 14.3 56 50.6 0 35.8-25.9 47-57.6 47zm358.5-240.7H376V94h143.7v34.9zM576 305.2c0-75.9-44.4-139.2-124.9-139.2-78.2 0-131.3 58.8-131.3 135.8 0 79.9 50.3 134.7 131.3 134.7 61.3 0 101-27.6 120.1-86.3H509c-6.7 21.9-34.3 33.5-55.7 33.5-41.3 0-63-24.2-63-65.3h185.1c.3-4.2 .6-8.7 .6-13.2zM390.4 274c2.3-33.7 24.7-54.8 58.5-54.8 35.4 0 53.2 20.8 56.2 54.8H390.4z"
                        ></path>
                      </svg>
                    </span>
                  </button>
                </a>
                {/* Instagram */}
                <a
                 href="https://www.instagram.com/anach.design/?igsh=MW0wemIyZmprNTM0aQ%3D%3D&utm_source=qr"
                  target="_blank"
                  className="flex items-center gap-4 group"
                >
                  <button className="Btn">
                    <span className="BG"></span>
                    <span className="svgContainer">
                      <svg 
                        fill="white" 
                        viewBox="0 0 448 512" 
                        height="1.6em" 
                        xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"
                          ></path>
                      </svg>
                    </span>
                  </button>
                </a>
              </div> 
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="rounded-2xl border md:col-span-2 border-white/10 w-full bg-[#1B1E23]/80 backdrop-blur-xl p-8">
            <h3 className="text-2xl mb-10 font-poppins">
              Send me a{" "}
              <span className="text-pink-500 font-mono font-bold italic">
                message
              </span>
            </h3>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {/* First Name */}
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-2 transition"
                />
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-2 transition"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-2 transition"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm text-white/60 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-2 transition"
                />
              </div>

              {/* Message */}
              <div className="md:col-span-2">
                <label className="block text-sm text-white/60 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message..."
                  className="w-full bg-transparent border-b border-white/20 focus:border-blue-500 outline-none py-2 transition resize-none"
                />
              </div>

              {/* Button */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 py-3 rounded-lg bg-[#1B3AD3] hover:bg-[#142CA6] active:bg-[#0F1F7A] transition-all text-white font-medium shadow-lg disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
