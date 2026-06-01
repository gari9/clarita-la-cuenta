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
const CATEGORIES = ['Cena', 'Almuerzo', 'Salida', 'Super', 'Otros'];

const money = (n: number) =>
  n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function App() {
  const [amount, setAmount] = useState<string>('');
  const [people, setPeople] = useState<number>(1);
  const [tipPercentage, setTipPercentage] = useState<number>(10);
  const [category, setCategory] = useState<string>('Cena');
  const [history, setHistory] = useState<SavedAccount[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const numAmount = parseFloat(amount) || 0;
  const tipAmount = numAmount * (tipPercentage / 100);
  const totalAmount = numAmount + tipAmount;
  const perPersonAmount = totalAmount / (people || 1);

  const handleShareWhatsApp = () => {
    const msg =
      `*Clarita la cuenta*\n\n` +
      `Total: $${money(totalAmount)}\n` +
      `Personas: ${people}\n` +
      `Propina: ${tipPercentage}%\n\n` +
      `*Cada uno paga: $${money(perPersonAmount)}*\n\n` +
      `Categoria: ${category}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleSave = () => {
    if (numAmount <= 0) return;
    const acc: SavedAccount = {
      id: crypto.randomUUID(),
      amount: numAmount,
      tipPercentage,
      total: totalAmount,
      perPerson: perPersonAmount,
      people,
      category,
      date: new Date().toLocaleString('es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
    };
    const next = [acc, ...history];
    setHistory(next);
    localStorage.setItem('history', JSON.stringify(next));
    setAmount('');
  };

  const handleDelete = (id: string) => {
    const next = history.filter((h) => h.id !== id);
    setHistory(next);
    localStorage.setItem('history', JSON.stringify(next));
  };

  return (
    <div className="app">
      <div className="wrap">
        <header className="head">
          <div className="brand">
            <h1>Clarita <span className="accent">la cuenta</span></h1>
            <p>Dividi y comparti en segundos</p>
          </div>
          <span className="sig">dot<span className="dot">&bull;</span></span>
        </header>

        <main className="card">
          <div className="field">
            <label className="label">Monto total</label>
            <div className="amount-box">
              <span className="cur">$</span>
              <input
                className="amount-input"
                type="number"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
              />
            </div>
          </div>

          <div className="field">
            <label className="label">Propina ({tipPercentage}%)</label>
            <div className="chips">
              {TIP_OPTIONS.map((tip) => (
                <button
                  key={tip}
                  className={`chip${tipPercentage === tip ? ' on' : ''}`}
                  onClick={() => setTipPercentage(tip)}
                >
                  {tip}%
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label className="label">Personas</label>
            <div className="stepper">
              <button className="step-btn" onClick={() => setPeople((p) => Math.max(1, p - 1))} aria-label="Menos personas">&minus;</button>
              <div className="step-val">{people}<small>{people === 1 ? 'persona' : 'personas'}</small></div>
              <button className="step-btn" onClick={() => setPeople((p) => p + 1)} aria-label="Mas personas">+</button>
            </div>
          </div>

          <div className="field">
            <label className="label">Categoria</label>
            <div className="cats">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  className={`cat${category === cat ? ' on' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="result">
            <div className="per">
              <span className="lbl">Cada uno paga</span>
              <span className="val">${money(perPersonAmount)}</span>
            </div>
            <div className="sub">
              <div>Total con propina: <b>${money(totalAmount)}</b></div>
              <div>Propina: <b>${money(tipAmount)}</b></div>
            </div>

            <div className="actions">
              <button className="btn btn-primary" onClick={handleShareWhatsApp}>
                Compartir por WhatsApp
              </button>
              <button className="btn btn-icon" onClick={handleSave} aria-label="Guardar">&#9733;</button>
            </div>
          </div>
        </main>

        {history.length > 0 && (
          <section className="hist">
            <h2>Historial reciente</h2>
            {history.slice(0, 6).map((item) => (
              <div className="hrow" key={item.id}>
                <div>
                  <div className="cat-name">{item.category}</div>
                  <div className="date">{item.date} &middot; {item.people}p &middot; {item.tipPercentage}%</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="amt">
                    <div className="big">${money(item.perPerson)} c/u</div>
                    <div className="small">Total ${money(item.total)}</div>
                  </div>
                  <button className="del" onClick={() => handleDelete(item.id)} aria-label="Eliminar">&times;</button>
                </div>
              </div>
            ))}
          </section>
        )}

        <footer className="foot">
          Hecho por dot<span className="dot">&bull;</span> &middot; @dot.sfco
        </footer>
      </div>
    </div>
  )
}
