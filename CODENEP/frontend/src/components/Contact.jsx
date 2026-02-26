import { useEffect, useState } from "react";
import { fetchContact, submitEnquiry } from "../services/api";

const Contact = () => {
  const [data, setData] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchContact()
      .then(setData)
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await submitEnquiry(form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
      setTimeout(() => setStatus(null), 4000);
    }
  };

  return (
   <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white">
  <div className="px-6 mx-auto max-w-7xl md:px-12">

    {/* Header */}
    <div className="mb-16 text-center">
      <p className="mb-3 text-sm font-semibold tracking-widest uppercase text-amber-500">
        {data?.sectionSubtitle}
      </p>
      <h2 className="text-4xl font-bold text-gray-900">
        {data?.sectionTitle}
      </h2>
      <p className="mt-4 text-gray-500">
        Reach out to us and we'll respond as soon as we can.
      </p>
    </div>

    <div className="grid items-center gap-16 lg:grid-cols-2">

      {/* LEFT - FORM CARD */}
      <div className="relative bg-white p-10 rounded-3xl shadow-2xl shadow-gray-300/40 border border-gray-100">

        <h3 className="mb-8 text-2xl font-bold text-gray-900">
          Send us a Message
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">

          <input
            type="text"
            name="name"
            placeholder="Your Name *"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl 
            focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-all"
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <input
              type="email"
              name="email"
              placeholder="Email Address *"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl 
              focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-all"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl 
              focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-all"
            />
          </div>

          <textarea
            name="message"
            rows={5}
            placeholder="Your Message *"
            required
            value={form.message}
            onChange={handleChange}
            className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl resize-none
            focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition-all"
          />

          {status === "success" && (
            <p className="text-green-600 font-medium">
              Message sent successfully!
            </p>
          )}

          {status === "error" && (
            <p className="text-red-500 font-medium">
              Something went wrong. Try again.
            </p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full py-4 text-lg font-semibold text-white 
            bg-gradient-to-r from-amber-500 to-orange-500 
            rounded-xl shadow-lg shadow-amber-500/40
            hover:scale-[1.02] hover:shadow-amber-500/60
            transition-all duration-300 disabled:opacity-50"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>

        </form>
      </div>

      {/* RIGHT - CONTACT INFO */}
      <div className="space-y-8">
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-gray-900">
            Address
          </h4>
          <p className="mt-2 text-gray-500">{data?.address}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-gray-900">
            Phone
          </h4>
          <a
            href={`tel:${data?.phone}`}
            className="mt-2 block text-gray-500 hover:text-amber-500"
          >
            {data?.phone}
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-gray-900">
            Email
          </h4>
          <a
            href={`mailto:${data?.email}`}
            className="mt-2 block text-gray-500 hover:text-amber-500"
          >
            {data?.email}
          </a>
        </div>
      </div>

    </div>
  </div>
</section>
  );
};

export default Contact;
