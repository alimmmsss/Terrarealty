"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Loader2, Save, ArrowLeft, ImagePlus, X } from "lucide-react";
import { createProperty, updateProperty } from "@/actions/admin";
import { toast } from "sonner";
import Link from "next/link";
import type { Property, PropertyImage, Amenity } from "@/types";

const propertyFormSchema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    description: z.string().min(20, "Description must be at least 20 characters"),
    price: z.string().min(1, "Price is required"),
    sqft: z.coerce.number().min(1, "Square footage is required"),
    beds: z.coerce.number().min(0, "Bedrooms is required"),
    baths: z.coerce.number().min(0, "Bathrooms is required"),
    yearBuilt: z.coerce.number().optional(),
    lotSize: z.string().optional(),
    address: z.string().min(1, "Address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    zipCode: z.string().min(1, "ZIP code is required"),
    country: z.string().optional(),
    propertyType: z.enum(["SALE", "RENT"]),
    status: z.enum(["AVAILABLE", "PENDING", "SOLD", "RENTED"]),
    featured: z.boolean().optional(),
    isPublished: z.boolean().optional(),
});

type PropertyFormData = z.infer<typeof propertyFormSchema>;

interface PropertyFormProps {
    property?: Property & { images: PropertyImage[] };
    amenities?: Amenity[];
}

export function PropertyForm({ property, amenities = [] }: PropertyFormProps) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [imageUrls, setImageUrls] = useState<string[]>(
        property?.images.map((img) => img.url) || []
    );
    const [newImageUrl, setNewImageUrl] = useState("");

    const isEditing = !!property;

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<PropertyFormData>({
        resolver: zodResolver(propertyFormSchema),
        defaultValues: {
            title: property?.title || "",
            description: property?.description || "",
            price: property?.price || "",
            sqft: property?.sqft || 0,
            beds: property?.beds || 0,
            baths: property?.baths || 0,
            yearBuilt: property?.yearBuilt || undefined,
            lotSize: property?.lotSize || "",
            address: property?.address || "",
            city: property?.city || "",
            state: property?.state || "",
            zipCode: property?.zipCode || "",
            country: property?.country || "USA",
            propertyType: property?.propertyType || "SALE",
            status: property?.status || "AVAILABLE",
            featured: property?.featured || false,
            isPublished: property?.isPublished ?? true,
        },
    });

    const propertyType = watch("propertyType");
    const status = watch("status");

    const addImageUrl = () => {
        if (newImageUrl && !imageUrls.includes(newImageUrl)) {
            setImageUrls([...imageUrls, newImageUrl]);
            setNewImageUrl("");
        }
    };

    const removeImageUrl = (url: string) => {
        setImageUrls(imageUrls.filter((u) => u !== url));
    };

    const onSubmit = async (data: PropertyFormData) => {
        setIsSubmitting(true);
        try {
            const result = isEditing
                ? await updateProperty(property.id, {
                    ...data,
                    amenityIds: selectedAmenities,
                })
                : await createProperty({
                    ...data,
                    amenityIds: selectedAmenities,
                });

            if (result.success) {
                toast.success(
                    isEditing ? "Property updated successfully" : "Property created successfully"
                );
                router.push("/admin/properties");
            } else {
                toast.error(result.error || "Something went wrong");
            }
        } catch (error) {
            toast.error("Failed to save property");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Link
                    href="/admin/properties"
                    className="flex items-center gap-2 text-gray-400 hover:text-white"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Properties
                </Link>
                <Button type="submit" disabled={isSubmitting} className="btn-gold">
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save className="w-4 h-4 mr-2" />
                            {isEditing ? "Update Property" : "Create Property"}
                        </>
                    )}
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info */}
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Basic Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-400 block mb-1">Title *</label>
                                <Input
                                    {...register("title")}
                                    placeholder="e.g., Luxury Villa with Ocean View"
                                    className="bg-[#2A2A2A] border-white/10 text-white"
                                />
                                {errors.title && (
                                    <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>
                                )}
                            </div>

                            <div>
                                <label className="text-sm text-gray-400 block mb-1">
                                    Description *
                                </label>
                                <textarea
                                    {...register("description")}
                                    rows={5}
                                    placeholder="Describe the property..."
                                    className="w-full px-3 py-2 bg-[#2A2A2A] border border-white/10 rounded-md text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C9A227] resize-none"
                                />
                                {errors.description && (
                                    <p className="text-red-400 text-xs mt-1">
                                        {errors.description.message}
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Property Details */}
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Property Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Price *
                                    </label>
                                    <Input
                                        {...register("price")}
                                        placeholder="500000"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                    {errors.price && (
                                        <p className="text-red-400 text-xs mt-1">{errors.price.message}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Sq Ft *
                                    </label>
                                    <Input
                                        type="number"
                                        {...register("sqft")}
                                        placeholder="2500"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Beds *
                                    </label>
                                    <Input
                                        type="number"
                                        {...register("beds")}
                                        placeholder="4"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Baths *
                                    </label>
                                    <Input
                                        type="number"
                                        {...register("baths")}
                                        placeholder="3"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Year Built
                                    </label>
                                    <Input
                                        type="number"
                                        {...register("yearBuilt")}
                                        placeholder="2020"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Lot Size (acres)
                                    </label>
                                    <Input
                                        {...register("lotSize")}
                                        placeholder="0.5"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Location */}
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Location</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-400 block mb-1">
                                    Address *
                                </label>
                                <Input
                                    {...register("address")}
                                    placeholder="123 Main Street"
                                    className="bg-[#2A2A2A] border-white/10 text-white"
                                />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        City *
                                    </label>
                                    <Input
                                        {...register("city")}
                                        placeholder="Beverly Hills"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        State *
                                    </label>
                                    <Input
                                        {...register("state")}
                                        placeholder="California"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        ZIP Code *
                                    </label>
                                    <Input
                                        {...register("zipCode")}
                                        placeholder="90210"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400 block mb-1">
                                        Country
                                    </label>
                                    <Input
                                        {...register("country")}
                                        placeholder="USA"
                                        className="bg-[#2A2A2A] border-white/10 text-white"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Images */}
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Images</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    value={newImageUrl}
                                    onChange={(e) => setNewImageUrl(e.target.value)}
                                    placeholder="Paste image URL..."
                                    className="bg-[#2A2A2A] border-white/10 text-white"
                                />
                                <Button
                                    type="button"
                                    onClick={addImageUrl}
                                    variant="outline"
                                    className="border-[#C9A227]/50 text-[#C9A227]"
                                >
                                    <ImagePlus className="w-4 h-4" />
                                </Button>
                            </div>

                            {imageUrls.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {imageUrls.map((url, index) => (
                                        <div
                                            key={index}
                                            className="relative group bg-white/5 rounded-lg p-2 pr-8"
                                        >
                                            <span className="text-gray-400 text-sm truncate max-w-[200px] block">
                                                {url.slice(0, 30)}...
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => removeImageUrl(url)}
                                                className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-red-400 hover:text-red-300"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status & Type */}
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Status & Type</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm text-gray-400 block mb-1">
                                    Property Type
                                </label>
                                <Select
                                    value={propertyType}
                                    onValueChange={(value) =>
                                        setValue("propertyType", value as "SALE" | "RENT")
                                    }
                                >
                                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                                        <SelectItem value="SALE" className="text-white">
                                            For Sale
                                        </SelectItem>
                                        <SelectItem value="RENT" className="text-white">
                                            For Rent
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="text-sm text-gray-400 block mb-1">
                                    Status
                                </label>
                                <Select
                                    value={status}
                                    onValueChange={(value) =>
                                        setValue("status", value as "AVAILABLE" | "PENDING" | "SOLD" | "RENTED")
                                    }
                                >
                                    <SelectTrigger className="bg-[#2A2A2A] border-white/10 text-white">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent className="bg-[#1A1A1A] border-white/10">
                                        <SelectItem value="AVAILABLE" className="text-white">
                                            Available
                                        </SelectItem>
                                        <SelectItem value="PENDING" className="text-white">
                                            Pending
                                        </SelectItem>
                                        <SelectItem value="SOLD" className="text-white">
                                            Sold
                                        </SelectItem>
                                        <SelectItem value="RENTED" className="text-white">
                                            Rented
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Options */}
                    <Card className="bg-[#1A1A1A] border-white/10">
                        <CardHeader>
                            <CardTitle className="text-white">Options</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...register("featured")}
                                    className="w-4 h-4 rounded border-white/20 bg-[#2A2A2A] text-[#C9A227] focus:ring-[#C9A227]"
                                />
                                <span className="text-white">Featured Property</span>
                            </label>

                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...register("isPublished")}
                                    defaultChecked
                                    className="w-4 h-4 rounded border-white/20 bg-[#2A2A2A] text-[#C9A227] focus:ring-[#C9A227]"
                                />
                                <span className="text-white">Published</span>
                            </label>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    );
}
