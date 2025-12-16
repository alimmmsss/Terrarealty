import Link from "next/link";
import { Crown, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
    company: [
        { href: "/about", label: "About Us" },
        { href: "/properties", label: "Properties" },
        { href: "/agents", label: "Our Agents" },
        { href: "/careers", label: "Careers" },
    ],
    support: [
        { href: "/contact", label: "Contact Us" },
        { href: "/faq", label: "FAQ" },
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
    ],
    properties: [
        { href: "/properties?type=SALE", label: "For Sale" },
        { href: "/properties?type=RENT", label: "For Rent" },
        { href: "/properties?featured=true", label: "Featured" },
        { href: "/properties?status=AVAILABLE", label: "New Listings" },
    ],
};

const socialLinks = [
    { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
    { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
    { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
    { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[#0A0A0A] border-t border-white/10">
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-[#C9A227]">
                                <Crown className="w-5 h-5 text-[#C9A227]" />
                            </div>
                            <span className="font-serif text-2xl font-semibold text-white">
                                Terra Realty
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Your trusted partner in finding luxury properties. We specialize
                            in premium real estate, offering exclusive listings and
                            personalized service.
                        </p>
                        {/* Social Links */}
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-[#C9A227] hover:border-[#C9A227]/50 transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-[#C9A227] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Properties Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Properties</h4>
                        <ul className="space-y-3">
                            {footerLinks.properties.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-[#C9A227] transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
                                <span className="text-gray-400 text-sm">
                                    123 Luxury Lane, Suite 100
                                    <br />
                                    Beverly Hills, CA 90210
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
                                <a
                                    href="tel:+1234567890"
                                    className="text-gray-400 text-sm hover:text-[#C9A227] transition-colors"
                                >
                                    +1 (234) 567-890
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
                                <a
                                    href="mailto:info@terra-realty.com"
                                    className="text-gray-400 text-sm hover:text-[#C9A227] transition-colors"
                                >
                                    info@terra-realty.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <Separator className="my-10 bg-white/10" />

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm">
                        © {currentYear} Terra Realty. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {footerLinks.support.slice(2).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-500 text-sm hover:text-[#C9A227] transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
