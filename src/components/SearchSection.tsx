"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

const propertyTypes = [
    { value: "all", label: "All Types" },
    { value: "SALE", label: "For Sale" },
    { value: "RENT", label: "For Rent" },
];

const categories = [
    { value: "all", label: "All Categories" },
    { value: "luxury-villa", label: "Luxury Villa" },
    { value: "penthouse", label: "Penthouse" },
    { value: "mansion", label: "Mansion" },
    { value: "apartment", label: "Apartment" },
    { value: "townhouse", label: "Townhouse" },
];

const priceRanges = [
    { value: "all", label: "All Prices" },
    { value: "0-500000", label: "Under $500K" },
    { value: "500000-1000000", label: "$500K - $1M" },
    { value: "1000000-2000000", label: "$1M - $2M" },
    { value: "2000000-5000000", label: "$2M - $5M" },
    { value: "5000000-999999999", label: "$5M+" },
];

const locations = [
    { value: "all", label: "All Locations" },
    { value: "beverly-hills", label: "Beverly Hills" },
    { value: "malibu", label: "Malibu" },
    { value: "hollywood-hills", label: "Hollywood Hills" },
    { value: "bel-air", label: "Bel Air" },
    { value: "santa-monica", label: "Santa Monica" },
];

export function SearchSection() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [filters, setFilters] = useState({
        type: searchParams.get("type") || "all",
        category: searchParams.get("category") || "all",
        price: searchParams.get("price") || "all",
        location: searchParams.get("location") || "all",
    });

    const handleSearch = () => {
        const params = new URLSearchParams();

        if (filters.type !== "all") params.set("type", filters.type);
        if (filters.category !== "all") params.set("category", filters.category);
        if (filters.location !== "all") params.set("city", filters.location);

        if (filters.price !== "all") {
            const [min, max] = filters.price.split("-");
            if (min) params.set("minPrice", min);
            if (max) params.set("maxPrice", max);
        }

        router.push(`/properties?${params.toString()}`);
    };

    return (
        <section className="relative py-24 bg-[#0D0D0D]">
            {/* Background Image - Optional for Search Section at bottom, keeping consistent style but maybe simpler */}
            <div className="absolute inset-0 z-0 opacity-40">
                <Image
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop"
                    alt="Luxury villa at night"
                    fill
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-black/60" />
            </div>

            {/* Content */}
            <div className="container-custom relative z-10">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-serif font-bold text-white mb-4">Find Your Perfect Property</h2>
                    <p className="text-gray-400">Use our detailed search filters to discover your dream home</p>
                </div>

                {/* Search Filters Card */}
                <div className="glass rounded-xl p-6 md:p-8 border border-white/10 max-w-6xl mx-auto">

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {/* Property Type */}
                        <div>
                            <label className="text-gray-400 text-sm mb-2 block">Type</label>
                            <Select
                                value={filters.type}
                                onValueChange={(value) =>
                                    setFilters((prev) => ({ ...prev, type: value }))
                                }
                            >
                                <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white h-11">
                                    <SelectValue placeholder="Select type" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1A1A1A] border-white/10">
                                    {propertyTypes.map((type) => (
                                        <SelectItem
                                            key={type.value}
                                            value={type.value}
                                            className="text-white hover:bg-white/10 focus:bg-white/10"
                                        >
                                            {type.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Category */}
                        <div>
                            <label className="text-gray-400 text-sm mb-2 block">Category</label>
                            <Select
                                value={filters.category}
                                onValueChange={(value) =>
                                    setFilters((prev) => ({ ...prev, category: value }))
                                }
                            >
                                <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white h-11">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1A1A1A] border-white/10">
                                    {categories.map((cat) => (
                                        <SelectItem
                                            key={cat.value}
                                            value={cat.value}
                                            className="text-white hover:bg-white/10 focus:bg-white/10"
                                        >
                                            {cat.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Price Range */}
                        <div>
                            <label className="text-gray-400 text-sm mb-2 block">Price</label>
                            <Select
                                value={filters.price}
                                onValueChange={(value) =>
                                    setFilters((prev) => ({ ...prev, price: value }))
                                }
                            >
                                <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white h-11">
                                    <SelectValue placeholder="Select price" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1A1A1A] border-white/10">
                                    {priceRanges.map((range) => (
                                        <SelectItem
                                            key={range.value}
                                            value={range.value}
                                            className="text-white hover:bg-white/10 focus:bg-white/10"
                                        >
                                            {range.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Location */}
                        <div>
                            <label className="text-gray-400 text-sm mb-2 block">Location</label>
                            <Select
                                value={filters.location}
                                onValueChange={(value) =>
                                    setFilters((prev) => ({ ...prev, location: value }))
                                }
                            >
                                <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white h-11">
                                    <SelectValue placeholder="Select location" />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1A1A1A] border-white/10">
                                    {locations.map((loc) => (
                                        <SelectItem
                                            key={loc.value}
                                            value={loc.value}
                                            className="text-white hover:bg-white/10 focus:bg-white/10"
                                        >
                                            {loc.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Search Button */}
                        <div className="flex items-end sm:col-span-2 lg:col-span-1">
                            <Button
                                onClick={handleSearch}
                                className="w-full h-11 btn-gold"
                            >
                                <Search className="w-4 h-4 mr-2" />
                                Search
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
