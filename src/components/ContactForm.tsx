"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { contactFormSchema, type ContactFormSchemaType } from "@/lib/validations";
import { sendContactMessage } from "@/actions/messages";
import { toast } from "sonner";

interface ContactFormProps {
    propertyId: string;
    propertyTitle: string;
    agentName?: string;
}

export function ContactForm({ propertyId, propertyTitle, agentName }: ContactFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormSchemaType>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            propertyId,
        },
    });

    const onSubmit = async (data: ContactFormSchemaType) => {
        setIsSubmitting(true);
        try {
            const result = await sendContactMessage({
                name: data.name,
                email: data.email,
                phone: data.phone || undefined,
                message: data.message,
                propertyId: data.propertyId,
            });

            if (result.success) {
                setIsSuccess(true);
                toast.success("Message sent successfully!");
                reset();

                // Reset success state after 3 seconds
                setTimeout(() => setIsSuccess(false), 3000);
            } else {
                toast.error(result.error || "Failed to send message");
            }
        } catch {
            toast.error("Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="bg-[#1A1A1A] border-white/10 sticky top-24">
            <CardHeader>
                <CardTitle className="text-white text-xl flex items-center gap-2">
                    <Send className="w-5 h-5 text-[#C9A227]" />
                    Inquire About This Property
                </CardTitle>
                {agentName && (
                    <p className="text-gray-400 text-sm">
                        Contact {agentName} about {propertyTitle}
                    </p>
                )}
            </CardHeader>
            <CardContent>
                {isSuccess ? (
                    <div className="py-8 text-center">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-white text-lg font-semibold mb-2">
                            Message Sent!
                        </h3>
                        <p className="text-gray-400 text-sm">
                            We&apos;ll get back to you as soon as possible.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {/* Hidden property ID */}
                        <input type="hidden" {...register("propertyId")} />

                        {/* Name */}
                        <div>
                            <Input
                                placeholder="Your Name *"
                                {...register("name")}
                                className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                            />
                            {errors.name && (
                                <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <Input
                                type="email"
                                placeholder="Email Address *"
                                {...register("email")}
                                className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                            />
                            {errors.email && (
                                <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Phone */}
                        <div>
                            <Input
                                type="tel"
                                placeholder="Phone Number"
                                {...register("phone")}
                                className="bg-[#2A2A2A] border-white/10 text-white placeholder:text-gray-500"
                            />
                            {errors.phone && (
                                <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                            )}
                        </div>

                        {/* Message */}
                        <div>
                            <textarea
                                placeholder="Your Message *"
                                {...register("message")}
                                rows={4}
                                className="w-full px-3 py-2 bg-[#2A2A2A] border border-white/10 rounded-md text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-transparent resize-none"
                            />
                            {errors.message && (
                                <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-gold"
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

                        <p className="text-gray-500 text-xs text-center">
                            By submitting, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </form>
                )}
            </CardContent>
        </Card>
    );
}
