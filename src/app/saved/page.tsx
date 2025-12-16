import { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getSavedProperties, getSavedPropertyIds } from "@/actions/user";
import { PropertyCard } from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Saved Properties",
    description: "View your saved and favorite properties",
};

export default async function SavedPropertiesPage() {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    const [savedProperties, savedIds] = await Promise.all([
        getSavedProperties(),
        getSavedPropertyIds(),
    ]);

    return (
        <div className="min-h-screen pt-24 pb-16 bg-[#0D0D0D]">
            <div className="container-custom">
                {/* Page Header */}
                <div className="mb-10">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-full bg-[#C9A227]/10 flex items-center justify-center">
                            <Heart className="w-5 h-5 text-[#C9A227]" />
                        </div>
                        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white">
                            Saved Properties
                        </h1>
                    </div>
                    <p className="text-gray-400 mt-3">
                        Your favorite properties in one place
                    </p>
                </div>

                {/* Properties Grid */}
                {savedProperties.length === 0 ? (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-6">
                            <Heart className="w-10 h-10 text-gray-500" />
                        </div>
                        <h2 className="text-xl font-semibold text-white mb-2">
                            No saved properties yet
                        </h2>
                        <p className="text-gray-400 mb-6 max-w-md mx-auto">
                            Start exploring our listings and save your favorite properties by
                            clicking the heart icon.
                        </p>
                        <Link href="/properties">
                            <Button className="btn-gold">Browse Properties</Button>
                        </Link>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-400 mb-6">
                            You have saved <span className="text-white font-semibold">{savedProperties.length}</span> properties
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {savedProperties.map((property) => (
                                <PropertyCard
                                    key={property.id}
                                    property={property}
                                    isSaved={savedIds.includes(property.id)}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
