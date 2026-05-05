import { useState, useEffect } from 'react'

interface SavedAccount {
  id: string;
  amount: number;
  tipPercentage: number;
  total: number;
  perPerson: number;
  people: number;
  category: string;
  date: string;
}

const TIP_OPTIONS = [0, 5, 10, 15, 20, 25];
const CATEGORIES = ['Cena', 'Almuerzo', 'Salida', 'Supermercado', 'Otros'];

export default function App() {
  const [amount, setAmount] = useState<string>('');
  const [people, setPeople] = useState<number>(1);
  const [tipPercentage, setTipPercentage] = useState<number>(10);
  const [category, setCategory] = useState<string>('Cena');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [history, setHistory] = useState<SavedAccount[]>([]);

  // Load theme and history
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
    const savedHistory = localStorage.getItem('history');
    if (savedHistory) setHistory(JSON.parse(savedHistory));
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    setIsDarkMode(newTheme);
    if (newTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const numAmount = parseFloat(amount) || 0;
  const tipAmount = numAmount * (tipPercentage / 100);
  const totalAmount = numAmount + tipAmount;
  const perPersonAmount = totalAmount / (people || 1);

  const handleShareWhatsApp = () => {
    const message = `*Clarita la cuenta* 🧾\n\nTotal: $${totalAmount.toFixed(2)}\nPersonas: ${people}\nPropina: ${tipPercentage}%\n\n*Cada uno debe: $${perPersonAmount.toFixed(2)}*\n\nCategoría: ${category}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleSave = () => {
    if (numAmount <= 0) return;
    const newAccount: SavedAccount = {
      id: crypto.randomUUID(),
      amount: numAmount,
      tipPercentage,
      total: totalAmount,
      perPerson: perPersonAmount,
      people,
      category,
      date: new Date().toLocaleString(),
    };
    const newHistory = [newAccount, ...history];
    setHistory(newHistory);
    localStorage.setItem('history', JSON.stringify(newHistory));
    setAmount('');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300 p-6 font-sans">
      <div className="max-w-md mx-auto space-y-8">
        {/* Header */}
        <header className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">Clarita la cuenta</h1>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white dark:bg-slate-800 shadow-md hover:scale-110 transition-transform"
          >
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </header>

        {/* Calculator Card */}
        <main className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-8 space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 opacity-70">Monto Total</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold opacity-40">$</span>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-4 bg-gray-50 dark:bg-slate-700/50 rounded-2xl text-3xl font-bold focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-4 opacity-70">Propina ({tipPercentage}%)</label>
            <div className="grid grid-cols-3 gap-3">
              {TIP_OPTIONS.map((tip) => (
                <button
                  key={tip}
                  onClick={() => setTipPercentage(tip)}
                  className={`py-3 rounded-xl font-bold transition-all ${
                    tipPercentage === tip 
                      ? 'bg-indigo-600 text-white scale-105' 
                      : 'bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  {tip}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2 opacity-70">Personas</label>
              <input 
                type="number" 
                min="1"
                value={people}
                onChange={(e) => setPeople(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700/50 rounded-xl font-bold text-xl outline-none"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2 opacity-70">Categoría</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-slate-700/50 rounded-xl font-bold outline-none appearance-none"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>

          {/* Results Area */}
          <div className="pt-6 border-t border-gray-100 dark:border-slate-700 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-lg opacity-70">Cada uno paga</span>
              <span className="text-4xl font-black text-indigo-600 dark:text-indigo-400">
                ${perPersonAmount.toFixed(2)}
              </span>
            </div>
            
            <div className="flex gap-3 pt-2">
              <button 
                onClick={handleShareWhatsApp}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-green-500/20 active:scale-95 transition-all"
              >
                Compartir 📱
              </button>
              <button 
                onClick={handleSave}
                className="px-6 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 py-4 rounded-2xl font-bold text-lg transition-all"
              >
                💾
              </button>
            </div>
          </div>
        </main>

        {/* History Area */}
        {history.length > 0 && (
          <section className="space-y-4 pb-10">
            <h2 className="text-xl font-bold opacity-80">Historial Reciente</h2>
            <div className="space-y-3">
              {history.slice(0, 5).map((item) => (
                <div key={item.id} className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-4 rounded-2xl flex justify-between items-center border border-white/20">
                  <div>
                    <p className="font-bold">{item.category}</p>
                    <p className="text-xs opacity-50">{item.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-indigo-600 dark:text-indigo-400">${item.perPerson.toFixed(2)} c/u</p>
                    <p className="text-xs opacity-50">Total: ${item.total.toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
