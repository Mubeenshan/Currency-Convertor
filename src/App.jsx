import React, { useState } from "react";
import { countryList } from "./countryList";

const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const App = () => {
  const [fromCurr, setFromCurr] = useState("USD");
  const [toCurr, setToCurr] = useState("PKR");
  const [amount, setAmount] = useState(1);
  const [msg, setMsg] = useState("");

  const fetchExchangeRate = async () => {
    const url = `${BASE_URL}/${fromCurr.toLowerCase()}.json`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      const rate = data[fromCurr.toLowerCase()][toCurr.toLowerCase()];
      const result = (amount * rate).toFixed(2);
      setMsg(`${amount} ${fromCurr} = ${result} ${toCurr}`);
    } catch (error) {
      setMsg("Error fetching exchange rate");
    }
  };

  const updateFlagUrl = (code) => {
    const countryCode = countryList[code];
    return `https://flagsapi.com/${countryCode}/flat/64.png`;
  };

  const handleAmountChange = (e) => {
    const value = parseFloat(e.target.value);
    setAmount(value < 1 ? 1 : value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-center">
          <h1 className="text-3xl font-bold text-white tracking-wide">Currency Converter</h1>
          <p className="text-indigo-200 mt-2">Real-time exchange rates</p>
        </div>
        
        <div className="p-6">
          {/* Amount Input */}
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Amount</label>
            <div className="relative">
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={handleAmountChange}
                className="w-full p-4 text-lg border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all duration-300"
                placeholder="Enter amount"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                {fromCurr}
              </div>
            </div>
          </div>

          {/* Currency Selection */}
          <div className="space-y-4 mb-6">
            {/* From Currency */}
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 font-medium">From</span>
                <span className="text-sm text-gray-500">Currency</span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={updateFlagUrl(fromCurr)}
                  alt={`${fromCurr} flag`}
                  className="w-10 h-10 rounded-md border border-gray-200 shadow-sm"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/40x40?text=?';
                  }}
                />
                <select
                  name="from"
                  value={fromCurr}
                  onChange={(e) => setFromCurr(e.target.value)}
                  className="flex-1 bg-white border-2 border-gray-300 rounded-lg p-3 text-lg font-semibold focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  {Object.keys(countryList).sort().map((code) => (
                    <option key={code} value={code}>
                      {code} - {countryList[code]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button 
                onClick={() => {
                  setFromCurr(toCurr);
                  setToCurr(fromCurr);
                }}
                className="bg-indigo-100 hover:bg-indigo-200 text-indigo-700 p-2 rounded-full shadow-md transition-all duration-300 hover:scale-105"
                aria-label="Swap currencies"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </button>
            </div>

            {/* To Currency */}
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-600 font-medium">To</span>
                <span className="text-sm text-gray-500">Currency</span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src={updateFlagUrl(toCurr)}
                  alt={`${toCurr} flag`}
                  className="w-10 h-10 rounded-md border border-gray-200 shadow-sm"
                  onError={(e) => {
                    e.target.src = 'https://placehold.co/40x40?text=?';
                  }}
                />
                <select
                  name="to"
                  value={toCurr}
                  onChange={(e) => setToCurr(e.target.value)}
                  className="flex-1 bg-white border-2 border-gray-300 rounded-lg p-3 text-lg font-semibold focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                >
                  {Object.keys(countryList).sort().map((code) => (
                    <option key={code} value={code}>
                      {code} - {countryList[code]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Result Display */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-6 mb-6 text-center shadow-lg">
            <div className="text-white text-sm opacity-90 mb-1">Converted Amount</div>
            <div className="text-white text-2xl font-bold">
              {msg}
            </div>
          </div>

          {/* Convert Button */}
          <button
            onClick={fetchExchangeRate}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-semibold py-4 px-6 rounded-xl shadow-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-indigo-300 focus:ring-opacity-50"
          >
            Convert Currency
          </button>
        </div>
        
        {/* Footer */}
        <div className="bg-gray-50 p-4 text-center text-gray-500 text-sm border-t border-gray-200">
          Real-time exchange rates powered by Currency API
        </div>
      </div>
    </div>
  );
};

export default App;
