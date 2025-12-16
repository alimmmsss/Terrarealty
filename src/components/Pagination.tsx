"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    baseUrl?: string;
}

export function Pagination({ currentPage, totalPages, baseUrl = "/properties" }: PaginationProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    if (totalPages <= 1) return null;

    const goToPage = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());
        router.push(`${baseUrl}?${params.toString()}`);
    };

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages: (number | "ellipsis")[] = [];
        const showEllipsisStart = currentPage > 3;
        const showEllipsisEnd = currentPage < totalPages - 2;

        if (totalPages <= 7) {
            // Show all pages if 7 or less
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            if (showEllipsisStart) {
                pages.push("ellipsis");
            }

            // Show pages around current page
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                if (!pages.includes(i)) {
                    pages.push(i);
                }
            }

            if (showEllipsisEnd) {
                pages.push("ellipsis");
            }

            // Always show last page
            if (!pages.includes(totalPages)) {
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <div className="flex items-center justify-center gap-2">
            {/* Previous Button */}
            <Button
                variant="outline"
                size="icon"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="border-white/20 text-white hover:bg-white/10 disabled:opacity-50"
            >
                <ChevronLeft className="w-4 h-4" />
            </Button>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
                {pageNumbers.map((page, index) =>
                    page === "ellipsis" ? (
                        <div
                            key={`ellipsis-${index}`}
                            className="w-10 h-10 flex items-center justify-center text-gray-500"
                        >
                            <MoreHorizontal className="w-4 h-4" />
                        </div>
                    ) : (
                        <Button
                            key={page}
                            variant="outline"
                            onClick={() => goToPage(page)}
                            className={cn(
                                "w-10 h-10 border-white/20 text-white hover:bg-white/10",
                                currentPage === page &&
                                "bg-[#C9A227] text-black border-[#C9A227] hover:bg-[#D4AF37] hover:text-black"
                            )}
                        >
                            {page}
                        </Button>
                    )
                )}
            </div>

            {/* Next Button */}
            <Button
                variant="outline"
                size="icon"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="border-white/20 text-white hover:bg-white/10 disabled:opacity-50"
            >
                <ChevronRight className="w-4 h-4" />
            </Button>
        </div>
    );
}
