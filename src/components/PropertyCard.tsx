"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Bed, Bath, Maximize, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatPrice, formatSqft } from "@/lib/utils";
import type { PropertyWithImages } from "@/types";

interface PropertyCardProps {
    property: PropertyWithImages;
    isSaved?: boolean;
    onSaveToggle?: (propertyId: string) => void;
}

export function PropertyCard({
    property,
    isSaved = false,
    onSaveToggle,
}: PropertyCardProps) {
    const primaryImage = property.images.find((img) => img.isPrimary) || property.images[0];
    const imageUrl = primaryImage?.url || "/placeholder-property.jpg";

    return (
        <Card className="group overflow-hidden bg-[#1A1A1A] border-white/10 card-hover">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <Link href={`/property/${property.slug}`} className="block w-full h-full">
                    <Image
                        src={imageUrl}
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </Link>

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Save Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                        "absolute top-3 right-3 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 z-10",
                        "hover:bg-black/60 transition-all duration-200",
                        isSaved && "bg-[#C9A227]/20 border-[#C9A227]/50"
                    )}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onSaveToggle?.(property.id);
                    }}
                >
                    <Heart
                        className={cn(
                            "w-4 h-4 transition-colors",
                            isSaved ? "fill-[#C9A227] text-[#C9A227]" : "text-white"
                        )}
                    />
                </Button>

                {/* Property Type Badge */}
                <Badge className="absolute top-3 left-3 bg-[#C9A227] text-black font-medium hover:bg-[#D4AF37] pointer-events-none">
                    {property.propertyType === "SALE" ? "For Sale" : "For Rent"}
                </Badge>

                {/* Featured Badge */}
                {property.featured && (
                    <Badge className="absolute top-12 left-3 bg-white/90 text-black font-medium pointer-events-none">
                        Featured
                    </Badge>
                )}
            </div>

            {/* Content */}
            <CardContent className="p-5">
                {/* Title */}
                <Link href={`/property/${property.slug}`}>
                    <h3 className="font-serif text-xl font-semibold text-white mb-2 line-clamp-1 group-hover:text-[#C9A227] transition-colors">
                        {property.title}
                    </h3>
                </Link>

                {/* Location */}
                <div className="flex items-center gap-1.5 text-gray-400 mb-4">
                    <MapPin className="w-4 h-4 text-[#C9A227]" />
                    <span className="text-sm line-clamp-1">
                        {property.city}, {property.state}
                    </span>
                </div>

                {/* Features */}
                <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1.5 text-gray-300">
                        <Bed className="w-4 h-4 text-[#C9A227]" />
                        <span className="text-sm">{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-300">
                        <Bath className="w-4 h-4 text-[#C9A227]" />
                        <span className="text-sm">{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-300">
                        <Maximize className="w-4 h-4 text-[#C9A227]" />
                        <span className="text-sm">{formatSqft(property.sqft)}</span>
                    </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-[#C9A227] font-semibold text-xl">
                        {formatPrice(property.price)}
                        {property.propertyType === "RENT" && (
                            <span className="text-sm text-gray-400 font-normal">/mo</span>
                        )}
                    </span>
                    <Link href={`/property/${property.slug}`}>
                        <Button
                            variant="outline"
                            size="sm"
                            className="border-[#C9A227]/50 text-[#C9A227] hover:bg-[#C9A227] hover:text-black"
                        >
                            View Details
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}
