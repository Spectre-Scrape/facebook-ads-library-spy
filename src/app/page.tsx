"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Flame, ArrowRight, Filter, AlertCircle } from "lucide-react";
import { AdCard } from "@/components/AdCard";
import { LoadingState } from "@/components/LoadingState";
import { AdData, AdWithScore } from "@/types";

const EXAMPLE_NICHES = ["yoga mats", "local roofer", "SaaS software", "tax automation", "shopify dropshipping"];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [ads, setAds] = useState<AdWithScore[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [activeOnly, setActiveOnly] = useState(false);
  const [platformFilter, setPlatformFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState<"LONGEST" | "NEWEST">("LONGEST");

  const calculateDaysRunning = (ad: AdData): number => {
    if (!ad.start_date_formatted) return 0;

    // Facebook dates are often YYYY-MM-DD
    const start = new Date(ad.start_date_formatted);
    const end = ad.is_active || !ad.end_date_formatted ? new Date() : new Date(ad.end_date_formatted);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;

    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(Math.max(0, diffTime) / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleSearch = async (term: string) => {
    if (!term.trim()) return;

    const query = term;
    setSearchTerm(query);
    setLoading(true);
    setError(null);
    setHasSearched(true);
    setAds([]);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ searchQuery: query })
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.error || "Failed to fetch data");
      }

      const rawAds: AdData[] = resData.data || [];

      if (rawAds.length === 0) {
        setAds([]);
        return;
      }

      const scoredAds: AdWithScore[] = rawAds.map(ad => ({
        ...ad,
        daysRunning: calculateDaysRunning(ad)
      }));

      setAds(scoredAds);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedAds = ads
    .filter(ad => (activeOnly ? ad.is_active : true))
    .filter(ad => (platformFilter !== "ALL" ? ad.publisher_platform.includes(platformFilter) : true))
    .sort((a, b) => {
      if (sortBy === "LONGEST") {
        if (b.daysRunning !== a.daysRunning) {
          return b.daysRunning - a.daysRunning;
        }
        return b.collation_count - a.collation_count;
      } else {
        return a.daysRunning - b.daysRunning;
      }
    });

  return (
    <main className="min-h-screen pb-20 relative">
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-radial from-[#1e2638] to-[#0B0E14] opacity-50 pointer-events-none -z-10" />
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#818CF8]/10 rounded-full blur-3xl filter -z-10" />
      <div className="absolute top-32 left-1/4 w-[500px] h-[500px] bg-[#38C6F4]/5 rounded-full blur-3xl filter -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">

        <motion.div
          className={`text-center transition-all duration-700 ${hasSearched ? 'mb-12' : 'mb-8 md:mt-20'}`}
          initial={false}
          animate={{ y: hasSearched ? 0 : 20 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-[#131823] border border-[#2A344A] px-4 py-1.5 rounded-full mb-6 cursor-pointer hover:border-[#38C6F4]/50 transition-colors"
          >
            <Flame size={16} className="text-[#F59E0B]" />
            <span className="text-sm font-medium text-[#E0E7FF]">Powered by Apify Facebook Ad Library Scraper</span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-black mb-6 font-[family-name:var(--font-outfit)] tracking-tight">
            Find the <span className="text-gradient">Winning Ads</span><br className="hidden sm:block" /> in Any Niche.
          </h1>

          <p className="text-lg md:text-xl text-[#8B949E] max-w-2xl mx-auto mb-10 leading-relaxed">
            Stop guessing what converts. Search any niche to discover real Facebook and Instagram ads ranked by longevity. <br className="hidden md:block" />
            <span className="text-[#FAFBFC] font-semibold">Long-running ads = Profitable ads.</span>
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); handleSearch(searchTerm); }}
            className="max-w-3xl mx-auto relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[#38C6F4] to-[#818CF8] rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
            <div className="relative flex items-center bg-[#131823] border border-[#2A344A] rounded-2xl p-2 shadow-2xl">
              <div className="pl-4 pr-2 text-[#8B949E]">
                <Search size={24} />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search keywords, niches, or brands (e.g., 'CRM software')"
                className="w-full bg-transparent border-none text-[#FAFBFC] text-lg focus:outline-none focus:ring-0 placeholder-[#8B949E]/70 placeholder:font-light"
              />
              <button
                type="submit"
                disabled={loading || !searchTerm.trim()}
                className="bg-[#FAFBFC] text-black px-6 py-3 rounded-xl font-bold ml-2 hover:bg-[#38C6F4] hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-md"
              >
                Scan <ArrowRight size={18} className="ml-2" />
              </button>
            </div>
          </form>

          {!hasSearched && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 flex flex-wrap justify-center gap-2 max-w-2xl mx-auto"
            >
              <span className="text-sm text-[#8B949E] py-1.5 mr-2">Try:</span>
              {EXAMPLE_NICHES.map(niche => (
                <button
                  key={niche}
                  onClick={() => handleSearch(niche)}
                  className="px-3 py-1.5 bg-[#131823] border border-[#2A344A] hover:border-[#818CF8] hover:text-[#E0E7FF] text-[#8B949E] text-sm rounded-full transition-colors"
                >
                  {niche}
                </button>
              ))}
            </motion.div>
          )}
        </motion.div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <LoadingState searchTerm={searchTerm} />
            </motion.div>
          )}

          {error && !loading && (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-red-500/10 border border-red-500/20 p-6 rounded-xl max-w-2xl mx-auto text-center mt-12"
            >
              <AlertCircle className="mx-auto text-red-500 mb-2" size={32} />
              <h3 className="text-lg font-bold text-red-400 mb-1">Search Failed</h3>
              <p className="text-red-200/80 text-sm whitespace-pre-wrap flex items-center justify-center break-words">{error}</p>
            </motion.div>
          )}

          {!loading && !error && hasSearched && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between bg-[#131823] border border-[#2A344A] p-4 rounded-xl mb-8">
                <div className="mb-4 md:mb-0 flex items-center text-[#E0E7FF] font-semibold">
                  <span className="bg-[#38C6F4]/20 text-[#38C6F4] px-3 py-1 rounded-md mr-3">
                    {filteredAndSortedAds.length}
                  </span>
                  Ads Found for "{searchTerm}"
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center bg-[#0B0E14] border border-[#2A344A] rounded-lg p-1">
                    <button
                      onClick={() => setSortBy("LONGEST")}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${sortBy === "LONGEST" ? "bg-[#2A344A] text-white" : "text-[#8B949E] hover:text-white"}`}
                    >
                      Longest Running
                    </button>
                    <button
                      onClick={() => setSortBy("NEWEST")}
                      className={`px-3 py-1 text-sm rounded-md transition-colors ${sortBy === "NEWEST" ? "bg-[#2A344A] text-white" : "text-[#8B949E] hover:text-white"}`}
                    >
                      Newest
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Filter size={16} className="text-[#8B949E]" />
                    <select
                      value={platformFilter}
                      onChange={(e) => setPlatformFilter(e.target.value)}
                      className="bg-[#0B0E14] border border-[#2A344A] text-sm text-[#FAFBFC] rounded-lg px-2 py-1.5 outline-none focus:border-[#38C6F4]"
                    >
                      <option value="ALL">All Platforms</option>
                      <option value="FACEBOOK">Facebook</option>
                      <option value="INSTAGRAM">Instagram</option>
                      <option value="AUDIENCE_NETWORK">Audience Network</option>
                    </select>
                  </div>

                  <label className="flex items-center space-x-2 cursor-pointer text-sm text-[#E0E7FF]">
                    <div className="relative">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={activeOnly}
                        onChange={() => setActiveOnly(!activeOnly)}
                      />
                      <div className={`block w-10 h-6 rounded-full transition-colors ${activeOnly ? 'bg-[#10B981]' : 'bg-[#2A344A]'}`}></div>
                      <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${activeOnly ? 'transform translate-x-4' : ''}`}></div>
                    </div>
                    <span>Active Only</span>
                  </label>
                </div>
              </div>

              {filteredAndSortedAds.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredAndSortedAds.map((ad, index) => (
                    <AdCard key={`${ad.ad_archive_id}-${index}`} ad={ad} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-[#131823] rounded-xl border border-[#2A344A]">
                  <p className="text-[#8B949E] text-lg">No ads match your current filters.</p>
                  <button
                    onClick={() => { setActiveOnly(false); setPlatformFilter("ALL"); }}
                    className="mt-4 text-[#38C6F4] hover:underline"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
