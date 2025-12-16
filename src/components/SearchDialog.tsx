"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, X, MapPin, Home, DollarSign } from "lucide-react";

interface SearchDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

const popularSearches = [
    "Beverly Hills",
    "Malibu",
    "Hollywood Hills",
    "Luxury Villa",
    "Penthouse",
    "Beachfront",
];

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
    const router = useRouter();
    const inputRef = useRef<HTMLInputElement>(null);
    const [query, setQuery] = useState("");

    // Focus input when dialog opens
    useEffect(() => {
        if (open && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [open]);

    const handleSearch = (searchQuery?: string) => {
        const q = searchQuery || query;
        if (q.trim()) {
            onOpenChange(false);
            router.push(`/properties?query=${encodeURIComponent(q.trim())}`);
            setQuery("");
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleSearch();
        }
        if (e.key === "Escape") {
            onOpenChange(false);
        }
    };

    const handleQuickSearch = (term: string) => {
        setQuery(term);
        handleSearch(term);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[600px] bg-[#1A1A1A] border-white/10 p-0 gap-0">
                <DialogHeader className="sr-only">
                    <DialogTitle>Search Properties</DialogTitle>
                </DialogHeader>

                {/* Search Input */}
                <div className="relative border-b border-white/10">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                        ref={inputRef}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Search by location, property type, or keyword..."
                        className="pl-12 pr-12 py-6 h-14 bg-transparent border-0 text-white text-lg placeholder:text-gray-500 focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                    {query && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white hover:bg-white/10"
                            onClick={() => setQuery("")}
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    )}
                </div>

                {/* Search Content */}
                <div className="p-6 space-y-6">
                    {/* Popular Searches */}
                    <div>
                        <h3 className="text-sm font-medium text-gray-400 mb-3">Popular Searches</h3>
                        <div className="flex flex-wrap gap-2">
                            {popularSearches.map((term) => (
                                <button
                                    key={term}
                                    onClick={() => handleQuickSearch(term)}
                                    className="px-3 py-1.5 rounded-full bg-white/5 text-white/80 text-sm hover:bg-[#C9A227]/20 hover:text-[#C9A227] transition-colors"
                                >
                                    {term}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-medium text-gray-400 mb-3">Quick Links</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <button
                                onClick={() => {
                                    onOpenChange(false);
                                    router.push("/properties?propertyType=SALE");
                                }}
                                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center group-hover:bg-[#C9A227]/20 transition-colors">
                                    <Home className="w-5 h-5 text-[#C9A227]" />
                                </div>
                                <div className="text-left">
                                    <p className="text-white text-sm font-medium">For Sale</p>
                                    <p className="text-gray-500 text-xs">Browse listings</p>
                                </div>
                            </button>

                            <button
                                onClick={() => {
                                    onOpenChange(false);
                                    router.push("/properties?propertyType=RENT");
                                }}
                                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center group-hover:bg-[#C9A227]/20 transition-colors">
                                    <DollarSign className="w-5 h-5 text-[#C9A227]" />
                                </div>
                                <div className="text-left">
                                    <p className="text-white text-sm font-medium">For Rent</p>
                                    <p className="text-gray-500 text-xs">Rental properties</p>
                                </div>
                            </button>

                            <button
                                onClick={() => {
                                    onOpenChange(false);
                                    router.push("/properties");
                                }}
                                className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center group-hover:bg-[#C9A227]/20 transition-colors">
                                    <MapPin className="w-5 h-5 text-[#C9A227]" />
                                </div>
                                <div className="text-left">
                                    <p className="text-white text-sm font-medium">All Areas</p>
                                    <p className="text-gray-500 text-xs">Explore all</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Button */}
                <div className="p-4 border-t border-white/10">
                    <Button
                        onClick={() => handleSearch()}
                        className="w-full btn-gold h-11"
                        disabled={!query.trim()}
                    >
                        <Search className="w-4 h-4 mr-2" />
                        Search Properties
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
