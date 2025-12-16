import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAdminProperties } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatPrice } from "@/lib/utils";
import {
    Plus,
    Pencil,
    Trash2,
    Eye,
    MoreHorizontal,
    Search,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { DeletePropertyButton } from "@/components/admin/DeletePropertyButton";

export const metadata: Metadata = {
    title: "Manage Properties",
    description: "Manage your property listings",
};

export default async function AdminPropertiesPage() {
    const properties = await getAdminProperties();

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                        Properties
                    </h1>
                    <p className="text-gray-400 mt-1">
                        Manage your property listings
                    </p>
                </div>
                <Link href="/admin/properties/new">
                    <Button className="btn-gold">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Property
                    </Button>
                </Link>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                    placeholder="Search properties..."
                    className="pl-10 bg-[#1A1A1A] border-white/10 text-white"
                />
            </div>

            {/* Properties List */}
            {properties.length === 0 ? (
                <Card className="bg-[#1A1A1A] border-white/10">
                    <CardContent className="py-12 text-center">
                        <p className="text-gray-400 mb-4">No properties yet</p>
                        <Link href="/admin/properties/new">
                            <Button className="btn-gold">
                                <Plus className="w-4 h-4 mr-2" />
                                Add Your First Property
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {properties.map((property) => {
                        const primaryImage = property.images.find((img) => img.isPrimary) || property.images[0];

                        return (
                            <Card
                                key={property.id}
                                className="bg-[#1A1A1A] border-white/10 overflow-hidden"
                            >
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row">
                                        {/* Image */}
                                        <div className="relative w-full md:w-48 h-48 md:h-auto md:min-h-[12rem] flex-shrink-0">
                                            {primaryImage ? (
                                                <Image
                                                    src={primaryImage.url}
                                                    alt={property.title}
                                                    fill
                                                    className="object-cover"
                                                    sizes="200px"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-white/5 flex items-center justify-center">
                                                    <span className="text-gray-500">No image</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 p-4 md:p-6">
                                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <h3 className="text-white font-semibold text-lg">
                                                            {property.title}
                                                        </h3>
                                                        {property.featured && (
                                                            <Badge className="bg-[#C9A227] text-black">
                                                                Featured
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-gray-400 text-sm mb-2">
                                                        {property.address}, {property.city}, {property.state}
                                                    </p>
                                                    <div className="flex items-center gap-4 text-sm text-gray-300">
                                                        <span>{property.beds} beds</span>
                                                        <span>{property.baths} baths</span>
                                                        <span>{property.sqft.toLocaleString()} sqft</span>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col items-end gap-2">
                                                    <p className="text-[#C9A227] font-bold text-xl">
                                                        {formatPrice(property.price)}
                                                        {property.propertyType === "RENT" && (
                                                            <span className="text-sm font-normal">/mo</span>
                                                        )}
                                                    </p>
                                                    <div className="flex items-center gap-2">
                                                        <Badge
                                                            variant="outline"
                                                            className={
                                                                property.status === "AVAILABLE"
                                                                    ? "border-green-500/50 text-green-400"
                                                                    : property.status === "PENDING"
                                                                        ? "border-yellow-500/50 text-yellow-400"
                                                                        : "border-gray-500/50 text-gray-400"
                                                            }
                                                        >
                                                            {property.status}
                                                        </Badge>
                                                        <Badge
                                                            variant="outline"
                                                            className="border-white/20 text-white"
                                                        >
                                                            {property.propertyType}
                                                        </Badge>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                                                <Link href={`/property/${property.slug}`} target="_blank">
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="border-white/20 text-white hover:bg-white/10"
                                                    >
                                                        <Eye className="w-4 h-4 mr-1" />
                                                        View
                                                    </Button>
                                                </Link>
                                                <Link href={`/admin/properties/${property.id}/edit`}>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="border-white/20 text-white hover:bg-white/10"
                                                    >
                                                        <Pencil className="w-4 h-4 mr-1" />
                                                        Edit
                                                    </Button>
                                                </Link>
                                                <DeletePropertyButton
                                                    propertyId={property.id}
                                                    propertyTitle={property.title}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
