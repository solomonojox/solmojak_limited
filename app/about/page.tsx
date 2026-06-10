import Image from "next/image";

const services = [
    "Effective cleaning services for offices, homes, and public spaces",
    "Power management, electrical systems, plumbing, and building renovation",
    "Quality Health, Safety, Environment & Sustainability consultancy",
];

const values = [
    {
        title: "Vision",
        image: "/vision.png",
        description:
            "To become the most sought-after facility management, safety, and branding company in Nigeria.",
        accent: "Where we are going",
    },
    {
        title: "Mission",
        image: "/mission.png",
        description:
            "To consistently deliver effective and efficient facility services to world standards. To ensure compliance with international, national, and state safety procedures. To creatively produce outstanding designs that translate our customers' vision.",
        accent: "How we get there",
    },
    {
        title: "Core Value",
        image: "/core-values.png",
        description:
            "Trust, Integrity, and Service Excellence — TISE. These three principles guide every decision, every engagement, and every result we deliver.",
        accent: "What drives us",
    },
];

export default function AboutPage() {
    return (
        <main className="bg-white text-[#1a1f2e]">

            {/* ── Hero ── */}
            <section className="relative min-h-[55vh] flex items-end overflow-hidden bg-[#0f172a]">
                <div className="absolute inset-0">
                    <Image
                        src="/about.jpg"
                        alt="About Solmojak"
                        fill
                        className="object-cover opacity-20"
                        priority
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-[#0f172a]/50 via-[#0f172a]/40 to-[#0f172a]" />
                </div>

                <div className="relative z-10 max-w-300 mx-auto px-6 pb-16 pt-36 w-full">
                    <div className="inline-flex items-center gap-2 mb-5">
                        <span className="w-6 h-0.5 bg-[#1257DC]" />
                        <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.2em]">
                            Est. March 2021
                        </span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] max-w-2xl">
                        Who We{" "}
                        <span className="text-[#1257DC]">Are</span>
                    </h1>
                </div>
            </section>

            {/* ── About Body ── */}
            <section className="bg-white py-20">
                <div className="max-w-300 mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                    {/* Text */}
                    <div>
                        <div className="inline-flex items-center gap-2 mb-5">
                            <span className="w-6 h-0.5 bg-[#1257DC]" />
                            <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.2em]">
                                About Us
                            </span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-black leading-tight mb-6">
                            Facility Management, Safety &amp; Tech — under one roof
                        </h2>
                        <div className="space-y-4 text-slate-600 text-[15px] leading-relaxed">
                            <p>
                                SOLMOJAK Limited is a facility management, Quality Health, Safety,
                                Environment and Sustainability consultancy, and Tech company,
                                established in March 2021.
                            </p>
                            <p>
                                Whether you need proper maintenance and management of your facility
                                for productivity, safety, and the comfort of your workers and
                                occupants — SOLMOJAK Limited is your partner of choice.
                            </p>
                        </div>

                        {/* Services list */}
                        <div className="mt-8 space-y-3">
                            {services.map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-[#1257DC]/10 flex items-center justify-center">
                                        <svg className="w-3 h-3 text-[#1257DC]" viewBox="0 0 12 12" fill="none">
                                            <path
                                                d="M2 6l3 3 5-5"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </span>
                                    <span className="text-[15px] text-slate-700">{item}</span>
                                </div>
                            ))}
                        </div>

                        {/* Pull quote */}
                        <blockquote className="mt-10 pl-5 border-l-[3px] border-[#1257DC]">
                            <p className="text-[#1a1f2e] text-[15px] font-semibold italic leading-relaxed">
                                &ldquo;The safety of people is much more important than anything else.
                                The near miss reported today is the accident that doesn&apos;t occur
                                tomorrow.&rdquo;
                            </p>
                        </blockquote>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <div className="rounded-2xl overflow-hidden aspect-4/3 relative shadow-xl shadow-slate-200">
                            <Image
                                src="/about.jpg"
                                alt="About Solmojak Limited"
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Floating stat */}
                        <div className="absolute -bottom-5 -left-5 bg-[#1257DC] rounded-2xl px-6 py-4 shadow-xl shadow-[#1257DC]/30">
                            <p className="text-white text-2xl font-black leading-none">2021</p>
                            <p className="text-blue-200 text-[11px] font-semibold uppercase tracking-wider mt-1">
                                Founded
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Values ── */}
            <section className="bg-[#f8faff] py-20">
                <div className="max-w-300 mx-auto px-6">

                    {/* Header */}
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 mb-4">
                            <span className="w-6 h-0.5 bg-[#1257DC]" />
                            <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.2em]">
                                Our Values
                            </span>
                            <span className="w-6 h-0.5 bg-[#1257DC]" />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-black text-[#1a1f2e]">
                            What we stand for
                        </h2>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map(({ title, image, description, accent }) => (
                            <div
                                key={title}
                                className="group bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg hover:shadow-blue-100 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 rounded-xl bg-[#1257DC]/8 flex items-center justify-center mb-6 group-hover:bg-[#1257DC]/15 transition-colors duration-300">
                                    <Image
                                        src={image}
                                        alt={title}
                                        width={32}
                                        height={32}
                                        className="object-contain"
                                    />
                                </div>

                                <span className="text-[#1257DC] text-[11px] font-bold uppercase tracking-[0.18em] mb-2">
                                    {accent}
                                </span>
                                <h3 className="text-xl font-black text-[#1a1f2e] mb-1">{title}</h3>
                                <div className="w-8 h-0.75 bg-[#1257DC] rounded-full mb-4" />
                                <p className="text-slate-600 text-[14.5px] leading-relaxed flex-1">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="bg-[#1257DC] py-16">
                <div className="max-w-300 mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl lg:text-3xl font-black text-white mb-2">
                            Partner with Solmojak Limited today
                        </h2>
                        <p className="text-blue-200 text-[15px]">
                            Let&apos;s discuss how we can serve your facility, safety, or tech needs.
                        </p>
                    </div>
                    <a
                        href="/contact"
                        className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#1257DC] text-sm font-bold tracking-wide shadow-lg hover:bg-blue-50 hover:-translate-y-px transition-all duration-150"
                    >
                        Get in Touch
                        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                            <path
                                d="M3 8h10M9 4l4 4-4 4"
                                stroke="currentColor"
                                strokeWidth="1.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </a>
                </div>
            </section>

        </main>
    );
}