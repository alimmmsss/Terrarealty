import Link from "next/link";
import { Suspense } from "react";
import { PromoSection } from "@/components/PromoSection";
import { SearchSection } from "@/components/SearchSection";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Users, Award, Clock } from "lucide-react";
import { MOCK_PROPERTIES } from "@/lib/mock-data";

const stats = [
  { icon: Building2, value: "500+", label: "Properties Listed" },
  { icon: Users, value: "1,200+", label: "Happy Clients" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Clock, value: "24/7", label: "Customer Support" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      {/* Hero Section (Now Promo Section) */}
      <PromoSection />

      {/* Featured Properties Section */}
      <section className="section-padding bg-[#0D0D0D]">
        <div className="container-custom">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="text-[#C9A227] text-sm font-medium uppercase tracking-wider">
                Featured Listings
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mt-2">
                Exclusive Property Listings
              </h2>
            </div>
            <Link href="/properties">
              <Button
                variant="outline"
                className="border-[#C9A227]/50 text-[#C9A227] hover:bg-[#C9A227] hover:text-black group"
              >
                View All Properties
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#1A1A1A]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#C9A227]/10 mb-4">
                  <stat.icon className="w-7 h-7 text-[#C9A227]" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Search Section (Previously Hero Filters) */}
      <Suspense fallback={<div className="py-24 bg-[#0D0D0D]" />}>
        <SearchSection />
      </Suspense>
    </>
  );
}
