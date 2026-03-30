function RatesTable({ rates, currencies }) {

  const details = {
    USD: { name: 'US Dollar',      flag: '🇺🇸', symbol: '$' },
    EUR: { name: 'Euro',           flag: '🇪🇺', symbol: '€' },
    GBP: { name: 'British Pound',  flag: '🇬🇧', symbol: '£' },
  };

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden">

      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-700 flex items-center gap-2">
        <span className="text-lg">📊</span>
        <h2 className="text-white font-bold text-lg">Exchange Rate Table</h2>
        <span className="ml-auto text-xs text-gray-500 bg-gray-800 px-3 py-1 rounded-full">
          PKR Base
        </span>
      </div>

      {/* Table */}
      <table className="w-full">
        <thead>
          <tr className="text-xs text-gray-400 uppercase tracking-wider border-b border-gray-800">
            <th className="px-6 py-3 text-left">Currency</th>
            <th className="px-6 py-3 text-left">Code</th>
            <th className="px-6 py-3 text-right">Rate (PKR)</th>
            <th className="px-6 py-3 text-right">1 PKR =</th>
          </tr>
        </thead>
        <tbody>
          {currencies.map((currency, index) => {
            const d = details[currency];
            const rate = rates[currency];
            const pkrValue = (1 / rate).toFixed(6);

            return (
              <tr
                key={currency}
                className={`border-b border-gray-800 hover:bg-gray-800 transition-colors ${
                  index % 2 === 0 ? 'bg-gray-900' : 'bg-gray-850'
                }`}
              >
                {/* Currency Name */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{d.flag}</span>
                    <div>
                      <div className="text-white font-semibold">{d.name}</div>
                      <div className="text-gray-500 text-xs">{d.symbol} symbol</div>
                    </div>
                  </div>
                </td>

                {/* Code Badge */}
                <td className="px-6 py-4">
                  <span className="bg-gray-700 text-gray-200 text-xs font-bold px-3 py-1 rounded-full">
                    {currency}
                  </span>
                </td>

                {/* Rate */}
                <td className="px-6 py-4 text-right">
                  <span className="text-yellow-400 font-extrabold text-xl">
                    ₨ {Number(rate).toLocaleString()}
                  </span>
                </td>

                {/* Inverse */}
                <td className="px-6 py-4 text-right">
                  <span className="text-gray-400 text-sm font-mono">
                    {pkrValue} {currency}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default RatesTable;