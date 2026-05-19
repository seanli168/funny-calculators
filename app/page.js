'use client';
import { useState } from 'react';
import { dictionary } from './locales/dictionary'; // 引入字典

export default function Home() {
  // 1. 语言状态，默认是中文 'zh'
  const [lang, setLang] = useState('zh');
  const t = dictionary[lang]; // 自动获取当前语言的文字包

  const [salary, setSalary] = useState('10000');
  const [workHours, setWorkHours] = useState('8');
  const [fishMinutes, setFishMinutes] = useState('120');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const s = parseFloat(salary);
    const h = parseFloat(workHours);
    const f = parseFloat(fishMinutes);

    if (!s || !h || isNaN(f)) {
      alert(t.alertEmpty);
      return;
    }

    const workingDays = 21.75;
    const totalHoursPerMonth = workingDays * h;
    const nominalHourlyRate = s / totalHoursPerMonth;

    const fishHoursPerDay = f / 60;
    const realWorkHoursPerDay = h - fishHoursPerDay;

    if (realWorkHoursPerDay <= 0) {
      alert(t.alertTooMuch);
      return;
    }

    const totalRealHoursPerMonth = workingDays * realWorkHoursPerDay;
    const realHourlyRate = s / totalRealHoursPerMonth;
    const yearlyFishMoney = nominalHourlyRate * fishHoursPerDay * workingDays * 12;

    const fishRatio = f / (h * 60);
    let evaluation = "";
    if (fishRatio < 0.1) evaluation = t.levels[0];
    else if (fishRatio < 0.25) evaluation = t.levels[1];
    else if (fishRatio < 0.4) evaluation = t.levels[2];
    else evaluation = t.levels[3];

    setResult({
      nominal: nominalHourlyRate.toFixed(1),
      real: realHourlyRate.toFixed(1),
      yearly: Math.round(yearlyFishMoney).toLocaleString(),
      evaluation: evaluation
    });
  };

  // 🚀 这里只有一个干净的 return
  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen flex flex-col items-center justify-between p-4">
      
      {/* 🚀 Google 结构化数据 (Schema.org) 完美注入 */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": lang === 'zh' ? "精致摸鱼计算器" : "Slackers' Salary Calculator",
            "description": lang === 'zh' ? "计算除去摸鱼时间后的真实震撼时薪，测测老板为你发呆付了多少钱。" : "Calculate your real hourly rate minus slacking time.",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "All",
            "browserRequirements": "Requires HTML5 support",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            }
          }),
        }}
      />
      
      {/* 头部导航 + 语言切换按钮 */}
      <header className="w-full max-w-md my-4 flex justify-between items-center px-2">
        <span className="font-extrabold text-xl text-indigo-600">🎉 FunnyCalc</span>
        
        {/* 切换语言按钮 */}
        <button 
          onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
          className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-xl shadow-sm hover:bg-gray-50 cursor-pointer font-medium flex items-center gap-1 transition"
        >
          🌐 {lang === 'zh' ? 'English' : '简体中文'}
        </button>
      </header>

      {/* 工具主体 */}
      <main className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-indigo-600 flex justify-center items-center gap-2">
            {t.title}
          </h1>
          <p className="text-sm text-gray-400 mt-1">{t.subtitle}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.salaryLabel}</label>
            <input type="number" value={salary} onChange={(e) => setSalary(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.hoursLabel}</label>
            <input type="number" value={workHours} onChange={(e) => setWorkHours(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.fishLabel}</label>
            <input type="number" value={fishMinutes} onChange={(e) => setFishMinutes(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm" />
          </div>

          <button onClick={calculate} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition duration-200 shadow-lg shadow-indigo-100 cursor-pointer text-sm">
            {t.btnText}
          </button>
        </div>

        {/* 结果展示 */}
        {result && (
          <div className="mt-6 pt-6 border-t border-gray-100 space-y-4">
            <div className="bg-indigo-50 rounded-xl p-4">
              <span className="text-xs font-bold text-indigo-500 uppercase tracking-wide">{t.resultTitle}</span>
              <div className="mt-2 text-gray-700 space-y-2 text-sm">
                <p>{t.nominalRate} <span className="font-bold text-gray-900">{result.nominal}</span> {t.unitHour}</p>
                <p>{t.realRate} <span className="font-bold text-emerald-600 text-lg">{result.real}</span> {t.unitHour}</p>
                <p>{t.bossSponsor} <span className="font-bold text-amber-600">{result.yearly}</span> {t.unitYear}</p>
              </div>
            </div>
            <div className="border-2 border-dashed border-indigo-200 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-400">{t.levelTitle}</p>
              <p className="text-xl font-black text-indigo-600 mt-1">{result.evaluation}</p>
            </div>
          </div>
        )}
      </main>

      {/* SEO 文本区域 */}
      <section className="w-full max-w-md my-6 p-4 text-xs text-gray-400 leading-relaxed bg-white rounded-2xl shadow-sm border border-gray-100">
        <h2 className="font-bold text-gray-700 mb-1">{t.aboutTitle}</h2>
        <p className="mb-2">{t.aboutText}</p>
        <h3 className="font-bold text-gray-700 mb-1">{t.faqTitle}</h3>
        <p><strong>{t.faqQ}</strong><br />{t.faqA}</p>
      </section>

    </div>
  );
}