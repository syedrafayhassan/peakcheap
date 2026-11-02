// This is SSG - Google can read it!

export async function generateStaticParams() {
    return [
        { slug: "phones" },
        { slug: "laptop" },
        { slug: "watches" },
        { slug: "fashion" },
        { slug: "sports" },
        { slug: "cameras" },
        { slug: "headphones" },
        { slug: "tablets" },
    ]
}

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const slug = String(resolvedParams.slug || '');

    const categoryMeta = {
        phones: {
            title: "Cheap Phones & Smartphones - PeakCheap",
            description: "Find cheapest phones online! Compare prices from eBay and AliExpress instantly. Save money on iPhones, Samsung, and more.",
         },
         laptops: {
            title: "Cheap Laptops & Computers - PeakCheap",
            description: "Find cheapest laptops online! Compare prices from multiple stores. MacBook, Dell, HP and more at the best prices.",
         },
         watches: {
            title: "Cheap Watches & Smartwatches - PeakCheap",
            description: "Find cheapest watches online! Apple Watches, Samsung Watch, Casio and more. Compare prices instantly.",
         },
         fashion: {
            title: "Cheap Fashion & Clothing Deal - PeakCheap",
            description: "Find the cheapest fashion deals online! Nike, Adidas, sneakers and more. Compare prices from multiple stores.",
         },
         sports: {
            title: "Cheap Sports & Fitness Equipment - PeakCheap",
            description: "Find the cheapest sports equipment online! Basketball, football, yoga mats and more. Compare price.",
         },
         cameras: {
            title: "Cheap Cameras & Photography - PeakCheap",
            description: "Find the cheapest cameras online! Sony, Canon, DJI and more. Compare prices from eBay and AliExpress.",
         },
         headphones: {
            title: "Cheap Headphones & Earbuds - PeakCheap",
            description: "Find cheapest headphones online! AirPods, Sony, Bose and more. Compare prices.",
         },
         tablets: {
            title: "Cheap Tablets - PeakCheap",
            description: "Find cheapest tablets online! iPads, IPad, Samsung Tab and more. Compare prices from multiple stores.",
         },
    }

    const meta = categoryMeta[slug] || {
        title: `Cheap ${slug} Deals - PeakCheap`,
        description: `Find the cheapest ${slug} online! Compare prices from eBay and AliExpress instantly.`,
    }



    return {
        title: meta.title,
        description: meta.description,
        alternates: {
            canonical: `https://www.peakcheap.com/category/${slug}`
        },
        openGraph: {
            title: meta.title,
            description: meta.description,
            url: `https://www.peakcheap.com/category/${slug}`,
        }
    }
}

export default async function CategoryPage({ params }) {
  const resolvedParams = await params;
  const slug = String(resolvedParams.slug || '');

  if(!slug) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-20 text-center">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
          Page Not Found
        </h1>
      </div>
    )
  }

  const categoryData = {
    phones: {
      title: 'Cheap Phones & Smartphones',
      description: 'Find the cheapest phones and smartphones online! PeakCheap compares prices from eBay and AliExpress so you always get the best deal.',
      icon: '📱',
      searches: ['iPhone 15', 'Samsung Galaxy S24', 'Google Pixel', 'OnePlus', 'iPhone 14'],
      tips: [
        'Always check if phone is unlocked',
        'Compare condition (New/Excellent/Good)',
        'Check seller ratings before buying',
        'Look for free shipping deals'
      ]
    },
    laptops: {
      title: 'Cheap Laptops & Computers',
      description: 'Find the cheapest laptops online! Compare prices from multiple stores and save money on MacBook, Dell, HP and more.',
      icon: '💻',
      searches: ['MacBook Air', 'Dell XPS', 'HP Pavilion', 'Gaming Laptop', 'Chromebook'],
      tips: [
        'Check RAM and storage specs',
        'Compare new vs refurbished prices',
        'Look for bundle deals',
        'Check warranty information'
      ]
    },
    watches: {
      title: 'Cheap Watches & Smartwatches',
      description: 'Find the cheapest watches online! Compare prices from eBay and AliExpress. Apple Watch, Samsung and more.',
      icon: '⌚',
      searches: ['Apple Watch', 'Samsung Watch', 'Casio', 'Fossil Watch', 'Smartwatch'],
      tips: [
        'Check if smartwatch is compatible with your phone',
        'Compare battery life specs',
        'Look for GPS models if needed',
        'Check band size compatibility'
      ]
    },
    fashion: {
      title: 'Cheap Fashion & Clothing Deals',
      description: 'Find cheapest fashion deals online! Nike, Adidas, sneakers and more. Compare prices from multiple stores.',
      icon: '👟',
      searches: ['Nike Air Force 1', 'Adidas Sneakers', 'Sunglasses', 'Jacket', 'Handbag'],
      tips: [
        'Always check size charts carefully',
        'Read seller reviews for sizing accuracy',
        'Compare shipping times',
        'Check return policies'
      ]
    },
    sports: {
      title: 'Cheap Sports & Fitness Equipment',
      description: 'Find cheapest sports equipment online! Basketball, football, yoga mats and more at the best prices.',
      icon: '⚽',
      searches: ['Basketball', 'Football', 'Yoga Mat', 'Running Shoes', 'Dumbbells'],
      tips: [
        'Check official size standards',
        'Compare material quality',
        'Look for bundle sets',
        'Check weight specifications'
      ]
    },
    cameras: {
      title: 'Cheap Cameras & Photography',
      description: 'Find cheapest cameras online! Sony, Canon, DJI and more. Compare prices from eBay and AliExpress.',
      icon: '📸',
      searches: ['Sony Alpha', 'Canon EOS', 'DJI Drone', 'GoPro', 'Mirrorless Camera'],
      tips: [
        'Check if lenses are included',
        'Compare sensor sizes',
        'Look for kit bundles',
        'Check battery type and availability'
      ]
    },
    headphones: {
      title: 'Cheap Headphones & Earbuds',
      description: 'Find cheapest headphones online! AirPods, Sony, Bose and more. Compare prices instantly.',
      icon: '🎧',
      searches: ['AirPods Pro', 'Sony WH-1000XM6', 'Bose QC45', 'Samsung Buds', 'Wireless Earbuds'],
      tips: [
        'Check noise cancellation quality',
        'Compare battery life',
        'Check if water resistant',
        'Look for multipoint connection'
      ]
    },
    tablets: {
      title: 'Cheap Tablets',
      description: 'Find cheapest tablets online! iPad, Samsung Tab and more. Compare prices from multiple stores.',
      icon: '📱',
      searches: ['iPad Air', 'Samsung Galaxy Tab', 'iPad Pro', 'Amazon Fire', 'Android Tablet'],
      tips: [
        'Check storage capacity',
        'Compare screen resolution',
        'Look for WiFi vs cellular models',
        'Check stylus compatibility'
      ]
    },
  }

  const data = categoryData[slug] || {
    title: `${slug} Deals`,
    description: `Find cheapest ${slug} online!`,
    icon: '🛍️',
    searches: [],
    tips: []
  }

  // ✅ BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.peakcheap.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": data.title,
        "item": `https://www.peakcheap.com/category/${slug}`
      }
    ]
  }

  // ✅ ItemList Schema
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": data.title,
    "description": data.description,
    "url": `https://www.peakcheap.com/category/${slug}`,
    "numberOfItems": data.searches.length,
    "itemListElement": data.searches.map((search, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": search,
      "url": `https://www.peakcheap.com/search?query=${encodeURIComponent(search)}`
    }))
  }

  // ✅ FAQ Schema (Helps with AI Overviews!)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `Where can I find the cheapest ${data.title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `PeakCheap compares prices from eBay and AliExpress instantly to find the cheapest ${data.title} online. Just search on PeakCheap and prices are sorted from cheapest to most expensive automatically.`
        }
      },
      {
        "@type": "Question",
        "name": `How do I compare ${data.title} prices?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Visit PeakCheap.com, type the product name in the search bar, and instantly compare prices from multiple stores including eBay and AliExpress. Results are sorted by price so you always see the cheapest first.`
        }
      },
      {
        "@type": "Question",
        "name": `Is PeakCheap free to use?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Yes! PeakCheap is 100% free to use. No signup required. We earn a small affiliate commission when you make a purchase at no extra cost to you.`
        }
      },
      {
        "@type": "Question",
        "name": `Which stores does PeakCheap compare for ${data.title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `PeakCheap currently compares prices from eBay and AliExpress for ${data.title}. We search both stores simultaneously and show results sorted by price.`
        }
      }
    ]
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pt-32 pb-20">

      {/* All Schema Tags in Initial HTML! */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema,
            itemListSchema,
            faqSchema
          ])
        }}
      />

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-sm 
      text-gray-500 dark:text-gray-400 mb-6">
        <a href="/" className="hover:text-blue-600 transition">
          Home
        </a>
        <span>›</span>
        <span className="text-gray-800 dark:text-white font-medium">
          {data.title}
        </span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <div className="text-5xl mb-4">{data.icon}</div>
        <h1 className="text-4xl font-extrabold text-gray-900 
        dark:text-white mb-4">
          {data.title}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 
        text-lg leading-relaxed">
          {data.description}
        </p>
      </div>

      {/* Search CTA */}
      <div className="bg-blue-600 rounded-2xl p-6 mb-8 text-center">
        <p className="text-white text-lg font-semibold mb-4">
          🔍 Search & Compare {data.title} Prices Now!
        </p>
        <a
          href={`/search?query=${slug}`}
          className="bg-white text-blue-600 px-8 py-3 
          rounded-xl font-bold text-base 
          hover:bg-blue-50 transition inline-block"
        >
          Compare {data.title} Prices →
        </a>
      </div>

      {/* Popular Searches */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl 
      shadow-sm border border-gray-100 dark:border-gray-700 
      p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 
        dark:text-white mb-6">
          Popular {data.title} Searches
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {data.searches.map((search) => (
            <a
              key={search}
              href={`/search?query=${encodeURIComponent(search)}`}
              className="bg-blue-50 dark:bg-blue-900/20 
              text-blue-600 dark:text-blue-400 px-4 py-3 
              rounded-xl text-center text-sm font-medium 
              hover:bg-blue-100 dark:hover:bg-blue-900/40 
              transition-all"
            >
              🔍 {search}
            </a>
          ))}
        </div>
      </div>

      {/* Why Use PeakCheap */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl 
      shadow-sm border border-gray-100 dark:border-gray-700 
      p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 
        dark:text-white mb-4">
          Why Use PeakCheap for {data.title}?
        </h2>
        <p className="text-gray-600 dark:text-gray-400 
        mb-4 leading-relaxed">
          PeakCheap is your go-to price comparison tool for 
          finding the cheapest {data.title.toLowerCase()} online. 
          We compare prices from eBay and AliExpress 
          simultaneously so you never overpay.
        </p>
        <ul className="space-y-3 text-gray-600 dark:text-gray-400">
          <li className="flex items-center gap-2">
            <span className="text-green-500">✅</span>
            Compare prices from multiple stores instantly
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✅</span>
            Always find the cheapest price first
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✅</span>
            Save time - no need to check multiple websites
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✅</span>
            100% free to use - no signup required
          </li>
        </ul>
      </div>

      {/* Buying Tips */}
      {data.tips.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl 
        shadow-sm border border-gray-100 dark:border-gray-700 
        p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 
          dark:text-white mb-4">
            💡 Tips for Buying {data.title}
          </h2>
          <ul className="space-y-3">
            {data.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 
              text-gray-600 dark:text-gray-400">
                <span className="text-blue-500 font-bold 
                flex-shrink-0">{index + 1}.</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* FAQ Section - Visible to Users! */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl 
      shadow-sm border border-gray-100 dark:border-gray-700 
      p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 
        dark:text-white mb-6">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-800 
            dark:text-white mb-2">
              Where can I find the cheapest {data.title}?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              PeakCheap compares prices from eBay and AliExpress 
              instantly. Just search and prices are sorted from 
              cheapest to most expensive automatically.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 
            dark:text-white mb-2">
              How do I compare {data.title} prices?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Visit PeakCheap.com, type the product name in the 
              search bar, and instantly compare prices from multiple 
              stores. Results are sorted by price automatically.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 
            dark:text-white mb-2">
              Is PeakCheap free to use?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Yes! PeakCheap is 100% free. No signup required. 
              We earn a small commission when you buy through 
              our links at no extra cost to you.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 
            dark:text-white mb-2">
              Which stores does PeakCheap compare?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              PeakCheap currently compares prices from eBay and 
              AliExpress simultaneously, showing results sorted 
              by price so you always see the cheapest first.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 
        dark:text-white mb-4">
          Ready to Find Cheapest {data.title}?
        </h2>
        <a
          href={`/search?query=${slug}`}
          className="bg-blue-600 text-white px-10 py-4 
          rounded-xl font-bold text-lg 
          hover:bg-blue-700 transition inline-block"
        >
          Search {data.title} Now 🔍
        </a>
      </div>

    </div>
  )
}