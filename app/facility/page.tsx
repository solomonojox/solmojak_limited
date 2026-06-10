// app/facility-services/page.tsx
'use client';

import React, { useState } from 'react';
import type { IconType } from 'react-icons';
import Image from 'next/image';
import {
    FaCheck,
    FaLeaf,
    FaShieldAlt,
    FaBolt,
    FaHardHat,
    FaPlug,
    FaWrench,
    FaHammer,
    FaChevronRight,
    //   FaPhoneAlt,
    //   FaMapMarkerAlt,
    //   FaLinkedin,
    //   FaInstagram,
    //   FaTwitter,
    //   FaFacebook,
    //   FaEnvelope
} from 'react-icons/fa';

// Service Card Component with animation
const ServiceCard = ({ icon: Icon, title, description, index }: { icon: IconType; title: string; description: string; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden"
            style={{ animationDelay: `${index * 0.1}s` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Animated linear border on hover */}
            <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl -z-10" style={{ padding: '2px' }} />
            <div className="absolute inset-0.5 bg-white rounded-2xl -z-10" />

            {/* Icon with animation */}
            <div className={`flex justify-center mb-6 transition-transform duration-500 ${isHovered ? 'scale-110 rotate-6' : 'scale-100'}`}>
                <div className="w-20 h-20 bg-linear-to-br from-blue-50 to-blue-100 rounded-full flex items-center justify-center">
                    <Icon className="w-10 h-10 text-blue-600" />
                </div>
            </div>

            <h4 className="text-xl font-semibold text-gray-800 text-center mb-3">{title}</h4>
            <div className="w-16 h-0.5 bg-linear-to-r from-blue-600 to-blue-400 mx-auto mb-5 transition-all duration-300 group-hover:w-24" />
            <p className="text-gray-600 text-center leading-relaxed">{description}</p>
        </div>
    );
};

// Gallery Image Component with lazy loading and lightbox
const GalleryImage = ({ src, alt, index }: { src: string; alt: string; index: number }) => {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div
            className="relative overflow-hidden rounded-xl shadow-md group cursor-pointer"
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <div className={`relative w-72 h-64 overflow-hidden ${!isLoaded ? 'bg-gray-200 animate-pulse' : ''}`}>
                <Image
                    src={src}
                    alt={alt}
                    fill
                    className={`object-cover transition-transform duration-700 group-hover:scale-110 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                    onLoad={() => setIsLoaded(true)}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                <span className="text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-full">View Project</span>
            </div>
        </div>
    );
};

// Main Component
export default function FacilityServicesPage() {
    const services = [
        {
            icon: FaLeaf,
            title: "Cleaning and Waste Management",
            description: "Our well trained janitor/cleaners provide quality cleaning services to health, safety and environmental standards. We offer waste collection and disposal through approved bodies."
        },
        {
            icon: FaShieldAlt,
            title: "Security Services",
            description: "We provide professional security guards that protects your facility ensuring good access control and emergency response. 24/7 maximum security with CCTV surveillance."
        },
        {
            icon: FaBolt,
            title: "Power Management",
            description: "Delivering outstanding energy solutions, safety documentation, safety audits, and power management to optimize your facility's energy consumption and reduce costs."
        },
        {
            icon: FaHardHat,
            title: "Renovations",
            description: "Our renovation services breathe new life into your spaces. We specialize in revitalizing homes, offices, and commercial properties to suit your unique vision."
        },
        {
            icon: FaPlug,
            title: "Electrical Installation",
            description: "From precise wiring to fixture installations with strong focus on safety and energy efficiency, our certified electricians deliver expert results."
        },
        {
            icon: FaWrench,
            title: "Plumbing Works",
            description: "Comprehensive solutions including installation, repair, and maintenance, ensuring efficient water supply and seamless waste management."
        },
        {
            icon: FaHammer,
            title: "Carpentry Works",
            description: "Our expert team delivers custom designs, precise installations, and meticulous craftsmanship for all your woodworking projects."
        }
    ];

    const galleryImages = [
        '/gallery/axl.png', '/gallery/elrhema_1.jpg', '/gallery/elrhema_3.jpg',
        '/gallery/twps_1.jpg', '/gallery/twps_2.jpg', '/gallery/twps_3.jpg',
        '/gallery/twps_5.jpg', '/gallery/twps_6.jpg', '/gallery/twps_7.jpg',
        '/gallery/el_4.jpg', '/gallery/el_5.jpg', '/gallery/el_6.jpg',
    ];

    return (
        <main className="min-h-screen bg-linear-to-b from-gray-50 to-white">
            {/* Hero Section */}
            <section className="relative h-[70vh] min-h-125 flex items-center justify-center overflow-hidden">
                {/* Background Image with Parallax Effect */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed transform scale-105"
                    style={{
                        backgroundImage: 'url(/fm-image.jpg)',
                        backgroundBlendMode: 'overlay'
                    }}
                />
                <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/70" />

                {/* Animated Content */}
                <div className="relative z-10 text-center px-4 animate-fadeInUp">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
                        Facility Management
                        <span className="block text-blue-400">Services</span>
                    </h1>
                    <div className="w-24 h-1 bg-linear-to-r from-blue-500 to-blue-300 mx-auto rounded-full animate-pulse" />
                </div>

                {/* Floating Chevron */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <FaChevronRight className="w-6 h-6 text-white/70 rotate-90" />
                </div>
            </section>

            {/* Intro Text Section */}
            <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto animate-slideUp">
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-100">
                    <p className="text-gray-700 leading-relaxed text-lg">
                        Facility Management has proven over time that core business can be solely focused on productivity while
                        the occupants of the facility still enjoy functionality, safety, and comfort.
                        <br /><br />
                        <span className="font-semibold text-blue-700">SOLMOJAK LIMITED</span> is committed to bringing safety, comfort,
                        and functionality to your facility using best practices of facility management services for organizational
                        improvement and productivity.
                        <br /><br />
                        Furthermore, SOLMOJAK LIMITED stands to address:
                    </p>

                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                        <div className="space-y-3">
                            {[
                                "Distractions from core business areas due to frequent facility management issues",
                                "High Power generation cost",
                                "Unexplained costs that result in lack of transparency",
                                "Difficulty in tracking maintenance requests"
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
                                    <div className="shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                                        <FaCheck className="w-3.5 h-3.5 text-green-600" />
                                    </div>
                                    <span className="text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className="space-y-3">
                            {[
                                "Safe and clean working environment",
                                "Functionality and comfort of your facility",
                                "24/7 professional support",
                                "Cost-effective solutions"
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300">
                                    <div className="shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                                        <FaCheck className="w-3.5 h-3.5 text-green-600" />
                                    </div>
                                    <span className="text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-16 px-4 md:px-8 bg-linear-to-b from-gray-50 to-white">
                <div className="max-w-7xl mx-auto">
                    {/* Section Header */}
                    <div className="text-center mb-16 animate-fadeIn">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            At <span className="text-blue-600">Solmojak Limited</span>
                        </h2>
                        <div className="w-20 h-1 bg-linear-to-r from-blue-600 to-blue-400 mx-auto rounded-full mb-6" />
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            We offer the following quality facility management services to all Clients:
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={index}
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Photo Gallery Section */}
            <section className="py-16 px-4 md:px-8 bg-gray-900">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Photo Gallery</h2>
                        <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-blue-300 mx-auto rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
                        {galleryImages.map((img, index) => (
                            <GalleryImage key={index} src={img} alt={`Gallery image ${index + 1}`} index={index} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}