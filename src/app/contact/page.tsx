import { Metadata } from "next";
import { ContactPageForm } from "@/components/ContactPageForm";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
    title: "Contact Us",
    description: "Get in touch with Terra Realty for all your luxury real estate needs",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#0D0D0D]">
            <div className="container-custom">
                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-4">
                        Get In Touch
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Have questions about our properties or services? We&apos;d love to hear from you.
                        Our team of luxury real estate experts is here to help.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Information */}
                    <div className="space-y-6">
                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                                        <MapPin className="w-6 h-6 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Visit Us</h3>
                                        <p className="text-gray-400 text-sm">
                                            123 Luxury Lane<br />
                                            Beverly Hills, CA 90210<br />
                                            United States
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                                        <Phone className="w-6 h-6 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Call Us</h3>
                                        <p className="text-gray-400 text-sm">
                                            <a href="tel:+1-310-555-0100" className="hover:text-[#C9A227] transition-colors">
                                                +1 (310) 555-0100
                                            </a>
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            Mon-Fri: 9AM - 6PM PST
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                                        <Mail className="w-6 h-6 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Email Us</h3>
                                        <p className="text-gray-400 text-sm">
                                            <a href="mailto:info@terrarealty.com" className="hover:text-[#C9A227] transition-colors">
                                                info@terrarealty.com
                                            </a>
                                        </p>
                                        <p className="text-gray-500 text-xs mt-1">
                                            We respond within 24 hours
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0">
                                        <Clock className="w-6 h-6 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-semibold mb-2">Office Hours</h3>
                                        <div className="text-gray-400 text-sm space-y-1">
                                            <p>Monday - Friday: 9AM - 6PM</p>
                                            <p>Saturday: 10AM - 4PM</p>
                                            <p>Sunday: By appointment</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6 md:p-8">
                                <h2 className="text-white text-2xl font-semibold mb-6">
                                    Send Us a Message
                                </h2>
                                <ContactPageForm />
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-12">
                    <Card className="bg-[#1A1A1A] border-white/10 overflow-hidden">
                        <div className="aspect-[16/6] bg-[#2A2A2A] flex items-center justify-center">
                            <div className="text-center">
                                <MapPin className="w-12 h-12 text-[#C9A227] mx-auto mb-3" />
                                <p className="text-gray-400">
                                    Interactive map would be displayed here
                                </p>
                                <p className="text-gray-500 text-sm">
                                    (Integrate Google Maps or Mapbox)
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
