"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

interface PropertyFiltersProps {
    cities?: string[];
}

const propertyTypes = [
    { value: "all", label: "All Types" },
    { value: "SALE", label: "For Sale" },
    { value: "RENT", label: "For Rent" },
];

const priceRanges = [
    { value: "all", label: "Any Price" },
    { value: "0-300000", label: "Under $300K" },
    { value: "300000-500000", label: "$300K - $500K" },
    { value: "500000-750000", label: "$500K - $750K" },
    { value: "750000-1000000", label: "$750K - $1M" },
    { value: "1000000-2000000", label: "$1M - $2M" },
    { value: "2000000-5000000", label: "$2M - $5M" },
    { value: "5000000-999999999", label: "$5M+" },
];

const bedOptions = [
    { value: "all", label: "Any Beds" },
    { value: "1", label: "1+ Beds" },
    { value: "2", label: "2+ Beds" },
    { value: "3", label: "3+ Beds" },
    { value: "4", label: "4+ Beds" },
    { value: "5", label: "5+ Beds" },
];

const bathOptions = [
    { value: "all", label: "Any Baths" },
    { value: "1", label: "1+ Baths" },
    { value: "2", label: "2+ Baths" },
    { value: "3", label: "3+ Baths" },
    { value: "4", label: "4+ Baths" },
];

const sortOptions = [
    { value: "createdAt-desc", label: "Newest First" },
    { value: "createdAt-asc", label: "Oldest First" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "sqft-desc", label: "Largest First" },
    { value: "sqft-asc", label: "Smallest First" },
];

export function PropertyFilters({ cities = [] }: PropertyFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [filters, setFilters] = useState({
        query: searchParams.get("query") || "",
        type: searchParams.get("type") || "all",
        price: searchParams.get("price") || "all",
        beds: searchParams.get("beds") || "all",
        baths: searchParams.get("baths") || "all",
        city: searchParams.get("city") || "all",
        sort: `${searchParams.get("sortBy") || "createdAt"}-${searchParams.get("sortOrder") || "desc"}`,
    });

    const [isOpen, setIsOpen] = useState(false);

    const applyFilters = () => {
        const params = new URLSearchParams();

        if (filters.query) params.set("query", filters.query);
        if (filters.type !== "all") params.set("type", filters.type);
        if (filters.city !== "all") params.set("city", filters.city);
        if (filters.beds !== "all") params.set("beds", filters.beds);
        if (filters.baths !== "all") params.set("baths", filters.baths);

        if (filters.price !== "all") {
            const [min, max] = filters.price.split("-");
            if (min) params.set("minPrice", min);
            if (max) params.set("maxPrice", max);
        }

        const [sortBy, sortOrder] = filters.sort.split("-");
        params.set("sortBy", sortBy);
        params.set("sortOrder", sortOrder);

        router.push(`/properties?${params.toString()}`);
        setIsOpen(false);
    };

    const clearFilters = () => {
        setFilters({
            query: "",
            type: "all",
            price: "all",
            beds: "all",
            baths: "all",
            city: "all",
            sort: "createdAt-desc",
        });
        router.push("/properties");
        setIsOpen(false);
    };

    const hasActiveFilters =
        filters.query ||
        filters.type !== "all" ||
        filters.price !== "all" ||
        filters.beds !== "all" ||
        filters.baths !== "all" ||
        filters.city !== "all";

    const FilterContent = () => (
        <div className="space-y-6">
            {/* Search Query */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Search</label>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                        placeholder="Search properties..."
                        value={filters.query}
                        onChange={(e) => setFilters((prev) => ({ ...prev, query: e.target.value }))}
                        className="pl-10 bg-[#2A2A2A] border-white/10 text-white"
                    />
                </div>
            </div>

            {/* Property Type */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Property Type</label>
                <Select
                    value={filters.type}
                    onValueChange={(value) => setFilters((prev) => ({ ...prev, type: value }))}
                >
                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                        {propertyTypes.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="text-white">
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Price Range */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Price Range</label>
                <Select
                    value={filters.price}
                    onValueChange={(value) => setFilters((prev) => ({ ...prev, price: value }))}
                >
                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                        {priceRanges.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="text-white">
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Beds */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Bedrooms</label>
                <Select
                    value={filters.beds}
                    onValueChange={(value) => setFilters((prev) => ({ ...prev, beds: value }))}
                >
                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                        {bedOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="text-white">
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Baths */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Bathrooms</label>
                <Select
                    value={filters.baths}
                    onValueChange={(value) => setFilters((prev) => ({ ...prev, baths: value }))}
                >
                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                        {bathOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="text-white">
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* City */}
            {cities.length > 0 && (
                <div>
                    <label className="text-sm text-gray-400 mb-2 block">City</label>
                    <Select
                        value={filters.city}
                        onValueChange={(value) => setFilters((prev) => ({ ...prev, city: value }))}
                    >
                        <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-[#1A1A1A] border-white/10">
                            <SelectItem value="all" className="text-white">
                                All Cities
                            </SelectItem>
                            {cities.map((city) => (
                                <SelectItem key={city} value={city} className="text-white">
                                    {city}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            )}

            {/* Sort */}
            <div>
                <label className="text-sm text-gray-400 mb-2 block">Sort By</label>
                <Select
                    value={filters.sort}
                    onValueChange={(value) => setFilters((prev) => ({ ...prev, sort: value }))}
                >
                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                        {sortOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value} className="text-white">
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
                <Button onClick={applyFilters} className="flex-1 btn-gold">
                    Apply Filters
                </Button>
                {hasActiveFilters && (
                    <Button
                        onClick={clearFilters}
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/10"
                    >
                        <X className="w-4 h-4" />
                    </Button>
                )}
            </div>
        </div>
    );

    return (
        <>
            {/* Desktop Filters */}
            <div className="hidden lg:block w-80 flex-shrink-0">
                <div className="sticky top-24 bg-[#1A1A1A] rounded-xl border border-white/10 p-6">
                    <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                        <SlidersHorizontal className="w-5 h-5 text-[#C9A227]" />
                        Filters
                    </h3>
                    <FilterContent />
                </div>
            </div>

            {/* Mobile Filters */}
            <div className="lg:hidden">
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                    <SheetTrigger asChild>
                        <Button
                            variant="outline"
                            className="w-full border-white/20 text-white hover:bg-white/10"
                        >
                            <SlidersHorizontal className="w-4 h-4 mr-2" />
                            Filters
                            {hasActiveFilters && (
                                <span className="ml-2 w-2 h-2 rounded-full bg-[#C9A227]" />
                            )}
                        </Button>
                    </SheetTrigger>
                    <SheetContent
                        side="left"
                        className="w-[320px] bg-[#0D0D0D] border-r border-white/10"
                    >
                        <SheetHeader>
                            <SheetTitle className="text-white flex items-center gap-2">
                                <SlidersHorizontal className="w-5 h-5 text-[#C9A227]" />
                                Filters
                            </SheetTitle>
                        </SheetHeader>
                        <div className="mt-6">
                            <FilterContent />
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
}
