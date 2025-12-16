import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getPropertyBySlug, getProperties } from "@/actions/properties";
import { ImageGallery } from "@/components/ImageGallery";
import { ContactForm } from "@/components/ContactForm";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice, formatSqft } from "@/lib/utils";
import {
    ArrowLeft,
    Bed,
    Bath,
    Maximize,
    MapPin,
    Calendar,
    Home,
    Car,
    Trees,
    Share2,
    Heart,
    User,
    Mail,
    Phone,
} from "lucide-react";

interface PropertyPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
    const { slug } = await params;
    const property = await getPropertyBySlug(slug);

    if (!property) {
        return {
            title: "Property Not Found",
        };
    }

    return {
        title: property.title,
        description: property.description.slice(0, 160),
        openGraph: {
            title: property.title,
            description: property.description.slice(0, 160),
            images: property.images[0]?.url ? [property.images[0].url] : [],
        },
    };
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { slug } = await params;
    const property = await getPropertyBySlug(slug);

    if (!property) {
        notFound();
    }

    // Get similar properties (same city or type)
    const similarPropertiesData = await getProperties({
        city: property.city,
        propertyType: property.propertyType,
        limit: 3,
        status: "AVAILABLE",
    });

    // Filter out current property
    const similarProperties = similarPropertiesData.items.filter(
        (p) => p.id !== property.id
    );

    const amenities = (property.propertyAmenities || []).map((pa) => pa.amenity);

    return (
        <div className="min-h-screen pt-20 pb-16 bg-[#0D0D0D]">
            <div className="container-custom">
                {/* Back Navigation */}
                <Link href="/properties" className="inline-flex items-center text-gray-400 hover:text-[#C9A227] mb-6 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Properties
                </Link>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <Badge className="bg-[#C9A227] text-black font-medium">
                                {property.propertyType === "SALE" ? "For Sale" : "For Rent"}
                            </Badge>
                            <Badge variant="outline" className="border-white/20 text-white">
                                {property.status}
                            </Badge>
                            {property.featured && (
                                <Badge className="bg-white/90 text-black">Featured</Badge>
                            )}
                        </div>
                        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-3">
                            {property.title}
                        </h1>
                        <div className="flex items-center gap-2 text-gray-400">
                            <MapPin className="w-4 h-4 text-[#C9A227]" />
                            <span>
                                {property.address}, {property.city}, {property.state} {property.zipCode}
                            </span>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Button
                            variant="outline"
                            size="icon"
                            className="border-white/20 text-white hover:bg-white/10"
                        >
                            <Share2 className="w-4 h-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="border-white/20 text-white hover:bg-white/10"
                        >
                            <Heart className="w-4 h-4" />
                        </Button>
                        <div className="text-right">
                            <p className="text-[#C9A227] font-bold text-3xl">
                                {formatPrice(property.price)}
                                {property.propertyType === "RENT" && (
                                    <span className="text-lg text-gray-400 font-normal">/mo</span>
                                )}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Property Details */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Image Gallery */}
                        <ImageGallery images={property.images} propertyTitle={property.title} />

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <Card className="bg-[#1A1A1A] border-white/10">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                        <Bed className="w-5 h-5 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Bedrooms</p>
                                        <p className="text-white font-semibold">{property.beds}</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-[#1A1A1A] border-white/10">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                        <Bath className="w-5 h-5 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Bathrooms</p>
                                        <p className="text-white font-semibold">{property.baths}</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-[#1A1A1A] border-white/10">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                        <Maximize className="w-5 h-5 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Square Feet</p>
                                        <p className="text-white font-semibold">{property.sqft.toLocaleString()}</p>
                                    </div>
                                </CardContent>
                            </Card>
                            <Card className="bg-[#1A1A1A] border-white/10">
                                <CardContent className="p-4 flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                        <Calendar className="w-5 h-5 text-[#C9A227]" />
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-xs">Year Built</p>
                                        <p className="text-white font-semibold">{property.yearBuilt || "N/A"}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Description */}
                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6">
                                <h2 className="text-white font-semibold text-xl mb-4">Description</h2>
                                <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                                    {property.description}
                                </p>
                            </CardContent>
                        </Card>

                        {/* Property Details */}
                        <Card className="bg-[#1A1A1A] border-white/10">
                            <CardContent className="p-6">
                                <h2 className="text-white font-semibold text-xl mb-4">Property Details</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Property Type</span>
                                        <span className="text-white">{property.propertyType === "SALE" ? "For Sale" : "For Rent"}</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Status</span>
                                        <span className="text-white">{property.status}</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Bedrooms</span>
                                        <span className="text-white">{property.beds}</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Bathrooms</span>
                                        <span className="text-white">{property.baths}</span>
                                    </div>
                                    <div className="flex justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">Square Feet</span>
                                        <span className="text-white">{formatSqft(property.sqft)}</span>
                                    </div>
                                    {property.lotSize && (
                                        <div className="flex justify-between py-3 border-b border-white/10">
                                            <span className="text-gray-400">Lot Size</span>
                                            <span className="text-white">{property.lotSize} acres</span>
                                        </div>
                                    )}
                                    {property.yearBuilt && (
                                        <div className="flex justify-between py-3 border-b border-white/10">
                                            <span className="text-gray-400">Year Built</span>
                                            <span className="text-white">{property.yearBuilt}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between py-3 border-b border-white/10">
                                        <span className="text-gray-400">City</span>
                                        <span className="text-white">{property.city}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Amenities */}
                        {amenities.length > 0 && (
                            <Card className="bg-[#1A1A1A] border-white/10">
                                <CardContent className="p-6">
                                    <h2 className="text-white font-semibold text-xl mb-4">Amenities</h2>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {amenities.map((amenity) => (
                                            <div
                                                key={amenity.id}
                                                className="flex items-center gap-3 p-3 rounded-lg bg-white/5"
                                            >
                                                <div className="w-8 h-8 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                                    <Home className="w-4 h-4 text-[#C9A227]" />
                                                </div>
                                                <span className="text-white text-sm">{amenity.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Right Column - Contact Form & Agent */}
                    <div className="space-y-6">
                        {/* Agent Card */}
                        {property.agent && (
                            <Card className="bg-[#1A1A1A] border-white/10">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-4 mb-4">
                                        {property.agent.avatar ? (
                                            <Image
                                                src={property.agent.avatar}
                                                alt={`${property.agent.firstName} ${property.agent.lastName}`}
                                                width={64}
                                                height={64}
                                                className="rounded-full"
                                            />
                                        ) : (
                                            <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                                                <User className="w-8 h-8 text-[#C9A227]" />
                                            </div>
                                        )}
                                        <div>
                                            <h3 className="text-white font-semibold">
                                                {property.agent.firstName} {property.agent.lastName}
                                            </h3>
                                            <p className="text-gray-400 text-sm">Listing Agent</p>
                                        </div>
                                    </div>
                                    <Separator className="bg-white/10 my-4" />
                                    <div className="space-y-3">
                                        {property.agent.email && (
                                            <a
                                                href={`mailto:${property.agent.email}`}
                                                className="flex items-center gap-3 text-gray-300 hover:text-[#C9A227] transition-colors"
                                            >
                                                <Mail className="w-4 h-4" />
                                                <span className="text-sm">{property.agent.email}</span>
                                            </a>
                                        )}
                                        {property.agent.phone && (
                                            <a
                                                href={`tel:${property.agent.phone}`}
                                                className="flex items-center gap-3 text-gray-300 hover:text-[#C9A227] transition-colors"
                                            >
                                                <Phone className="w-4 h-4" />
                                                <span className="text-sm">{property.agent.phone}</span>
                                            </a>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {/* Contact Form */}
                        <ContactForm
                            propertyId={property.id}
                            propertyTitle={property.title}
                            agentName={
                                property.agent
                                    ? `${property.agent.firstName} ${property.agent.lastName}`
                                    : undefined
                            }
                        />
                    </div>
                </div>

                {/* Similar Properties */}
                {similarProperties.length > 0 && (
                    <section className="mt-16">
                        <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-8">
                            Similar Properties
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {similarProperties.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
