import Image from "next/image";

const services = [
    {
        title: "QHSES Safety",
        image: "/o-safety.jpeg",
        description:
            "We provide Quality, Health, Safety, Environment, and Sustainability services to all workplaces and the advocacy of Occupational Health, Safety and Environment to increase employee safety, well-being and organisational productivity.",
        accent: "Safety",
    },
    {
        title: "Project Safety Management",
        image: "/s-safety.jpg",
        description:
            "Our project safety management services provide QHSES advisory support on project management. We help you analyse work environments and design programmes to control, eliminate, and prevent project incidents.",
        accent: "Management",
    },
    {
        title: "QHSES Training",
        image: "/training.jpg",
        description:
            "We offer a diverse selection of training courses — both virtual and in-person — covering Quality Health, Safety, Environment, and Sustainability for various work environments and occupational safety needs.",
        accent: "Training",
    },
    {
        title: "Manpower Outsourcing",
        image: "/outsource.jpg",
        description:
            "Our consultancy excels in providing exceptional recruitment and vetting services to our clients. We assist organisations in finding the right talent and ensuring a rigorous screening process, delivering reliable and trustworthy results.",
        accent: "Outsourcing",
    },
    {
        title: "Safety Consultancy Service",
        image: "/service2.jpg",
        description:
            "We deliver outstanding trainings, safety documentation, safety audits, safety management manuals, manpower outsourcing, and fire safety services to upgrade your organisation's safety lifestyle.",
        accent: "Consultancy",
    },
];

const stats = [
    { value: "2.3M+", label: "Workers die yearly from occupational causes (ILO)" },
    { value: "$3T", label: "Annual global economic cost of workplace incidents" },
    { value: "100%", label: "Commitment to reducing preventable workplace harm" },
];

const checklist = [
    "Reduce avoidable illness and injury costs",
    "Improve your HSE safety culture across all levels",
    "Enhance health and safety decision-making for efficient operations",
];

export default function HSEPage() {
    return (
        <main className="bg-white text-[#1a1f2e]">

            {/* ── Hero ── */}
            <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-[#0f172a]">
                <div className="absolute inset-0">
                    <Image
                        src="/o-safety.jpeg"
                        alt="Workplace safety"
                        fill
                        className="object-cover opacity-25"
                        priority
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-[#0f172a]/60 via-[#0f172a]/40 to-[#0f172a]" />
                </div>

                <div className="relative z-10 max-w-300 mx-auto px-6 pb-20 pt-32 w-full">
                    <div className="inline-flex items-center gap-2 mb-6">
                        <span className="w-6 h-0.5 bg-[#1257DC]" />
                        <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.2em]">
                            QHSES Services
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] max-w-3xl mb-8">
                        Quality Health, Safety,{" "}
                        <span className="text-[#1257DC]">Environment</span>{" "}
                        &amp; Sustainability
                    </h1>

                    <p className="text-slate-300 text-lg max-w-xl leading-relaxed mb-12">
                        Safeguarding your most essential asset — your people — through
                        world-class QHSES consultancy and proven safety systems.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden max-w-2xl">
                        {stats.map(({ value, label }) => (
                            <div key={value} className="bg-white/5 backdrop-blur-sm px-6 py-5">
                                <p className="text-3xl font-black text-[#1257DC] mb-1">{value}</p>
                                <p className="text-slate-400 text-xs leading-snug">{label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Intro ── */}
            <section className="bg-white py-20">
                <div className="max-w-300 mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 mb-5">
                            <span className="w-6 h-0.5 bg-[#1257DC]" />
                            <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.2em]">
                                Why It Matters
                            </span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-black leading-tight mb-6 text-[#1a1f2e]">
                            Every workplace carries a duty of care
                        </h2>
                        <div className="space-y-4 text-slate-600 text-[15px] leading-relaxed">
                            <p>
                                The ILO reports that more than 2.3 million workers die every year
                                due to occupational accidents or work-related diseases, with an
                                annual economic cost to the global economy of approximately $3
                                trillion. Preventing these illnesses and accidents must be a vital
                                priority for every organisation.
                            </p>
                            <p>
                                SOLMOJAK LIMITED applies best practices to ensure QHSES
                                performance measurement, improved safety culture, hazard
                                recognition and analysis, and meaningful safety data collection.
                            </p>
                        </div>

                        <ul className="mt-8 space-y-3">
                            {checklist.map((item) => (
                                <li key={item} className="flex items-start gap-3">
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
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative">
                        <div className="rounded-2xl overflow-hidden aspect-4/3 relative">
                            <Image
                                src="/training.jpg"
                                alt="QHSES training"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-[#1257DC]/80 to-transparent" />
                            <div className="absolute bottom-0 left-0 p-8">
                                <p className="text-white text-xl font-black leading-snug max-w-xs">
                                    Human capital is every organisation&apos;s most vital asset.
                                </p>
                            </div>
                        </div>
                        <div className="absolute -top-5 -right-5 w-24 h-24 rounded-2xl bg-[#1257DC] flex flex-col items-center justify-center shadow-xl shadow-[#1257DC]/30">
                            <span className="text-white text-2xl font-black leading-none">5+</span>
                            <span className="text-blue-200 text-[10px] font-semibold uppercase tracking-wider text-center leading-tight mt-1">
                                Core Services
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Services ── */}
            <section className="bg-[#f8faff] py-20">
                <div className="max-w-300 mx-auto px-6">
                    <div className="text-center mb-14">
                        <div className="inline-flex items-center gap-2 mb-4">
                            <span className="w-6 h-0.5 bg-[#1257DC]" />
                            <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.2em]">
                                At Solmojak Limited
                            </span>
                            <span className="w-6 h-0.5 bg-[#1257DC]" />
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-black text-[#1a1f2e] mb-4">
                            Our QHSES Consultancy Services
                        </h2>
                        <p className="text-slate-500 text-[15px] max-w-xl mx-auto leading-relaxed">
                            We offer quality occupational health, safety and environment
                            consultancy services tailored to every client&apos;s operational needs.
                        </p>
                    </div>

                    <div className="flex flex-col gap-8">
                        {services.map(({ title, image, description, accent }, i) => (
                            <div
                                key={title}
                                className="group grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg hover:shadow-blue-100 transition-shadow duration-300"
                            >
                                <div
                                    className={[
                                        "relative aspect-video md:aspect-auto overflow-hidden",
                                        i % 2 !== 0 ? "md:order-last" : "",
                                    ].join(" ")}
                                >
                                    <Image
                                        src={image}
                                        alt={title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-[#1257DC]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>

                                <div className="flex flex-col justify-center px-8 py-10 bg-white">
                                    <span className="text-[#1257DC] text-xs font-bold uppercase tracking-[0.18em] mb-3">
                                        {accent}
                                    </span>
                                    <h3 className="text-2xl font-black text-[#1a1f2e] mb-1 leading-tight">
                                        {title}
                                    </h3>
                                    <div className="w-10 h-0.75 bg-[#1257DC] rounded-full mb-5" />
                                    <p className="text-slate-600 text-[15px] leading-relaxed">{description}</p>

                                    <div className="mt-8">
                                        <a
                                            href="/contact"
                                            className="inline-flex items-center gap-2 text-[#1257DC] text-sm font-bold hover:gap-3 transition-all duration-150"
                                        >
                                            Enquire about this service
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
                                </div>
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
                            Ready to strengthen your safety culture?
                        </h2>
                        <p className="text-blue-200 text-[15px]">
                            Talk to our QHSES experts and get a tailored consultancy plan for your organisation.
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