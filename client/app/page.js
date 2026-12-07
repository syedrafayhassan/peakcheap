
import Image from "next/image";
import SearchBar from "./components/SearchBar";
import TodaysDeals from "./components/TodaysDeals";
import Link from "next/link";

export const metadata = {
  title: 'PeakCheap - Compare Prices & Find Cheapest Deals Online',
  descripiton: 'Discover today\'s best cheap deals from eBay and AliExpress. Fresh deals every day - phones, watches, fashion, tech and more, 100% free!',
}


export default function Home() {
  return (
    <main>
    {/* Search Bar */}
    <SearchBar />

    {/* Today's Deals */}
    {/* <TodaysDeals /> */}
      
    {/* How PeakCheap Works */}
    <section className="max-w-6xl mx-auto px-4 py-16 bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
          How PeakCheap Works?
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          PeakCheap is a free price comparsion engine that searches eBay and AliExpress simultaneously to find you the cheapest deals online. No signup required.
        </p>
      </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
    <div className="bg-white dark:bg-gray-800 max-sm:text-center rounded-2xl p-8 shadow-sm border-2 border-black">
      <div className="text-5xl mb-4 flex justify-center">  <Image 
              src="/search-window (1)PS.png" 
              alt="search image" // Left blank because the aria-label on the link handles accessibility
              width={132}
              height={132}
              priority
              
            /></div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
        1. Search Any Product
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
        Type any product name in the search bar. PeakCheap searches over 1 million products from eBay and AliExpress instantly. From Phone to Shoes, Watches to Laptops - We Find it All.
      </p>
    </div>

    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border-2 border-black dark:border-gray-700 text-center">
      <div className="text-5xl mb-4 flex justify-center">  <Image 
              src="/flash(PS).png" 
              alt="flash image" // Left blank because the aria-label on the link handles accessibility
              width={132}
              height={132}
              priority
              
            /></div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
        2. Compare Prices Instantly
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
        Results from multiple stores appear in seconds, Sorted by price from cheapest to most expensive, No more switching between tabs or websites. Everything is one clean, Simple view.
      </p>
    </div>

    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm border-2 border-black dark:border-gray-700 text-center">
      <div className="text-5xl mb-4 flex justify-center">  <Image 
              src="/wallet(PS).png" 
              alt="Wallet image" // Left blank because the aria-label on the link handles accessibility
              width={132}
              height={132}
              priority
              
            /></div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
        3. Save Money & Buy
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
        Click the cheapest option and go directly to the store to complete your purchase. PeakCheap is 100% free to use. We earn a small commission when you buy - at zero extra cost to you. We take NO Money from you.
      </p>
    </div>
    </div>

    {/* What is PeakCheap Section */}
    <div className="bg-blue-50 dark:bg-blue-900/20 border-b-4 border-black rounded-2xl p-8 mb-12">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
        What is PeakCheap?
      </h2>

    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
      PeakCheap is a free online price comparison tool that helps shoppers find the cheapest prices on any product without visiting multiple websites. PeakCheap delivers real-time pricing data across over one million products in categories including smartphones, laptops, watches, fashion, sports equipment, cameras, headphones, cloths, and home goods.
    </p>
    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
      Unlike traditional e-commerce sites, PeakCheap does not sell products directly. Instead, it acts as a smart shopping assistant - scanning multiple stores simultaneously and presenting results sorted by price so you always find the best deal available right now. You can also find deals on PeakCheap. PeakCheap is completely free to use, with no account registration required.
    </p>
    </div>



    {/* Categories Section */}
    <div className="mb-12">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
        Browse by Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { name: 'Phone Deals', slug: 'phones', icon: '' },
          { name: 'Laptop Deals', slug: 'laptops', icon: '' },
          { name: 'Watch Deals', slug: 'watches', icon: '' },
          { name: 'Fashion Deals', slug: 'fashion', icon: '' },
          { name: 'Sports Deals', slug: 'sports', icon: '' },
          { name: 'Camera Deals', slug: 'cameras', icon: '' },
          { name: 'Headphone Deals', slug: 'headphones', icon: '' },
          { name: 'Tablet Deals', slug: 'tablets', icon: '' },
        ].map((cat) => (
          <Link
          key={cat.slug}
          href={`/category/${cat.slug}`}
          className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-4 text-center hover:border-blue-400 hover:shadow-md transition-all group"
          >
            <div className="text-3xl mb-2">{cat.icon}</div>
            <p className="text-sm font-medium text-gray=700 dak:text-gray-300 group-hover:text-blue-600">
              {cat.name}
            </p>
          </Link>
        ))}
      </div>
    </div>

      {/* Popular Searches */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            Popular Deals Right Now
          </h2>
        <div className="flex flex-wrap gap-3 justify-center">
          {[
            { name: 'iPhone Deals', slug: 'iphone' },
            { name: 'Samsung Deals', slug: 'samsung' },
            { name: 'MacBook Deals', slug: 'macbook' },
            { name: 'Nike Shoes', slug: 'nike-shoes' },
            { name: 'Apple Watch', slug: 'apple-watch' },
            { name: 'AirPods Deals', slug: 'airpods' },
            { name: 'PS5 Deals', slug: 'ps5' },
            { name: 'Gaming Laptop', slug: 'gaming-laptop' },
          ].map((deal) => {
            <Link
            key={deal.slug}
            href={`/deals/${deal.slug}`}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 px-5 py-2.5 rounded-full text-sm font-medium hover:border-blue-400 hover:text-blue-600 transition-all shadow-sm"
            >
              {deal.name}
            </Link>
          })}
        </div>
        </div>

        {/* Why PeakCheap */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Why Use PeakCheap?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {[
            {
              icon: '✔',
              title: 'Save Time',
              desc: 'Compare prices from multiple stores in one search instead of visiting each website separately.'
            },
            {
              icon: '✔',
              title: 'Save Money',
              desc: 'Always find the absolute cheapest price available eBay and AliExpress right now.'
            },
            {
              icon: '✔',
              title: '100% Free',
              desc: 'PeakCheap is completely free to use with no subscription, no registration, and no hidden fees.'
            },
            {
              icon: '✔',
              title: 'Real-Time Prices',
              desc: 'All prices are fetched live from offical stores so you always see current accurate pricing.'
            },
            {
              icon: '✔',
              title: 'Trusted Sellers',
              desc: 'All products come directly from eBay and AliExpress - two of the world\'s largest and most trusted online marketplaces.'
            },
            {
              icon: '✔',
              title: 'No Fake Deals',
              desc: 'Unlike some deal sites, PeakCheap shows real prices from real stores with no inflated originals.'
            },
           ].map((item, i ) => (
            <div key={i} className="flex -items-start gap-3">
              <span className="text-xl shrink-0">
                {item.icon}
              </span>
            <div>
              <p className="font-semibold text-gray-800 dark:text-white text-sm">
                {item.title}
              </p>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                {item.desc}
              </p>
            </div>
            </div>
           ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-100 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'Is PeakCheap free to use?',
                a: 'Yes! PeakCheap is completely free. No account registration is required. We earn a small affiliate commission when you purchase through our links at no extra cost to you.'
              },
              {
                q: 'Which stores does PeakCheap compare?',
                a: 'PeakCheap currently compares prices from eBay and AliExpress, covering over one million products across all major categories including electronics, fashion, sports, home goods, and more.'
              },
              {
                q: 'Are the prices on PeakCheap accurate?',
                a: 'YES. All prices are fetched in real-time directly from offical eBay and AliExpress. Prices are current and accurate at the time of your search.'
              },
              {
                q: 'How does PeakCheap make money?',
                a: 'PeakCheap earns a small affiliate commission when you click our links and make a purchase. This is paid by the merchant and does not effect the price you pay.'
              },
              {
                q: 'Can I trust the sellers shown on PeakCheap?',
                a: 'PeakCheap display seller raitngs and feedback scores from eBay so you can evaluate seller trustworthiness before clicking through to make a purchase.'
              },
            ].map((item, i) => (
              <div key={i} className="border-b border-gray-100 dark:border-gray-700 last:border-0 pb-6 last:pb-0">
                <h3 className="font-semibold text-[17px] text-gray-800 dark:text-white mb-2">
                  {item.q}
                </h3>
                <p className="text-gray-500 text-[15px] dark:text-gray-400 text-sm leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>

    </section>

    </main>
  );
}
