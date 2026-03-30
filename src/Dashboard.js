import { useState, useEffect } from 'react';
import RatesTable from './RatesTable';

// Currencies jinhe hum PKR ke against show karenge
const CURRENCIES = ['USD', 'EUR', 'GBP'];

function Dashboard() {

  // ── State declarations ──
  const [rates,     setRates]     = useState(null);   // API se aya data
  const [loading,   setLoading]   = useState(true);   // fetch chal rahi hai?
  const [error,     setError]     = useState(null);   // koi error aaya?
  const [lastUpdate, setLastUpdate] = useState('');

  // ── useEffect — component mount hone ke baad EK BAAR chalega ──
  // dependency array [] ZAROORI hai — warna infinite loop!
  useEffect(() => {

    // Fetch function
    async function fetchRates() {
      try {
        // Free public API — no key required
        const response = await fetch(
          'https://api.exchangerate-api.com/v4/latest/PKR'
        );

        // Response check karo
        if (!response.ok) {
          throw new Error('API se data nahi aaya');
        }

        const data = await response.json();

        // PKR ke against rates nikalo
        // API PKR base deta hai, isliye hum ulta karenge: 1/rate
        const pkrRates = {};
        CURRENCIES.forEach(currency => {
          // 1 PKR = X currency → 1 currency = 1/X PKR
          pkrRates[currency] = (1 / data.rates[currency]).toFixed(2);
        });

        setRates(pkrRates);
        setLastUpdate(new Date().toLocaleTimeString());
        setLoading(false);

      } catch (err) {
        setError('Rates load nahi ho sake. Internet check karein.');
        setLoading(false);
      }
    }

    fetchRates();

  }, []); // ← YEH [] BHOOLNA MAT! Warna browser crash!

  // ── Render ──

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-6">💱</div>
          <h1 className="text-3xl font-bold text-yellow-400 animate-pulse">
            Fetching live rates...
          </h1>
          <p className="text-gray-400 mt-3">Connecting to exchange server</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="bg-red-900 border border-red-500 rounded-xl p-8 text-center max-w-md">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-red-300 mb-2">Connection Failed</h2>
          <p className="text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  // Success state — data show karo
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">

      {/* ── Header ── */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-4xl">🏦</span>
          <h1 className="text-4xl font-extrabold tracking-tight">
            FX <span className="text-yellow-400">Dashboard</span>
          </h1>
        </div>
        <p className="text-gray-400 text-sm ml-14">
          Live foreign exchange rates against Pakistani Rupee
        </p>
      </div>

      {/* ── Summary Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {CURRENCIES.map(currency => (
          <SummaryCard
            key={currency}
            currency={currency}
            rate={rates[currency]}
          />
        ))}
      </div>

      {/* ── Rates Table ── */}
      <RatesTable rates={rates} currencies={CURRENCIES} />

      {/* ── Footer ── */}
      <div className="mt-6 flex items-center gap-2 text-xs text-gray-500">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse inline-block" />
        Last updated: {lastUpdate} &nbsp;|&nbsp; Base currency: PKR &nbsp;|&nbsp; Source: exchangerate-api.com
      </div>

    </div>
  );
}

// ── Summary Card Component ──
function SummaryCard({ currency, rate }) {
  const config = {
    USD: { flag: '🇺🇸', color: 'from-green-900 to-green-950',  border: 'border-green-700', badge: 'bg-green-800 text-green-200' },
    EUR: { flag: '🇪🇺', color: 'from-blue-900 to-blue-950',   border: 'border-blue-700',  badge: 'bg-blue-800 text-blue-200'  },
    GBP: { flag: '🇬🇧', color: 'from-purple-900 to-purple-950', border: 'border-purple-700', badge: 'bg-purple-800 text-purple-200' },
  };

  const c = config[currency];

  return (
    <div className={`bg-gradient-to-br ${c.color} border ${c.border} rounded-2xl p-5`}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-3xl">{c.flag}</span>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${c.badge}`}>
          LIVE
        </span>
      </div>
      <div className="text-gray-300 text-sm font-medium mb-1">1 {currency}</div>
      <div className="text-white text-3xl font-extrabold">
        ₨ {Number(rate).toLocaleString()}
      </div>
      <div className="text-gray-400 text-xs mt-2">Pakistani Rupee</div>
    </div>
  );
}

export default Dashboard;