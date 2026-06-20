import { motion } from "framer-motion";
import { Search } from "lucide-react";

export function LoadingState({ searchTerm }: { searchTerm: string }) {
    return (
        <div className="flex flex-col items-center justify-center p-16 text-center my-12 bg-[#131823]/50 rounded-2xl border border-[#2A344A]/50 backdrop-blur-sm">
            <div className="relative w-24 h-24 mb-8">
                <motion.div
                    className="absolute inset-0 rounded-full border-t-2 border-l-2 border-[#38C6F4] opacity-80 shadow-[0_0_15px_rgba(56,198,244,0.3)]"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute inset-2 rounded-full border-b-2 border-r-2 border-[#818CF8] opacity-80"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center text-[#38C6F4]">
                    <Search size={28} />
                </div>
            </div>

            <motion.h3
                className="text-2xl font-bold mb-3 font-[family-name:var(--font-outfit)]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
            >
                Scanning the Ad Library...
            </motion.h3>

            <p className="text-[#8B949E] max-w-md mx-auto leading-relaxed">
                We're gathering real-time data for <span className="text-white font-semibold">"{searchTerm}"</span>. This securely fetches fresh data directly using the Apify Actor. It may take up to 60 seconds.
            </p>

            <div className="mt-8 flex items-center bg-[#0B0E14] px-4 py-2 rounded-full border border-[#2A344A] shadow-inner">
                <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse mr-3" />
                <span className="text-sm font-medium text-[#8B949E]">Apify Engine Running</span>
            </div>
        </div>
    );
}
