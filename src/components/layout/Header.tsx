"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SearchDialog } from "@/components/SearchDialog";
import {
    Crown,
    Menu,
    Search,
    Heart,
    User,
    LayoutDashboard,
} from "lucide-react";
import { cn, isAdminEmail } from "@/lib/utils";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/properties", label: "Properties" },
    { href: "/contact", label: "Contact" },
];

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const pathname = usePathname();
    const { user } = useUser();

    // Check if current user is admin
    const userEmail = user?.primaryEmailAddress?.emailAddress;
    const isAdmin = isAdminEmail(userEmail);

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
                <div className="container-custom">
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full border border-[#C9A227]">
                                <Crown className="w-4 h-4 text-[#C9A227]" />
                            </div>
                            <span className="font-serif text-xl font-semibold text-white">
                                Terra Realty
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        "text-sm font-medium transition-colors hover:text-[#C9A227]",
                                        pathname === link.href
                                            ? "text-[#C9A227]"
                                            : "text-white/80"
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Admin Dashboard Link - Only shows for admin */}
                            {isAdmin && (
                                <Link
                                    href="/admin"
                                    className={cn(
                                        "text-sm font-medium transition-colors hover:text-[#C9A227] flex items-center gap-1.5",
                                        pathname.startsWith("/admin")
                                            ? "text-[#C9A227]"
                                            : "text-white/80"
                                    )}
                                >
                                    <LayoutDashboard className="w-4 h-4" />
                                    Admin
                                </Link>
                            )}
                        </nav>

                        {/* Right Side Actions */}
                        <div className="flex items-center gap-4">
                            {/* Search Icon */}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="hidden sm:flex text-white/80 hover:text-[#C9A227] hover:bg-white/5"
                                onClick={() => setIsSearchOpen(true)}
                            >
                                <Search className="h-5 w-5" />
                            </Button>

                            {/* Saved Properties */}
                            <SignedIn>
                                <Link href="/saved">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="hidden sm:flex text-white/80 hover:text-[#C9A227] hover:bg-white/5"
                                    >
                                        <Heart className="h-5 w-5" />
                                    </Button>
                                </Link>
                            </SignedIn>

                            {/* Auth Buttons */}
                            <SignedOut>
                                <Link href="/sign-in">
                                    <Button
                                        variant="ghost"
                                        className="hidden sm:flex text-white/80 hover:text-[#C9A227] hover:bg-white/5"
                                    >
                                        Log In
                                    </Button>
                                </Link>
                                <Link href="/sign-up">
                                    <Button className="hidden sm:flex btn-gold">
                                        Get Started
                                    </Button>
                                </Link>
                            </SignedOut>

                            <SignedIn>
                                <UserButton
                                    afterSignOutUrl="/"
                                    appearance={{
                                        elements: {
                                            avatarBox: "w-9 h-9",
                                        },
                                    }}
                                />
                            </SignedIn>

                            {/* Mobile Menu */}
                            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                                <SheetTrigger asChild className="md:hidden">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-white hover:bg-white/5"
                                    >
                                        <Menu className="h-6 w-6" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent
                                    side="right"
                                    className="w-[300px] bg-[#0D0D0D] border-l border-white/10"
                                >
                                    <div className="flex flex-col gap-6 mt-8">
                                        {/* Mobile Logo */}
                                        <Link
                                            href="/"
                                            className="flex items-center gap-2"
                                            onClick={() => setIsOpen(false)}
                                        >
                                            <div className="flex items-center justify-center w-8 h-8 rounded-full border border-[#C9A227]">
                                                <Crown className="w-4 h-4 text-[#C9A227]" />
                                            </div>
                                            <span className="font-serif text-xl font-semibold text-white">
                                                Terra Realty
                                            </span>
                                        </Link>

                                        {/* Mobile Nav Links */}
                                        <nav className="flex flex-col gap-4">
                                            {navLinks.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={link.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className={cn(
                                                        "text-lg font-medium transition-colors hover:text-[#C9A227] py-2",
                                                        pathname === link.href
                                                            ? "text-[#C9A227]"
                                                            : "text-white/80"
                                                    )}
                                                >
                                                    {link.label}
                                                </Link>
                                            ))}
                                        </nav>

                                        {/* Mobile Auth */}
                                        <div className="flex flex-col gap-3 pt-4 border-t border-white/10">
                                            <SignedOut>
                                                <Link href="/sign-in" onClick={() => setIsOpen(false)}>
                                                    <Button
                                                        variant="outline"
                                                        className="w-full border-white/20 text-white hover:bg-white/5"
                                                    >
                                                        <User className="w-4 h-4 mr-2" />
                                                        Log In
                                                    </Button>
                                                </Link>
                                                <Link href="/sign-up" onClick={() => setIsOpen(false)}>
                                                    <Button className="w-full btn-gold">
                                                        Get Started
                                                    </Button>
                                                </Link>
                                            </SignedOut>
                                            <SignedIn>
                                                <Link href="/saved" onClick={() => setIsOpen(false)}>
                                                    <Button
                                                        variant="outline"
                                                        className="w-full border-white/20 text-white hover:bg-white/5"
                                                    >
                                                        <Heart className="w-4 h-4 mr-2" />
                                                        Saved Properties
                                                    </Button>
                                                </Link>

                                                {/* Admin Dashboard Link - Mobile */}
                                                {isAdmin && (
                                                    <Link href="/admin" onClick={() => setIsOpen(false)}>
                                                        <Button
                                                            variant="outline"
                                                            className="w-full border-[#C9A227]/50 text-[#C9A227] hover:bg-[#C9A227]/10"
                                                        >
                                                            <LayoutDashboard className="w-4 h-4 mr-2" />
                                                            Admin Dashboard
                                                        </Button>
                                                    </Link>
                                                )}

                                                <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                                                    <Button
                                                        variant="outline"
                                                        className="w-full border-white/20 text-white hover:bg-white/5"
                                                    >
                                                        Dashboard
                                                    </Button>
                                                </Link>
                                            </SignedIn>
                                        </div>
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>
            </header>

            {/* Search Dialog */}
            <SearchDialog open={isSearchOpen} onOpenChange={setIsSearchOpen} />
        </>
    );
}

