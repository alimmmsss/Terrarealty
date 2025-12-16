"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PropertyImage } from "@/types";

interface ImageGalleryProps {
    images: PropertyImage[];
    propertyTitle: string;
}

export function ImageGallery({ images, propertyTitle }: ImageGalleryProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    if (images.length === 0) {
        return (
            <div className="aspect-[16/9] bg-[#1A1A1A] rounded-xl flex items-center justify-center">
                <span className="text-gray-500">No images available</span>
            </div>
        );
    }

    const currentImage = images[currentIndex];

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <>
            {/* Main Gallery */}
            <div className="space-y-4">
                {/* Main Image */}
                <div className="relative aspect-[16/9] md:aspect-[2/1] rounded-xl overflow-hidden group">
                    <Image
                        src={currentImage.url}
                        alt={currentImage.alt || propertyTitle}
                        fill
                        priority
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 80vw"
                    />

                    {/* Navigation Arrows */}
                    {images.length > 1 && (
                        <>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={goToPrevious}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={goToNext}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </Button>
                        </>
                    )}

                    {/* Expand Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsLightboxOpen(true)}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <Expand className="w-5 h-5" />
                    </Button>

                    {/* Image Counter */}
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/50 text-white text-sm">
                        {currentIndex + 1} / {images.length}
                    </div>
                </div>

                {/* Thumbnails */}
                {images.length > 1 && (
                    <div className="flex gap-3 overflow-x-auto pb-2">
                        {images.map((image, index) => (
                            <button
                                key={image.id}
                                onClick={() => setCurrentIndex(index)}
                                className={cn(
                                    "relative flex-shrink-0 w-24 h-16 md:w-32 md:h-20 rounded-lg overflow-hidden transition-all",
                                    index === currentIndex
                                        ? "ring-2 ring-[#C9A227] ring-offset-2 ring-offset-[#0D0D0D]"
                                        : "opacity-60 hover:opacity-100"
                                )}
                            >
                                <Image
                                    src={image.url}
                                    alt={image.alt || `${propertyTitle} - Image ${index + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="128px"
                                />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Lightbox */}
            {isLightboxOpen && (
                <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
                    {/* Close Button */}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-4 right-4 w-12 h-12 rounded-full text-white hover:bg-white/10 z-10"
                    >
                        <X className="w-6 h-6" />
                    </Button>

                    {/* Navigation */}
                    {images.length > 1 && (
                        <>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={goToPrevious}
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full text-white hover:bg-white/10"
                            >
                                <ChevronLeft className="w-8 h-8" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={goToNext}
                                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full text-white hover:bg-white/10"
                            >
                                <ChevronRight className="w-8 h-8" />
                            </Button>
                        </>
                    )}

                    {/* Lightbox Image */}
                    <div className="relative w-full h-full max-w-6xl max-h-[85vh] mx-4">
                        <Image
                            src={currentImage.url}
                            alt={currentImage.alt || propertyTitle}
                            fill
                            className="object-contain"
                            sizes="100vw"
                        />
                    </div>

                    {/* Bottom Thumbnails */}
                    {images.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={cn(
                                        "w-2 h-2 rounded-full transition-all",
                                        index === currentIndex
                                            ? "bg-[#C9A227] w-6"
                                            : "bg-white/50 hover:bg-white"
                                    )}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </>
    );
}
