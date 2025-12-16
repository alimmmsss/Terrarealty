import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Building2, Globe } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
    title: "About Us",
    description: "Learn about Terra Realty, our mission, and our team of luxury real estate experts.",
};

const stats = [
    { icon: Building2, value: "500+", label: "Properties Sold" },
    { icon: Users, value: "1,200+", label: "Satisfied Clients" },
    { icon: Award, value: "15+", label: "Years of Excellence" },
    { icon: Globe, value: "50+", label: "Cities Covered" },
];

const team = [
    {
        name: "Sarah Anderson",
        role: "Founder & CEO",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400",
        bio: "With over 20 years of experience in luxury real estate, Sarah founded Terra Realty with a vision to redefine the property buying experience.",
    },
    {
        name: "Michael Chen",
        role: "Head of Sales",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400",
        bio: "Michael brings a wealth of market knowledge and negotiation expertise, ensuring our clients get the best value for their investments.",
    },
    {
        name: "Emily Rodriguez",
        role: "Senior Agent",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400",
        bio: "Specializing in waterfront properties, Emily dedicates herself to finding the perfect dream home for every client.",
    },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#0D0D0D]">
            <div className="container-custom">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <span className="text-[#C9A227] text-sm font-medium uppercase tracking-wider">
                        Our Story
                    </span>
                    <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mt-4 mb-6">
                        Redefining Luxury Real Estate
                    </h1>
                    <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
                        At Terra Realty, we believe that a home is more than just a place to live—it's a sanctuary, a statement, and a legacy.
                        Since our inception, we have been dedicated to connecting discerning clients with the world's most exclusive properties.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => (
                        <Card key={index} className="bg-[#1A1A1A] border-white/10 text-center group hover:border-[#C9A227]/50 transition-colors">
                            <CardContent className="p-6">
                                <div className="w-12 h-12 mx-auto rounded-full bg-[#C9A227]/10 flex items-center justify-center mb-4 group-hover:bg-[#C9A227]/20 transition-colors">
                                    <stat.icon className="w-6 h-6 text-[#C9A227]" />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                                <p className="text-gray-400 text-sm">{stat.label}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Mission Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200"
                            alt="Modern Office"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="space-y-6">
                        <h2 className="font-serif text-3xl font-bold text-white">
                            Our Mission
                        </h2>
                        <p className="text-gray-400 leading-relaxed">
                            Our mission is to provide an unparalleled real estate experience by combining cutting-edge technology with personalized service.
                            We strive to understand the unique needs of every client, ensuring that each transaction is smooth, transparent, and successful.
                        </p>
                        <p className="text-gray-400 leading-relaxed">
                            Whether you are buying your first home, seeking a vacation retreat, or investing in prime real estate, Terra Realty is your trusted partner in navigating the luxury market.
                        </p>
                    </div>
                </div>

                {/* Team Section */}
                <div>
                    <h2 className="font-serif text-3xl font-bold text-white text-center mb-12">
                        Meet Our Team
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {team.map((member, index) => (
                            <Card key={index} className="bg-[#1A1A1A] border-white/10 overflow-hidden group">
                                <div className="relative aspect-[3/4]">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                        <h3 className="text-xl font-bold text-white">{member.name}</h3>
                                        <p className="text-[#C9A227] font-medium mb-2">{member.role}</p>
                                        <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                                            {member.bio}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
