import { Suspense } from "react";
import { Metadata } from "next";
import { getProperties, getUniqueCities } from "@/actions/properties";
import { PropertyFilters } from "@/components/PropertyFilters";
import { PropertyGrid } from "@/components/PropertyGrid";
import { Pagination } from "@/components/Pagination";
import type { PropertySearchParams } from "@/types";

export const metadata: Metadata = {
    title: "Properties",
    description:
        "Browse our exclusive collection of luxury properties. Find your dream home with advanced search and filtering options.",
};

interface PropertiesPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

function parseSearchParams(params: { [key: string]: string | string[] | undefined }): PropertySearchParams {
    return {
        query: typeof params.query === "string" ? params.query : undefined,
        minPrice: params.minPrice ? Number(params.minPrice) : undefined,
        maxPrice: params.maxPrice ? Number(params.maxPrice) : undefined,
        beds: params.beds ? Number(params.beds) : undefined,
        baths: params.baths ? Number(params.baths) : undefined,
        city: typeof params.city === "string" ? params.city : undefined,
        propertyType: params.type === "SALE" || params.type === "RENT" ? params.type : undefined,
        page: params.page ? Number(params.page) : 1,
        limit: 12,
        sortBy:
            params.sortBy === "price" || params.sortBy === "sqft" || params.sortBy === "createdAt"
                ? params.sortBy
                : "createdAt",
        sortOrder: params.sortOrder === "asc" || params.sortOrder === "desc" ? params.sortOrder : "desc",
    };
}

async function PropertiesContent({ searchParams }: { searchParams: PropertySearchParams }) {
    const [propertiesData, cities] = await Promise.all([
        getProperties(searchParams),
        getUniqueCities(),
    ]);

    return (
        <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <Suspense fallback={<div className="w-80 h-96 bg-white/5 rounded-xl animate-pulse" />}>
                <PropertyFilters cities={cities} />
            </Suspense>

            {/* Main Content */}
            <div className="flex-1">
                <PropertyGrid properties={propertiesData.items} />

                {/* Pagination */}
                {propertiesData.totalPages > 1 && (
                    <div className="mt-12">
                        <Pagination
                            currentPage={propertiesData.page}
                            totalPages={propertiesData.totalPages}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}

export default async function PropertiesPage({ searchParams }: PropertiesPageProps) {
    const params = await searchParams;
    const parsedParams = parseSearchParams(params);

    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#0D0D0D]">
            <div className="container-custom">
                {/* Page Header */}
                <div className="mb-10">
                    <span className="text-[#C9A227] text-sm font-medium uppercase tracking-wider">
                        Browse Listings
                    </span>
                    <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mt-2">
                        Explore Our Properties
                    </h1>
                    <p className="text-gray-400 mt-3 max-w-2xl">
                        Discover our curated collection of luxury properties. Use the filters to find
                        your perfect home.
                    </p>
                </div>

                {/* Properties Content */}
                <Suspense
                    fallback={
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[...Array(6)].map((_, i) => (
                                <div
                                    key={i}
                                    className="aspect-[4/3] bg-white/5 rounded-xl animate-pulse"
                                />
                            ))}
                        </div>
                    }
                >
                    <PropertiesContent searchParams={parsedParams} />
                </Suspense>
            </div>
        </div>
    );
}
