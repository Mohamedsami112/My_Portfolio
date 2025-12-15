"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";

export default function Contact() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // 🟢 عرض toast أثناء الإرسال
    const loadingToast = toast.loading("📨 Sending your message...");

    emailjs
      .sendForm(
        "service_0y6ov2l",          // 🔹 Service ID
        "template_m02qn48",   // 🔹 Template ID
        e.currentTarget,      // ✅ استخدم currentTarget بدلاً   target
        "mx4qfSGWK9aUIRH4O"   // 🔹 Public Key
      )
      .then(
        () => {
          toast.dismiss(loadingToast);
          toast.success("✅ Message sent successfully!", {
            style: {
              borderRadius: "12px",
              background: "#0f172a",
              color: "#fff",
            },
            iconTheme: {
              primary: "#38bdf8",
              secondary: "#fff",
            },
          });
          e.currentTarget.reset(); // ✅ تصحيح reset للفورم
        },
        (error) => {
          toast.dismiss(loadingToast);
          toast.error("❌ Failed to send message. Try again!", {
            style: {
              borderRadius: "12px",
              background: "#0f172a",
              color: "#fff",
            },
          });
          console.error(error);
        }
      );
  };

  return (
    <>

      <section
        id="contact"
        ref={ref}
        className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
      >
        <motion.div style={{ scale, y, opacity }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-3">Contact Me</h2>
          <p className="text-lg">
            Have a project or question? Let’s get in touch.
          </p>
        </motion.div>

        <motion.form
          onSubmit={sendEmail}
          style={{ scale, y, opacity }}
          className="w-full max-w-lg bg-slate-50 dark:bg-slate-950 backdrop-blur-md rounded-2xl p-8 shadow-2xl"
        >
          <div className="mb-5">
            <label htmlFor="name" className="block mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              className="w-full px-4 py-3 rounded-lg bg-slate-300 dark:bg-slate-800 border border-slate-400 dark:border-slate-400 focus:outline-none focus:border-slate-800   dark:focus:border-slate-200 transition"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="block mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              className="w-full px-4 py-3 rounded-lg bg-slate-300 dark:bg-slate-800 border border-slate-400 dark:border-slate-400 focus:outline-none focus:border-slate-800   dark:focus:border-slate-200 transition"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="mb-5">
            <label htmlFor="message" className="block mb-2">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-slate-300 dark:bg-slate-800 border border-slate-400 dark:border-slate-400 focus:outline-none focus:border-slate-800   dark:focus:border-slate-200 transition"
              placeholder="Write your message..."
              required
            ></textarea>
          </div>

          <div className="text-center">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-400 hover:bg-slate-100 hover:border border-slate-400 dark:bg-slate-800 dark:hover:border dark:hover:bg-slate-900 dark:border-slate-400  font-semibold px-8 py-3 rounded-lg shadow-lg transition cursor-pointer"
            >
              Send Message
            </motion.button>
          </div>
        </motion.form>
        

      </section>

    </>
  );
}
