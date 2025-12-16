"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PromoSection() {
    return (
        <section className="relative min-h-[85vh] supports-[min-height:85dvh]:min-h-[85dvh] flex items-center justify-center bg-[#0D0D0D]">
            <div className="absolute inset-0">
                {/* Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070')",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
            </div>

            <div className="container-custom relative z-10 px-4 py-16 md:px-16 md:py-24">
                <div className="max-w-xl">
                    <span className="text-[#C9A227] text-sm font-medium uppercase tracking-wider">
                        Ready to Start?
                    </span>
                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight">
                        Find Your Dream Home Today
                    </h2>
                    <p className="text-gray-300 mb-8 text-lg">
                        Let our expert agents guide you through the process of finding
                        your perfect luxury property. Schedule a consultation today.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <Link href="/properties">
                            <Button className="btn-gold h-12 px-8 text-base">
                                Browse Properties
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button
                                variant="outline"
                                className="border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base"
                            >
                                Contact Us
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
