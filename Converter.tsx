
import React, { useState, useEffect } from 'react';
import { getFinancialInsight } from '../services/geminiService';

const SAR_TO_USD_RATE = 0.2666; // Current peg: 1 SAR = 0.2666... USD (3.75 SAR = 1 USD)

const Converter: React.FC = () => {
  const [sarAmount, setSarAmount] = useState<string>('100');
  const [usdAmount, setUsdAmount] = useState<string>('');
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const handleConvert = (val: string) => {
    setSarAmount(val);
    const numericVal = parseFloat(val);
    if (!isNaN(numericVal)) {
      setUsdAmount((numericVal * SAR_TO_USD_RATE).toFixed(2));
    } else {
      setUsdAmount('0.00');
    }
  };

  const fetchInsight = async () => {
    setLoadingInsight(true);
    const amount = parseFloat(sarAmount) || 0;
    const result = await getFinancialInsight(amount, 'ريال سعودي', 'دولار أمريكي');
    setInsight(result || "");
    setLoadingInsight(false);
  };

  useEffect(() => {
    handleConvert('100');
  }, []);

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-fadeIn">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-gray-900">محول العملات السريع</h1>
        <p className="text-gray-500">سعر الصرف الحالي: 1 ريال سعودي = 0.267 دولار تقريباً</p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* SAR Input */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 px-1">الريال السعودي (SAR)</label>
            <div className="relative group">
              <input
                type="number"
                value={sarAmount}
                onChange={(e) => handleConvert(e.target.value)}
                className="w-full pl-4 pr-12 py-4 bg-gray-50 border-2 border-transparent focus:border-emerald-500 focus:bg-white rounded-2xl outline-none transition-all text-xl font-bold"
                placeholder="0.00"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">SR</span>
            </div>
          </div>

          {/* Icon in between (Mobile: vertical, Desktop: horizontal) */}
          <div className="flex justify-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
              <svg className="w-6 h-6 rotate-90 md:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
          </div>

          {/* USD Output */}
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 px-1">الدولار الأمريكي (USD)</label>
            <div className="relative group">
              <input
                type="text"
                value={usdAmount}
                readOnly
                className="w-full pl-4 pr-12 py-4 bg-emerald-50 border-2 border-emerald-100 rounded-2xl outline-none text-xl font-bold text-emerald-700"
                placeholder="0.00"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500 font-medium">$</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-100">
          <button
            onClick={fetchInsight}
            disabled={loadingInsight}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-l from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-emerald-200 disabled:opacity-50"
          >
            {loadingInsight ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span>احصل على نصيحة مالية ذكية</span>
              </>
            )}
          </button>

          {insight && (
            <div className="mt-6 p-4 bg-emerald-50 rounded-2xl border border-emerald-100 animate-slideUp">
              <div className="flex gap-3">
                <div className="mt-1">
                  <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-emerald-800 leading-relaxed text-sm font-medium">{insight}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Converter;
