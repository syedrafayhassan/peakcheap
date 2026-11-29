"use client"
import { useState, useEffect } from "react"

const EMPTY_DEAL = () => ({
  id: Date.now(),
  title: "",
  price: "",
  image: "",
  url: "",
  platform: "eBay",
  category: "tech",
  badge: "🔥 Hot Deal"
})

export default function AdminPage() {
  const [token, setToken] = useState("")
  const [password, setPassword] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [deals, setDeals] = useState([ EMPTY_DEAL()])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [currentDeals, setCurrentDeals] = useState([])

  // ✅ Check session on load!
  useEffect(() => {
    const savedToken = sessionStorage.getItem('adminToken')
    if(savedToken) {
      setToken(savedToken)
      setIsLoggedIn(true)
    }
  }, [])

  useEffect(() => {
    if(isLoggedIn) fetchCurrentDeals()
  }, [isLoggedIn])

  const fetchCurrentDeals = async () => {
    try {
      const res = await fetch('/api/deals')
      const data = await res.json()
      setCurrentDeals(data.deals || [])
    } catch(error) {
      console.log("Fetch error:", error)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")
    
    try {
      const res = await fetch('/api/admin/login/', {
        method: 'POST',
        headers: { 'Content-Type' : 'application/json' },
        body: JSON.stringify({ password: password })
      }) 
      
      const data = await res.json();

      if(res.status === 401) {
        setMessage("Wrong password!")
        setLoading(false)
        return
      }

      if(data.token) { 
        sessionStorage.setItem('adminToken', data.token)
        setToken(data.token)
        setIsLoggedIn(true)
      }

    } catch(error) {
      setMessage(" Login failed!")
    }

    setLoading(false);
  }

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken')
    setToken("")
    setIsLoggedIn(false)
  }

  const addDeal = () => {
    if(deals.length >= 5) {
      setMessage("Maximum 5 deals allowed!")
      return
    }
    setDeals([...deals, EMPTY_DEAL()])
  }

  const removeDeal = (id) => {
    if(deals.length === 1) return
    setDeals(deals.filter(d => d.id !== id))
  }

  const updateDeal = (id, field, value) => {
    setDeals(deals.map(d =>
      d.id === id ? {
        ...d,
        [field]: field === 'price'
          ? parseFloat(value) || ""
          : value
      } : d
    ))
  }

  const handleSubmit = async () => {
    const invalid = deals.find(d =>
      !d.title || !d.price || !d.url || !d.image
    )
    if(invalid) {
      setMessage("❌ Please fill all required fields!")
      return
    }

    setLoading(true)
    setMessage("")

    try {
      const res = await fetch('/api/deals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // token not password!
        },
        body: JSON.stringify({ deals })
      })

      const data = await res.json()

      if(res.status === 401) {
        setMessage("❌ Wrong password!")
        setLoading(false)
        return;
      }

      if(data.success) {
        setMessage(" Deals published successfully!");
        fetchCurrentDeals();
        setDeals([EMPTY_DEAL()]);
      };

    } catch(error) {
      setMessage("❌ Failed: " + error.message)
    }

    setLoading(false)
  }

  const handleClear = async () => {
    if(!confirm("Clear all current deals?")) return
    setLoading(true)

    try {
      const res = await fetch('/api/deals', {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = await res.json()
      if(data.success) {
        setMessage("✅ Deals cleared!")
        setCurrentDeals([])
      }
    } catch(error) {
      setMessage("❌ Failed: " + error.message)
    }

    setLoading(false)
  }

  // Login Screen
  if(!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center 
      justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="bg-white dark:bg-gray-800 
        rounded-2xl shadow-xl p-8 w-full max-w-sm 
        border border-gray-200 dark:border-gray-700">
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">🔐</div>
            <h1 className="text-2xl font-extrabold 
            text-gray-900 dark:text-white">
              PeakCheap Admin
            </h1>
            <p className="text-gray-500 dark:text-gray-400 
            text-sm mt-1">
              Manage daily deals
            </p>
          </div>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              id="adminPassword"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 
              dark:border-gray-600 bg-white dark:bg-gray-700 
              text-gray-900 dark:text-white rounded-xl 
              px-4 py-3 text-sm mb-4 outline-none 
              focus:border-blue-500 focus:ring-1 
              focus:ring-blue-500"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white 
              py-3 rounded-xl font-semibold 
              hover:bg-blue-700 transition"
            >
              Login →
            </button>
          </form>
        </div>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-gray-50 
    dark:bg-gray-900 pt-24 pb-20 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center 
        justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold 
            text-gray-900 dark:text-white">
              🔥 Today's Deals
            </h1>
            <p className="text-gray-500 dark:text-gray-400 
            text-sm mt-1">
              Add up to 5 deals for today
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleClear}
              className="bg-red-50 dark:bg-red-900/20 
              text-red-600 dark:text-red-400 px-4 py-2 
              rounded-xl text-sm font-medium 
              hover:bg-red-100 transition border 
              border-red-200 dark:border-red-800"
            >
              Clear All
            </button>
            <button
              onClick={handleLogout}
              className="bg-gray-100 dark:bg-gray-700 
              text-gray-600 dark:text-gray-300 px-4 py-2 
              rounded-xl text-sm font-medium 
              hover:bg-gray-200 transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Current Live Deals */}
        {currentDeals.length > 0 && (
          <div className="bg-green-50 dark:bg-green-900/20 
          border border-green-200 dark:border-green-800 
          rounded-2xl p-4 mb-6">
            <p className="text-green-700 dark:text-green-400 
            font-semibold text-sm mb-2">
              ✅ Currently Live ({currentDeals.length} deals):
            </p>
            {currentDeals.map((deal, i) => (
              <p key={i} className="text-green-600 
              dark:text-green-500 text-xs py-0.5">
                {i + 1}. {deal.title} — ${deal.price}
              </p>
            ))}
          </div>
        )}

        {/* Deal Forms */}
        {deals.map((deal, index) => (
          <div key={deal.id}
            className="bg-white dark:bg-gray-800 
            rounded-2xl shadow-sm border border-gray-200 
            dark:border-gray-700 p-6 mb-4"
          >
            {/* Deal Header */}
            <div className="flex items-center 
            justify-between mb-5">
              <h3 className="font-bold text-gray-900 
              dark:text-white text-lg">
                Deal {index + 1}
              </h3>
              {deals.length > 1 && (
                <button
                  onClick={() => removeDeal(deal.id)}
                  className="text-red-500 text-sm 
                  hover:text-red-700 font-medium"
                >
                  Remove ✕
                </button>
              )}
            </div>

            {/* Title */}
            <div className="mb-4">
              <label className="text-sm font-medium 
              text-gray-700 dark:text-gray-300 mb-1 block">
                Product Title *
              </label>
              <input
                type="text"
                placeholder="Apple iPhone 14 128GB Unlocked"
                value={deal.title}
                onChange={(e) => updateDeal(
                  deal.id, 'title', e.target.value
                )}
                className="w-full border border-gray-300 
                dark:border-gray-600 bg-white dark:bg-gray-700 
                text-gray-900 dark:text-white rounded-xl 
                px-4 py-3 text-sm outline-none 
                focus:border-blue-500 focus:ring-1 
                focus:ring-blue-500 placeholder-gray-400"
              />
            </div>

            {/* Price + Platform */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-sm font-medium 
                text-gray-700 dark:text-gray-300 mb-1 block">
                  Price ($) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="29.99"
                  value={deal.price}
                  onChange={(e) => updateDeal(
                    deal.id, 'price', e.target.value
                  )}
                  className="w-full border border-gray-300 
                  dark:border-gray-600 bg-white dark:bg-gray-700 
                  text-gray-900 dark:text-white rounded-xl 
                  px-4 py-3 text-sm outline-none 
                  focus:border-blue-500 focus:ring-1 
                  focus:ring-blue-500 placeholder-gray-400"
                />
              </div>
              <div>
                <label className="text-sm font-medium 
                text-gray-700 dark:text-gray-300 mb-1 block">
                  Platform
                </label>
                <select
                  value={deal.platform}
                  onChange={(e) => updateDeal(
                    deal.id, 'platform', e.target.value
                  )}
                  className="w-full border border-gray-300 
                  dark:border-gray-600 bg-white dark:bg-gray-700 
                  text-gray-900 dark:text-white rounded-xl 
                  px-4 py-3 text-sm outline-none 
                  focus:border-blue-500"
                >
                  <option value="eBay">eBay</option>
                  <option value="AliExpress">AliExpress</option>
                </select>
              </div>
            </div>

            {/* Category + Badge */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-sm font-medium 
                text-gray-700 dark:text-gray-300 mb-1 block">
                  Category
                </label>
                <select
                  value={deal.category}
                  onChange={(e) => updateDeal(
                    deal.id, 'category', e.target.value
                  )}
                  className="w-full border border-gray-300 
                  dark:border-gray-600 bg-white dark:bg-gray-700 
                  text-gray-900 dark:text-white rounded-xl 
                  px-4 py-3 text-sm outline-none 
                  focus:border-blue-500"
                >
                  <option value="phones">📱 Phones</option>
                  <option value="laptops">💻 Laptops</option>
                  <option value="watches">⌚ Watches</option>
                  <option value="fashion">👟 Fashion</option>
                  <option value="sports">⚽ Sports</option>
                  <option value="cameras">📸 Cameras</option>
                  <option value="headphones">🎧 Headphones</option>
                  <option value="gaming">🎮 Gaming</option>
                  <option value="home">🏠 Home</option>
                  <option value="tech">💡 Tech</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium 
                text-gray-700 dark:text-gray-300 mb-1 block">
                  Badge
                </label>
                <select
                  value={deal.badge}
                  onChange={(e) => updateDeal(
                    deal.id, 'badge', e.target.value
                  )}
                  className="w-full border border-gray-300 
                  dark:border-gray-600 bg-white dark:bg-gray-700 
                  text-gray-900 dark:text-white rounded-xl 
                  px-4 py-3 text-sm outline-none 
                  focus:border-blue-500"
                >
                  <option value="🔥 Hot Deal">🔥 Hot Deal</option>
                  <option value="💰 Best Value">💰 Best Value</option>
                  <option value="⚡ Flash Deal">⚡ Flash Deal</option>
                  <option value="🌟 Top Pick">🌟 Top Pick</option>
                  <option value="🎯 Staff Pick">🎯 Staff Pick</option>
                  <option value="🆕 New Arrival">🆕 New Arrival</option>
                </select>
              </div>
            </div>

            {/* Product URL */}
            <div className="mb-4">
              <label className="text-sm font-medium 
              text-gray-700 dark:text-gray-300 mb-1 block">
                Product URL * (affiliate link!)
              </label>
              <input
                type="url"
                placeholder="https://www.ebay.com/itm/..."
                value={deal.url}
                onChange={(e) => updateDeal(
                  deal.id, 'url', e.target.value
                )}
                className="w-full border border-gray-300 
                dark:border-gray-600 bg-white dark:bg-gray-700 
                text-gray-900 dark:text-white rounded-xl 
                px-4 py-3 text-sm outline-none 
                focus:border-blue-500 placeholder-gray-400"
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="text-sm font-medium 
              text-gray-700 dark:text-gray-300 mb-1 block">
                Image URL *
              </label>
              <input
                type="url"
                placeholder="https://i.ebayimg.com/..."
                value={deal.image}
                onChange={(e) => updateDeal(
                  deal.id, 'image', e.target.value
                )}
                className="w-full border border-gray-300 
                dark:border-gray-600 bg-white dark:bg-gray-700 
                text-gray-900 dark:text-white rounded-xl 
                px-4 py-3 text-sm outline-none 
                focus:border-blue-500 placeholder-gray-400"
              />
              {deal.image && (
                <div className="mt-3 w-20 h-20 rounded-xl 
                overflow-hidden border border-gray-200 
                dark:border-gray-600 bg-gray-50 
                dark:bg-gray-700">
                  <img
                    src={deal.image}
                    alt="Preview"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              )}
            </div>

          </div>
        ))}

        {/* Add More Button */}
        {deals.length < 5 && (
          <button
            onClick={addDeal}
            className="w-full border-2 border-dashed 
            border-gray-300 dark:border-gray-600 
            rounded-2xl py-4 text-gray-500 
            dark:text-gray-400 font-medium
            hover:border-blue-400 hover:text-blue-500 
            transition mb-4 bg-white dark:bg-gray-800"
          >
            + Add Another Deal ({deals.length}/5)
          </button>
        )}

        {/* Message */}
        {message && (
          <div className={`rounded-xl p-4 mb-4 text-sm 
          font-medium text-center border
          ${message.includes('✅')
            ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800'
            : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800'
          }`}>
            {message}
          </div>
        )}

        {/* Publish Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-4 
          rounded-2xl font-bold text-lg 
          hover:bg-blue-700 transition 
          disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Publishing..." : "🚀 Publish Deals"}
        </button>

      </div>
    </div>
  )
}