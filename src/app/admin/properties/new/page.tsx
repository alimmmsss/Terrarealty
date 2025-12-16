import { Metadata } from "next";
import { PropertyForm } from "@/components/admin/PropertyForm";
import { getAmenities } from "@/actions/properties";

export const metadata: Metadata = {
    title: "Add New Property",
    description: "Add a new property listing",
};

export default async function NewPropertyPage() {
    const amenities = await getAmenities();

    return (
        <div className="max-w-5xl">
            <div className="mb-6">
                <h1 className="text-2xl md:text-3xl font-bold text-white">
                    Add New Property
                </h1>
                <p className="text-gray-400 mt-1">
                    Fill in the details to create a new property listing
                </p>
            </div>

            <PropertyForm amenities={amenities} />
        </div>
    );
}
