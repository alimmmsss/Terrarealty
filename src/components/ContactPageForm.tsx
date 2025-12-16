"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { contactFormSchema, type ContactFormSchemaType } from "@/lib/validations";
import { sendContactMessage } from "@/actions/messages";
import { toast } from "sonner";

export function ContactPageForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormSchemaType>({
        resolver: zodResolver(contactFormSchema),
    });

    const onSubmit = async (data: ContactFormSchemaType) => {
        setIsSubmitting(true);
        try {
            const result = await sendContactMessage({
                name: data.name,
                email: data.email,
                phone: data.phone || undefined,
                subject: data.subject || undefined,
                message: data.message,
                propertyId: data.propertyId || undefined,
            });

            if (result.success) {
                setIsSuccess(true);
                toast.success("Message sent successfully!");
                reset();

                // Reset success state after 5 seconds
                setTimeout(() => setIsSuccess(false), 5000);
            } else {
                toast.error(result.error || "Failed to send message");
            }
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="py-12 text-center">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
                <h3 className="text-white text-2xl font-semibold mb-3">
                    Thank You!
                </h3>
                <p className="text-gray-400 max-w-md mx-auto">
                    Your message has been sent successfully. Our team will get back to you
                    within 24 hours.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                    <label className="text-sm text-gray-400 block mb-2">
                        Full Name *
                    </label>
                    <Input
                        {...register("name")}
                        placeholder="John Doe"
                        className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                    />
                    {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                    )}
                </div>

                {/* Email */}
                <div>
                    <label className="text-sm text-gray-400 block mb-2">
                        Email Address *
                    </label>
                    <Input
                        type="email"
                        {...register("email")}
                        placeholder="john@example.com"
                        className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                    />
                    {errors.email && (
                        <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                    <label className="text-sm text-gray-400 block mb-2">
                        Phone Number
                    </label>
                    <Input
                        type="tel"
                        {...register("phone")}
                        placeholder="+1 (555) 000-0000"
                        className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                    />
                    {errors.phone && (
                        <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                    )}
                </div>

                {/* Subject */}
                <div>
                    <label className="text-sm text-gray-400 block mb-2">
                        Subject
                    </label>
                    <Input
                        {...register("subject")}
                        placeholder="How can we help?"
                        className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                    />
                </div>
            </div>

            {/* Message */}
            <div>
                <label className="text-sm text-gray-400 block mb-2">
                    Message *
                </label>
                <textarea
                    {...register("message")}
                    rows={6}
                    placeholder="Tell us about your requirements, questions, or how we can assist you..."
                    className="w-full px-4 py-3 bg-[#2A2A2A] border border-white/10 rounded-md text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent resize-none"
                />
                {errors.message && (
                    <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                )}
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-between">
                <p className="text-gray-500 text-sm">
                    * Required fields
                </p>
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-gold px-8"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                        </>
                    )}
                </Button>
            </div>
        </form>
    );
}
