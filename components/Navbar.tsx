"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AiOutlineCloseSquare } from "react-icons/ai";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Facility Services", href: "/facility" },
    { label: "QHSES", href: "/hse" },
    // { label: "Tech Services", href: "/tech" },
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/our-team" },
];

export default function Navbar() {
    const pathname = usePathname();
    // const [isModalOpen, setIsModalOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Scroll listener with blur effect styling
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    // Close menu when clicking outside
    useEffect(() => {
        if (!menuOpen) return;
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            {/* ── Nav bar with glass morphism effect ── */}
            <nav
                className={`fixed top-0 left-0 right-0 z-999 transition-all duration-300 ${scrolled ? 'shadow-[0_4px_24px_rgba(26,86,219,0.07)]' : ''
                    }`}
                style={{
                    background: scrolled ? 'rgba(245,247,252,0.98)' : 'rgba(245,247,252,0.92)',
                    backdropFilter: 'blur(14px)',
                    borderBottom: '1px solid #e4e8f0',
                }}
            >
                <div className="max-w-290 mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href="/"
                        className={`font-(family-name:--font-mulish) flex items-center gap-2 text-xl tracking-[-0.5px] text-[#0a0f1e] ${menuOpen ? 'opacity-0 invisible' : 'opacity-100 visible'}`}
                    >
                        <Image
                            src="/logo.png"
                            alt="Company Logo"
                            width={120}
                            height={40}
                            priority
                            className="h-9 w-auto"
                        />
                    </Link>

                    {/* Desktop Navigation Links */}
                    <ul className="hidden lg:flex gap-8 list-none m-0 p-0">
                        {navLinks.map(({ label, href }) => {
                            const isActive = pathname === href;
                            return (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        className={`text-sm font-medium transition-colors duration-200 ${isActive
                                                ? "text-primary"
                                                : "text-[#3d4460] hover:text-primary"
                                            }`}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop CTA Button */}
                    <Link
                        href="/contact"
                        className="hidden lg:inline-flex bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary transition-all duration-200 hover:-translate-y-px whitespace-nowrap"
                    >
                        Get in Touch
                    </Link>

                    {/* Mobile Menu Button (Hamburger) */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 bg-transparent border-none cursor-pointer z-10"
                        aria-label="Toggle menu"
                        aria-expanded={menuOpen}
                    >
                        <span
                            className={`w-5 h-0.5 bg-[#0a0f1e] transition-all duration-300 ease-in-out ${menuOpen ? 'rotate-45 translate-y-2' : ''
                                }`}
                        />
                        <span
                            className={`w-5 h-0.5 bg-[#0a0f1e] transition-all duration-300 ease-in-out ${menuOpen ? 'opacity-0' : ''
                                }`}
                        />
                        <span
                            className={`w-5 h-0.5 bg-[#0a0f1e] transition-all duration-300 ease-in-out ${menuOpen ? '-rotate-45 -translate-y-2' : ''
                                }`}
                        />
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-998 transition-all duration-300 lg:hidden ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}
                onClick={closeMenu}
            />

            {/* Mobile Menu Panel */}
            <div
                ref={menuRef}
                className={`fixed top-0 right-0 h-full w-70 bg-white shadow-2xl z-999 transition-transform duration-300 ease-out lg:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="p-6 border-b border-[#e4e8f0]">
                        <Link
                            href="/"
                            className="font-(family-name:--font-mulish) text-2xl tracking-[-0.5px] text-[#0a0f1e]"
                            onClick={closeMenu}
                        >
                            <Image
                                src="/logo.png"
                                alt="Company Logo"
                                width={100}
                                height={32}
                                className="h-8 w-auto"
                            />
                        </Link>

                        <AiOutlineCloseSquare
                            className="absolute top-6 right-6 text-2xl text-[#0a0f1e] cursor-pointer hover:text-primary transition-colors"
                            onClick={closeMenu}
                        />
                    </div>

                    {/* Mobile Menu Links */}
                    <div className="flex-1 overflow-y-auto py-8 px-6">
                        <ul className="flex flex-col gap-6 list-none m-0 p-0">
                            {navLinks.map(({ label, href }) => {
                                const isActive = pathname === href;
                                return (
                                    <li key={href}>
                                        <Link
                                            href={href}
                                            onClick={closeMenu}
                                            className={`text-lg font-semibold transition-colors duration-200 block py-2 ${isActive
                                                    ? "text-primary"
                                                    : "text-[#3d4460] hover:text-primary"
                                                }`}
                                        >
                                            {label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Mobile Menu Footer with CTA */}
                    <div className="p-6 border-t border-[#e4e8f0]">
                        <Link
                            href="/contact"
                            onClick={closeMenu}
                            className="w-full bg-primary text-white px-6 py-3 rounded-xl text-base font-semibold hover:bg-primary transition-all duration-200 hover:-translate-y-px block text-center"
                        >
                            Get in Touch
                        </Link>
                        <p className="text-xs text-center text-[#7b839e] mt-3">
                            {`We'd`} love to hear from you
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}