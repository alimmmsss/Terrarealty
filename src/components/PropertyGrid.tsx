"use client";

import { useState } from "react";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { LayoutGrid, List } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyWithImages } from "@/types";

interface PropertyGridProps {
    properties: PropertyWithImages[];
    savedPropertyIds?: string[];
    onSaveToggle?: (propertyId: string) => void;
}

export function PropertyGrid({
    properties,
    savedPropertyIds = [],
    onSaveToggle,
}: PropertyGridProps) {
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

    if (properties.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                    <LayoutGrid className="w-10 h-10 text-gray-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                    No properties found
                </h3>
                <p className="text-gray-400 max-w-md">
                    We couldn&apos;t find any properties matching your criteria. Try adjusting
                    your filters or search terms.
                </p>
            </div>
        );
    }

    return (
        <div>
            {/* View Toggle */}
            <div className="flex items-center justify-between mb-6">
                <p className="text-gray-400">
                    Showing <span className="text-white font-medium">{properties.length}</span> properties
                </p>
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setViewMode("grid")}
                        className={cn(
                            "text-gray-400 hover:text-white hover:bg-white/10",
                            viewMode === "grid" && "text-[#C9A227] bg-white/5"
                        )}
                    >
                        <LayoutGrid className="w-5 h-5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setViewMode("list")}
                        className={cn(
                            "text-gray-400 hover:text-white hover:bg-white/10",
                            viewMode === "list" && "text-[#C9A227] bg-white/5"
                        )}
                    >
                        <List className="w-5 h-5" />
                    </Button>
                </div>
            </div>

            {/* Property Grid/List */}
            <div
                className={cn(
                    "grid gap-6",
                    viewMode === "grid"
                        ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                        : "grid-cols-1"
                )}
            >
                {properties.map((property) => (
                    <PropertyCard
                        key={property.id}
                        property={property}
                        isSaved={savedPropertyIds.includes(property.id)}
                        onSaveToggle={onSaveToggle}
                    />
                ))}
            </div>
        </div>
    );
}
