// src/pages/Contact.tsx
import { useRef, useState, type JSX } from "react";
import emailjs from "emailjs-com";
import { Lightbulb, Code, Rocket } from "lucide-react";

interface Step {
  title: string;
  description: string;
  icon: JSX.Element;
}

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);

  const steps: Step[] = [
    {
      title: "Understanding Your Vision",
      description:
        "We’ll start with a conversation to fully understand your goals, ideas, and requirements for the project.",
      icon: <Lightbulb className="w-10 h-10 text-cyan-400" />,
    },
    {
      title: "Design & Development",
      description:
        "I’ll transform your vision into a modern, responsive, and user-friendly digital experience using the latest tools and technologies.",
      icon: <Code className="w-10 h-10 text-cyan-400" />,
    },
    {
      title: "Launch & Support",
      description:
        "After your project goes live, I’ll ensure it runs smoothly and provide support where needed to keep it performing at its best.",
      icon: <Rocket className="w-10 h-10 text-cyan-400" />,
    },
  ];

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if (!formRef.current) return;

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string
      )
      .then(
        () => {
          setLoading(false);
          setSuccess(true);
          formRef.current?.reset();
        },
        (error) => {
          setLoading(false);
          console.error("FAILED...", error.text);
        }
      );
  };

  return (
    <div className="bg-black text-white px-6 py-50 md:px-20">
      <h1 className="text-4xl font-extrabold mb-8 text-center">Contact Me</h1>
      <p className="text-center text-gray-300 mb-4">
        Let’s discuss your project and bring your ideas to life.
      </p>

      {/* Direct email link */}
      <p className="text-center text-cyan-400 mb-12">
        Or email me directly at{" "}
        <a
          href="mailto:caljtechnology@gmail.com"
          className="underline hover:text-white transition"
        >
          caljtechnology@gmail.com
        </a>
      </p>

      {/* How I Work Section */}
      <div className="max-w-5xl mx-auto mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">How I Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center hover:border-cyan-400 transition"
            >
              <div className="flex justify-center mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <form
        ref={formRef}
        onSubmit={sendEmail}
        className="max-w-3xl mx-auto space-y-6"
      >
        <div>
          <label className="block mb-2 font-semibold">Name</label>
          <input
            type="text"
            name="user_name"
            className="w-full p-3 rounded-lg bg-gray-900 border border-cyan-500/30 focus:border-cyan-400 outline-none"
            placeholder="Your Name"
            required
          />
        </div>
        <div>
          <label className="block mb-2 font-semibold">Email</label>
          <input
            type="email"
            name="user_email"
            className="w-full p-3 rounded-lg bg-gray-900 border border-cyan-500/30 focus:border-cyan-400 outline-none"
            placeholder="you@example.com"
            required
          />
        </div>
        <div>
          <label className="block mb-2 font-semibold">Message</label>
          <textarea
            name="message"
            className="w-full p-3 rounded-lg bg-gray-900 border border-cyan-500/30 focus:border-cyan-400 outline-none"
            placeholder="Tell me about your project..."
            rows={5}
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 transition"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
        {success && (
          <p className="text-green-400 mt-4 text-center">
            ✅ Message sent successfully!
          </p>
        )}
      </form>
    </div>
  );
}
