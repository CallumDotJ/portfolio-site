// src/pages/Contact.jsx
export default function Contact() {
  return (
    <div className="bg-black text-white px-6 py-45 md:px-20">
      <h1 className="text-4xl font-extrabold mb-8 text-center">Contact Me</h1>
      <p className="text-center text-gray-300 mb-12">
        Let’s discuss your project and bring your ideas to life.
      </p>

      <form className="max-w-3xl mx-auto space-y-6">
        <div>
          <label className="block mb-2 font-semibold">Name</label>
          <input
            type="text"
            className="w-full p-3 rounded-lg bg-gray-900 border border-cyan-500/30 focus:border-cyan-400 outline-none"
            placeholder="Your Name"
          />
        </div>
        <div>
          <label className="block mb-2 font-semibold">Email</label>
          <input
            type="email"
            className="w-full p-3 rounded-lg bg-gray-900 border border-cyan-500/30 focus:border-cyan-400 outline-none"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="block mb-2 font-semibold">Message</label>
          <textarea
            className="w-full p-3 rounded-lg bg-gray-900 border border-cyan-500/30 focus:border-cyan-400 outline-none"
            placeholder="Tell me about your project..."
            rows={5}
          ></textarea>
        </div>
        <button className="bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-cyan-600 transition">
          Send Message
        </button>
      </form>
    </div>
  );
}
