import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <div className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-gradient-to-br from-[#0D0D0D] via-[#1A1A1A] to-[#0D0D0D]">
            <div className="relative">
                {/* Decorative background glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#C9A227]/20 via-[#D4AF37]/10 to-[#C9A227]/20 rounded-3xl blur-xl opacity-50" />

                <SignIn
                    appearance={{
                        variables: {
                            colorPrimary: "#C9A227",
                            colorBackground: "#1A1A1A",
                            colorText: "#FFFFFF",
                            colorTextSecondary: "#A3A3A3",
                            colorInputBackground: "#2A2A2A",
                            colorInputText: "#FFFFFF",
                            borderRadius: "0.75rem",
                        },
                        elements: {
                            rootBox: "mx-auto relative z-10",
                            card: "bg-[#1A1A1A] border border-[#C9A227]/30 shadow-2xl shadow-[#C9A227]/10 rounded-2xl",
                            headerTitle: "text-white text-2xl font-bold",
                            headerSubtitle: "text-gray-300",
                            socialButtonsBlockButton: "bg-[#2A2A2A] border border-white/10 text-white hover:bg-[#3A3A3A] hover:border-[#C9A227]/50 transition-all duration-200",
                            socialButtonsBlockButtonText: "text-white font-medium",
                            dividerLine: "bg-white/20",
                            dividerText: "text-gray-400",
                            formFieldLabel: "text-gray-200 font-medium",
                            formFieldInput: "bg-[#2A2A2A] border-[#3A3A3A] text-white placeholder:text-gray-500 focus:border-[#C9A227] focus:ring-[#C9A227]/20",
                            formButtonPrimary: "bg-[#C9A227] hover:bg-[#D4AF37] text-black font-semibold shadow-lg hover:shadow-[#C9A227]/30 transition-all duration-200",
                            footerActionLink: "text-[#C9A227] hover:text-[#D4AF37] font-medium",
                            footerActionText: "text-gray-400",
                            identityPreviewText: "text-white",
                            identityPreviewEditButton: "text-[#C9A227] hover:text-[#D4AF37]",
                            formFieldSuccessText: "text-green-400",
                            formFieldErrorText: "text-red-400",
                            alertText: "text-white",
                            formFieldInputShowPasswordButton: "text-gray-400 hover:text-white",
                        },
                    }}
                />
            </div>
        </div>
    );
}
