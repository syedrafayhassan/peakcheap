"use client"
import { useState, useEffect } from "react"
import deals from "../data/deals.json"
import { imageConfigDefault } from "next/dist/shared/lib/image-config";

export default function TodaysDeals() {
    const [timeLeft, setTimeLeft] = useState('');
    const [isExpired, setIsExpired] = useState(false);

    useEffect(()=> {
        const calculateTimeLeft = () =>{
            const now = new Date()
            const lastUpdated = new Date(deals.lastUpdated);
            lastUpdated.setHours(0, 0, 0, 0);

            const expiry = new Date(lastUpdated)
            expiry.setDate(expiry.getDate() + 1)
            expiry.setHours(23, 59, 59, 0);

            const diff = expiry - now;

            if(diff <= 0) {
                setIsExpired(true)
                return
            }

            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000)

            setTimeLeft(`${hours}h ${minutes}m ${seconds}s`)
        }

        calculateTimeLeft()
        const timer = setInterval(calculateTimeLeft, 3000)
        return () => clearInterval(timer)
        
    }, [])

    const getPlatformColor = (platform) => {
        if(platform === 'eBay') return 'bg-blue-600';
        if(platform === 'AliExpress') return 'bg-orange-500'
        return 'bg-gray-600'
    }


    if(isExpired) {
        return ( 
            <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">
            🔄 New deals coming soon! Check back later!
        </p>        
        </div>
        )
    }

    return (
        <section className="max-w-6xl mx-auto px-4 py-12">

        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
            <div>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                🔥 Today's Best Deals
            </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
            Hand-picked cheapest finds from eBay & AliExpress
        </p>
            </div>

        {/* Countdown Timer */}
    <div className="text-right">
        <p className="text-xs text-gray-400 mb-1">
            Deals expire in: 
        </p>
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-2">
            <span className="text-red-600 dark:text-red-400 font-bold text-lg">
                ⏰ (timeLeft) 
            </span>
        </div>
    </div>

        </div>

        {/* Deals Grid - Desktop */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {deals.deals.map((deal) =>{
                return ( 
                    <a
                    key={`desktop-${deal.id}`}
                    href={deal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray700 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                    >
                    {/* Badge */}
                    <div className="bg-linear-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 text-center">
                        {deal.badge}
                    </div>

                    {/* Image */}
                    <div className="relative h-40 bg-gray-50 dark:bg-gray-700 flex items-center justify-center p-3">
                        {deal.image ? (
                            <img
                            src={deal.image}
                            alt={deal.title}
                            className="h-full w-full object-contain group-hover:scale-105 transition-transform"
                            loading="lazy"
                            />
                        ) : ( 
                         <div className="text-5xl">📦</div>
                        
                )}

                {/* Platform Badge */}
                <div className={`absolute top-2 right-2 ${getPlatformColor(deal.platform)} text-white text-xs font-bold px-2 py-0.5 rounded-full`}>
                    {deal.platform}
                </div>

                    </div>

                    {/* Info */}
                    <div className="p-3">
                        <p className="text-gray-800 dark:text-gray-200 text-xs font-medium line-clamp-2 mb-2">
                            {deal.title}
                        </p>

                        <div className="flex items-center justify-between">
                            <div>
                                <span className="text-blue-600 font-extrabold test-lg">
                                    ${deal.price.toFixed(2)}
                                </span>
                            </div>

                        </div>
                    </div>

                    </a>
                )
            })}
        </div>

    {/* Deals List - Mobile */}
    <div className="md:hidden space-y-3">
        {deals.deals.map((deal) => {
            return(
                <a
                key={`mobile-${deal.id}`}
                href={deal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-3 hover:shadow-lg transition-all"
                >
                 {/* Image */}
                 <div className="w-20 h-20 bg-gray-50 dark:bg-gray-700 rounded-xl shrink-0 flex items-center justify-center overflow-hidden">
                    {deal.image ? (
                        <img 
                          src={deal.image}
                          alt={deal.title}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                    ) : (
                        <div className="text-3xl">📦</div>

                    )}
                 </div>

                
            {/* Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-white bg-linear-to-r from-red-500 to-orange-500 px-2 py-0.5 rounded-full">
                        {deal.badge}
                    </span>
                    <span className={`text-xs font-bold text-white ${getPlatformColor(deal.platform)} px-2 py-0.5 rounded-full`}>
                        {deal.platform}
                    </span>
                </div>

                    <p className="text-gray-800 dark:text-gray-200 text-sm font-medium line-clamp-1">
                        {deal.title}
                    </p>

                    <div className="flex items-center gap-2 mt-1">
                        <span className="text-blue-600 font-extrabold">
                            ${deal.price.toFixed(2)}
                        </span>

                    </div>
            </div>

            {/* Arrow */}
         <div className="text-gray-400 shrink-0">
            --→
         </div>
  </a>
            )
        })}
    </div>

    {/* View All Link */}
    <div className="text-center mt-8">
        <a
        href="/search?query=deals"
        className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
            Find More Deals 🔍
        </a>
    </div>

        </section>
    )

}