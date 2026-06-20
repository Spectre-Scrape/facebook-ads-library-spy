import { AdWithScore } from "@/types";
import { ExternalLink, CalendarDays, Copy, MonitorPlay } from "lucide-react";
import { motion } from "framer-motion";

export function AdCard({ ad, index }: { ad: AdWithScore; index: number }) {
    const isWinning = ad.daysRunning >= 60;

    const cardData = ad.snapshot?.cards?.[0] || ad.snapshot;

    const title = cardData?.title || "Ad Creative";
    const rawBody = cardData?.body || ad.snapshot?.body?.original_text || "";
    const bodyText = rawBody.length > 130 ? `${rawBody.substring(0, 130)}...` : rawBody;

    const mediaUrl = cardData?.image_url || cardData?.video_preview_image_url || ad.snapshot?.images?.[0]?.original_image_url || ad.snapshot?.videos?.[0]?.video_preview_image_url;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.05, 0.5), duration: 0.4 }}
            className="bg-[#131823] rounded-xl border border-[#2A344A] overflow-hidden premium-hover flex flex-col h-full shadow-lg"
        >
            <div className="relative w-full h-52 bg-[#1e2638] flex items-center justify-center overflow-hidden border-b border-[#2A344A]">
                {mediaUrl ? (
                    <img src={mediaUrl} alt="Ad Creative" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                ) : (
                    <div className="flex flex-col items-center text-[#8B949E]">
                        <MonitorPlay size={32} className="mb-2 opacity-30" />
                        <span className="text-xs uppercase tracking-wider font-semibold opacity-60">No Visual Preview</span>
                    </div>
                )}

                {/* Days Running Badge */}
                <div className="absolute top-3 left-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center backdrop-blur-md ${isWinning ? 'bg-[#F59E0B]/90 text-white shadow-[0_0_15px_rgba(245,158,11,0.6)]' : 'bg-black/60 text-white border border-[#2A344A]/50'}`}>
                        <CalendarDays size={12} className="mr-1.5 opacity-80" />
                        {ad.daysRunning} Days {isWinning && '🔥'}
                    </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                    <div className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${ad.is_active ? 'bg-[#10B981]/20 text-[#34d399] border border-[#10B981]/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                        {ad.is_active ? 'Active' : 'Inactive'}
                    </div>
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 pr-3">
                        <a href={ad.snapshot.page_profile_uri} target="_blank" rel="noopener noreferrer" className="text-sm font-[family-name:var(--font-outfit)] font-semibold text-[#38C6F4] hover:text-[#818CF8] transition-colors flex items-center line-clamp-1">
                            {ad.page_name}
                        </a>
                        <p className="text-[11px] text-[#8B949E] mt-1 space-x-1">
                            <span>Launched:</span> <span className="text-[#E0E7FF]">{ad.start_date_formatted}</span>
                        </p>
                    </div>
                    {ad.collation_count > 1 && (
                        <div className="bg-[#1e2638] border border-[#2A344A] px-2 py-1 rounded-md text-[10px] font-medium text-[#8B949E] flex items-center flex-shrink-0 cursor-help" title={`${ad.collation_count} creative variations running`}>
                            <Copy size={12} className="mr-1" /> {ad.collation_count}
                        </div>
                    )}
                </div>

                <h4 className="font-bold text-[#FAFBFC] text-sm mb-2 line-clamp-2 leading-snug">{title}</h4>

                {bodyText && (
                    <p className="text-sm text-[#8B949E] line-clamp-3 mb-4 flex-1 leading-relaxed">
                        {bodyText}
                    </p>
                )}

                <div className="mt-auto pt-4 border-t border-[#2A344A] flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                        {ad.publisher_platform.map(platform => (
                            <span key={platform} className="text-[9px] bg-[#1e2638] text-[#8B949E] px-1.5 py-0.5 rounded font-medium uppercase tracking-wider">
                                {platform}
                            </span>
                        ))}
                    </div>

                    <a
                        href={ad.ad_library_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 ml-2 bg-[#2A344A] hover:bg-gradient-to-r hover:from-[#38C6F4] hover:to-[#818CF8] text-[#E0E7FF] hover:text-white rounded-md transition-all duration-300 group shadow-sm"
                        title="Inspect Ad Library"
                    >
                        <ExternalLink size={16} className="group-hover:scale-110 transition-transform" />
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
