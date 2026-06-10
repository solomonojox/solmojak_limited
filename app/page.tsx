"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";

/* ── Data ── */
const services = [
  {
    title: "Facility Management",
    image: "/facility.jpg",
    description:
      "Quality cleaning, security, mechanical, electrical, plumbing, and renovation of buildings.",
    href: "/facility",
  },
  {
    title: "QHSES",
    image: "/s-safety.jpg",
    description:
      "Quality Health, Safety, Environment & Sustainability consultancy ensuring the safety of lives and properties.",
    href: "/hse",
  },
  {
    title: "Tech Services",
    image: "/tech.jpg",
    description:
      "Web development, UI/UX, branding, graphic design, and innovative digital solutions.",
    href: "/tech",
  },
  {
    title: "Consultancy & Training",
    image: "/training.jpg",
    description:
      "Quality consultancy services, staff trainings, and manpower outsourcing tailored to your needs.",
    href: "/hse",
  },
];

const clients = [
  { name: "El-Rhema Hospital", image: "/elrhema.jpg" },
  { name: "TWPS", image: "/twps.jpg" },
  { name: "Fruit & Veggies", image: "/f&v.jpg" },
  { name: "Nalmy Agro", image: "/nalmy.jpg" },
  { name: "Axis Lamp Security", image: "/als.jpg" },
  { name: "Almondspring Schools", image: "/Almond.jpg" },
];

// const socialLinks = [
//   { label: "LinkedIn", href: "https://linkedin.com/company/solmojakltd" },
//   { label: "Instagram", href: "https://instagram.com/solmojakltd" },
//   { label: "X / Twitter", href: "https://twitter.com/solmojakltd" },
//   { label: "Facebook", href: "https://facebook.com/solmojakltd" },
// ];

const stats = [
  { value: "3+", label: "Service Verticals" },
  { value: "6+", label: "Trusted Clients" },
  { value: "2021", label: "Est." },
];

/* ── Auto-scrolling clients ticker ── */
function ClientsTicker() {
  const doubled = [...clients, ...clients]; // seamless loop

  return (
    <div className="relative overflow-hidden">
      {/* fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-lenear-to-r from-[#f8faff] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-lenear-to-l from-[#f8faff] to-transparent z-10" />

      <div className="flex gap-6 animate-ticker w-max">
        {doubled.map(({ name, image }, i) => (
          <div
            key={`${name}-${i}`}
            className="group shrink-0 w-52 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:shadow-blue-100 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <div className="relative w-full h-32 overflow-hidden">
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-4 py-3">
              <p className="text-[13px] font-bold text-[#1a1f2e] text-center">{name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Contact form ── */
function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Replace with your actual form endpoint / server action
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Name
          </label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            placeholder="Your name"
            className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Email
          </label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="your@email.com"
            className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Tell us how we can help…"
          className="px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
        />
      </div>

      {status === "sent" ? (
        <div className="flex items-center gap-3 px-5 py-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm font-semibold">
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          Message sent! We&apos;ll be in touch shortly.
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white text-sm font-bold tracking-wide shadow-lg shadow-primary/25 hover:bg-[#0d44b5] hover:-translate-y-px disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-150 self-start"
        >
          {status === "sending" ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Sending…
            </>
          ) : (
            <>
              Send Message
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>
      )}
    </form>
  );
}

/* ── Page ── */
export default function HomePage() {
  return (
    <main className="bg-white text-[#1a1f2e] overflow-x-hidden">

      {/* ════════════════════════════════
          HERO
      ════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0f172a]">
        {/* BG image */}
        <div className="absolute inset-0">
          <Image
            src="/images/facility.jpg"
            alt="Solmojak hero"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-lenear-to-br from-[#0f172a] via-[#0f172a]/90 to-primary/20" />
        </div>

        {/* Decorative circle */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-150 h-150 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-300 mx-auto px-6 py-32 w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="w-6 h-0.5 bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">
                Welcome to
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6">
              SOLMOJAK{" "}
              <span className="text-primary">LIMITED</span>
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed max-w-lg mb-10">
              From pristine spaces to cutting-edge tech — we&apos;ve got your
              facility covered with top-notch management, safety consulting, and
              innovative solutions.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/30 hover:bg-[#0d44b5] hover:-translate-y-px transition-all duration-150"
              >
                Our Services
                <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3v10M3 8l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold backdrop-blur-sm hover:bg-white/20 hover:-translate-y-px transition-all duration-150"
              >
                Get in Touch
              </Link>
            </div>

            {/* Social links */}
            <div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-3">
                Connect with us
              </p>
              <div className="flex gap-3">
                {[
                  { label: "LinkedIn", href: "https://linkedin.com/company/solmojakltd", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
                  { label: "Instagram", href: "https://instagram.com/solmojakltd", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" },
                  { label: "Twitter", href: "https://twitter.com/solmojakltd", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
                  { label: "Facebook", href: "https://facebook.com/solmojakltd", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
                ].map(({ label, href, path }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 border border-white/15 text-slate-300 hover:bg-primary hover:text-white hover:border-primary hover:-translate-y-0.5 transition-all duration-150"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d={path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: stat cards */}
          <div className="hidden lg:grid grid-cols-1 gap-4 max-w-xs ml-auto">
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-8 py-6 flex items-center gap-5">
                <span className="text-4xl font-black text-primary">{value}</span>
                <span className="text-slate-400 text-sm leading-snug">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          SERVICES
      ════════════════════════════════ */}
      <section id="services" className="bg-white py-20">
        <div className="max-w-300 mx-auto px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-0.5 bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">
                What we do
              </span>
              <span className="w-6 h-0.5 bg-primary" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-[#1a1f2e] mb-4">
              Our Services
            </h2>
            <p className="text-slate-500 text-[15px] max-w-lg mx-auto leading-relaxed">
              Below are the core services offered by Solmojak Limited to clients
              across Nigeria.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ title, image, description, href }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-100 hover:-translate-y-1.5 transition-all duration-300 bg-white"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="w-8 h-0.75 bg-primary rounded-full mb-3" />
                  <h3 className="text-[15px] font-black text-[#1a1f2e] mb-2 leading-tight">
                    {title}
                  </h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed flex-1">
                    {description}
                  </p>
                  <div className="mt-5 flex items-center gap-1.5 text-primary text-xs font-bold group-hover:gap-2.5 transition-all duration-150">
                    View More
                    <svg className="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          HIRE US BANNER
      ════════════════════════════════ */}
      <section className="bg-primary py-14">
        <div className="max-w-300 mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <p className="text-white text-xl md:text-2xl font-black max-w-2xl leading-snug">
            Hire us today for reliable and cost-effective services — reach us
            through any of our platforms.
          </p>
          <Link
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-primary text-sm font-bold shadow-lg hover:bg-blue-50 hover:-translate-y-px transition-all duration-150"
          >
            Contact Us
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════
          CLIENTS
      ════════════════════════════════ */}
      <section className="bg-[#f8faff] py-20">
        <div className="max-w-300 mx-auto px-6 mb-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-0.5 bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">
                Trusted By
              </span>
              <span className="w-6 h-0.5 bg-primary" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-[#1a1f2e]">
              Our Clients
            </h2>
          </div>
        </div>
        <ClientsTicker />
      </section>

      {/* ════════════════════════════════
          CONTACT
      ════════════════════════════════ */}
      <section id="contact" className="bg-white py-20">
        <div className="max-w-300 mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">

          {/* Left: info */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="w-6 h-0.5 bg-primary" />
              <span className="text-primary text-xs font-bold uppercase tracking-[0.2em]">
                Let&apos;s Talk
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black leading-tight mb-4 text-[#1a1f2e]">
              Get in Touch
            </h2>
            <p className="text-slate-500 text-[15px] leading-relaxed mb-10 max-w-md">
              Ready to work with us? Reach out and one of our team members will
              respond promptly.
            </p>

            <div className="space-y-4">
              {[
                {
                  label: "WhatsApp / Phone",
                  value: "08158194393",
                  href: "https://wa.me/2348158194393",
                },
                {
                  label: "Mobile",
                  value: "08139715020",
                  href: "tel:08139715020",
                },
                {
                  label: "Address",
                  value: "1, Olowoporoku Street, Oshodi, Lagos State, Nigeria",
                  href: null,
                },
              ].map(({ label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <span className="mt-0.5 shrink-0 w-9 h-9 rounded-xl bg-primary/8 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-[15px] text-[#1a1f2e] font-semibold hover:text-primary transition-colors"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-[15px] text-[#1a1f2e] font-semibold">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="bg-[#f8faff] rounded-2xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-lg font-black text-[#1a1f2e] mb-6">
              Send us a message
            </h3>
            <ContactForm />
          </div>
        </div>
      </section>

    </main>
  );
}