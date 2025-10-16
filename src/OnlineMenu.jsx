import React, { useMemo, useState, useEffect } from "react";

// Lightweight inline "icons" to avoid external deps in preview
const Search = (p)=> <span {...p}>🔎</span>;
const Filter = (p)=> <span {...p}>🧰</span>;
const Leaf = (p)=> <span {...p}>🌿</span>;
const Flame = (p)=> <span {...p}>🌶️</span>;
const UtensilsCrossed = (p)=> <span {...p}>🍽️</span>;
const Pizza = (p)=> <span {...p}>🍕</span>;
const CupSoda = (p)=> <span {...p}>🥤</span>;
const Coffee = (p)=> <span {...p}>☕</span>;
const Info = (p)=> <span {...p}>ℹ️</span>;

/**
 * Online‑Speisekarte – MVP (Live‑Edit via /public/menu.json)
 * Tech: React + Tailwind (no external icons)
 * Branding (Wasserski Paderborn): Cream #FAF5EB, Yellow #FAF087, Aqua #B4E1DC, Teal #006487
 *
 * 👉 SO EDITIERST DU LIVE (ohne Code):
 *    1) Öffne die Datei /public/menu.json im Repo (GitHub Web → Edit → Commit)
 *    2) Preise, Namen, Beschreibungen & img‑Pfade dort anpassen
 *    3) Bilder nach /public/images/menu/ hochladen
 *    4) Deploy triggert automatisch → Seite lädt frisches JSON (cache: no‑store)
 */

const THEME = {
  cream: "#FAF5EB",
  yellow: "#FAF087",
  aqua: "#B4E1DC",
  teal: "#006487",
};

// --- Default-Daten (Fallback, falls menu.json fehlt) ---
const DEFAULT_MENU_DATA = [
  { id: "burger-classic", name: "Burger", desc: "125g Rindfleisch im Sesam‑Bun, Rucola, Tomate, Gurke, Zwiebeln, Curryketchup & Burgersauce", price: 8.5, category: "Burger", tags: [], img: "/images/menu/burger-classic.jpg" },
  { id: "cheese-burger", name: "Cheese‑Burger", desc: "125g Rindfleisch mit Cheddar im Sesam‑Bun, Rucola, Tomate, Gurke, Zwiebeln, Curryketchup & Burgersauce", price: 9.0, category: "Burger", tags: [], img: "/images/menu/cheese-burger.jpg" },
  { id: "chili-cheese-burger", name: "Chili‑Cheese‑Burger", desc: "125g Rindfleisch, Cheddar, Jalapeños & Chili‑Cheese‑Sauce", price: 9.5, category: "Burger", tags: ["spicy"], img: "/images/menu/chili-cheese-burger.jpg" },
  { id: "bbq-burger", name: "BBQ‑Burger", desc: "125g Rindfleisch, Cheddar, Bacon & BBQ‑Sauce", price: 9.5, category: "Burger", tags: [], img: "/images/menu/bbq-burger.jpg" },
  { id: "chicken-burger", name: "Chicken‑Burger", desc: "90g Hähnchenbrustfilet (Flake‑Panade) im Sesam‑Bun, Rucola, Tomate, Gurke, Curryketchup & Mayo", price: 9.5, category: "Burger", tags: [], img: "/images/menu/chicken-burger.jpg" },
  { id: "pizza-margherita", name: "Steinofenpizza Margherita", desc: "Tomatensauce & Mozzarella", price: 9.0, category: "Steinofenpizza", tags: ["veg"], img: "/images/menu/pizza-margherita.jpg" },
  { id: "pizza-salami", name: "Steinofenpizza Salami", desc: "Tomatensauce, Salami & Mozzarella", price: 10.0, category: "Steinofenpizza", tags: [], img: "/images/menu/pizza-salami.jpg" },
  { id: "pizza-parma-rucola", name: "Steinofenpizza Parma Rucola", desc: "Tomatensauce, Mozzarella, Rucola, Parma Schinken, Balsamico & Parmesan", price: 10.5, category: "Steinofenpizza", tags: [], img: "/images/menu/pizza-parma.jpg" },
  { id: "pizza-tonno", name: "Steinofenpizza Tonno", desc: "Tomatensauce, Thunfisch, Zwiebel & Mozzarella", price: 10.0, category: "Steinofenpizza", tags: [], img: "/images/menu/pizza-tonno.jpg" },
  { id: "pizza-bbq-pollo", name: "Steinofenpizza BBQ Pollo", desc: "Tomatensauce, Hähnchenbrust, rote Zwiebeln, BBQ‑Sauce & Mozzarella", price: 10.0, category: "Steinofenpizza", tags: [], img: "/images/menu/pizza-bbq-pollo.jpg" },
  { id: "pommes", name: "Pommes", desc: "Goldgelb & knusprig", price: 3.8, category: "Snacks", tags: ["veg"], img: "/images/menu/pommes.jpg" },
  { id: "pommes-spezial", name: "Pommes Spezial", desc: "Mayo & Ketchup mit Zwiebeln", price: 4.0, category: "Snacks", tags: ["veg"], img: "/images/menu/pommes-spezial.jpg" },
  { id: "pommes-chili-cheese", name: "Chili‑Cheese Pommes", desc: "Überbacken mit Käse, Jalapeños & Chili‑Cheese‑Sauce", price: 5.2, category: "Snacks", tags: ["spicy"], img: "/images/menu/pommes-chili.jpg" },
  { id: "mozzarella-sticks", name: "Mozzarella Sticks (6)", desc: "Gebackene Käse‑Sticks & Sweet Chili Sauce", price: 5.2, category: "Snacks", tags: ["veg"], img: "/images/menu/mozzarella-sticks.jpg" },
  { id: "chili-cheese-nuggets", name: "Chili‑Cheese‑Nuggets", desc: "Backteig mit grünen Jalapeños & Käse, dazu Sweet Chili Sauce", price: 5.2, category: "Snacks", tags: ["spicy", "veg"], img: "/images/menu/chili-cheese-nuggets.jpg" },
  { id: "bratwurst", name: "Bratwurst", desc: "Mit Senf & Brot", price: 6.2, category: "Snacks", tags: [], img: "/images/menu/bratwurst.jpg" },
  { id: "currywurst", name: "Currywurst", desc: "Curryketchup, Currypulver & Brot", price: 4.0, category: "Snacks", tags: [], img: "/images/menu/currywurst.jpg" },
  { id: "chicken-fingers", name: "Chicken Fingers (5)", desc: "Knusprige Hähnchenfilets in Panade & Curryketchup", price: 7.5, category: "Snacks", tags: [], img: "/images/menu/chicken-fingers.jpg" },
  { id: "coke-033", name: "Coca‑Cola 0,33 l", desc: "Kalt & prickelnd", price: 3.6, category: "Getränke", tags: [], img: "/images/menu/coke.jpg" },
  { id: "water-025", name: "Wasser 0,25 l (Classic/Still)", desc: "Erfrischend", price: 2.8, category: "Getränke", tags: [], img: "/images/menu/water.jpg" },
  { id: "water-075", name: "Wasser 0,75 l (Classic/Still)", desc: "Zum Teilen", price: 5.8, category: "Getränke", tags: [], img: "/images/menu/water-075.jpg" },
  { id: "espresso", name: "Espresso", desc: "Kurz & kräftig", price: 2.2, category: "Heißgetränke", tags: [], img: "/images/menu/espresso.jpg" },
  { id: "cappuccino", name: "Cappuccino", desc: "Mit Milchschaum", price: 3.8, category: "Heißgetränke", tags: [], img: "/images/menu/cappuccino.jpg" },
  { id: "latte-macchiato", name: "Latte Macchiato", desc: "Mild & cremig", price: 4.2, category: "Heißgetränke", tags: [], img: "/images/menu/latte.jpg" },
  { id: "eiskaffee", name: "Eiskaffee", desc: "Vanilleeis, Kaffee, Sahne", price: 6.0, category: "Eis & Shakes", tags: [], img: "/images/menu/eiskaffee.jpg" },
  { id: "eisschokolade", name: "Eisschokolade", desc: "Vanilleeis, Schokolade, Sahne", price: 6.0, category: "Eis & Shakes", tags: [], img: "/images/menu/eisschokolade.jpg" },
  { id: "milkshake", name: "Milkshake (Vanille/Schoko/Erdbeere)", desc: "Eis, Milch, Sahne", price: 6.0, category: "Eis & Shakes", tags: [], img: "/images/menu/milkshake.jpg" },
];

const CATEGORIES = [
  { key: "Alle", icon: UtensilsCrossed },
  { key: "Burger", icon: UtensilsCrossed },
  { key: "Steinofenpizza", icon: Pizza },
  { key: "Snacks", icon: UtensilsCrossed },
  { key: "Getränke", icon: CupSoda },
  { key: "Heißgetränke", icon: Coffee },
  { key: "Eis & Shakes", icon: Coffee },
];

const TAG_LABELS = {
  veg: { label: "Vegetarisch", icon: Leaf },
  spicy: { label: "Scharf", icon: Flame },
};

function clsx(...parts) { return parts.filter(Boolean).join(" "); }
function moneyEUR(n) { return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n); }

// --- Validierung & Testfälle ---
function validateMenu(arr) {
  let ok = true;
  const catSet = new Set(CATEGORIES.map(c => c.key));
  const allowedTags = new Set(Object.keys(TAG_LABELS));
  if (!Array.isArray(arr)) { console.warn('menu.json ist kein Array'); return false; }
  arr.forEach((x, i) => {
    const p1 = typeof x.id === 'string' && x.id.length > 0;
    const p2 = typeof x.name === 'string';
    const p3 = typeof x.desc === 'string';
    const p4 = typeof x.price === 'number' && x.price >= 0;
    const p5 = typeof x.category === 'string' && catSet.has(x.category);
    const p6 = Array.isArray(x.tags) && x.tags.every(t => allowedTags.has(t));
    const p7 = typeof x.img === 'string';
    const pass = p1 && p2 && p3 && p4 && p5 && p6 && p7;
    console.assert(pass, `Ungültiger Menüeintrag an Position ${i}: ${x?.id || 'unbekannt'}`);
    if (!pass) ok = false;
  });
  console.assert(moneyEUR(9.5).includes("€"), 'moneyEUR sollte ein Euro-Zeichen enthalten');
  return ok;
}

export default function OnlineMenu() {
  const [data, setData] = useState(DEFAULT_MENU_DATA);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [onlyVeg, setOnlyVeg] = useState(false);
  const [onlySpicy, setOnlySpicy] = useState(false);
  const [showAllergenNote, setShowAllergenNote] = useState(false);

  // menu.json live laden (kein Cache) – fällt still auf DEFAULT zurück
  useEffect(() => {
    fetch('/menu.json', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(json => {
        if (json && validateMenu(json)) setData(json);
      })
      .catch(() => {/* still bleiben, wir nutzen Fallback */});
  }, []);

  // Persist der letzten Auswahl (UX Nettigkeit)
  useEffect(() => {
    const saved = localStorage.getItem("menuFilters");
    if (saved) {
      try {
        const s = JSON.parse(saved);
        if (s.activeCategory) setActiveCategory(s.activeCategory);
        if (typeof s.onlyVeg === "boolean") setOnlyVeg(s.onlyVeg);
        if (typeof s.onlySpicy === "boolean") setOnlySpicy(s.onlySpicy);
      } catch {}
    }
  }, []);
  useEffect(() => {
    localStorage.setItem("menuFilters", JSON.stringify({ activeCategory, onlyVeg, onlySpicy }));
  }, [activeCategory, onlyVeg, onlySpicy]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((item) => {
      const inCat = activeCategory === "Alle" || item.category === activeCategory;
      const qHit = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      const vegHit = !onlyVeg || item.tags.includes("veg");
      const spicyHit = !onlySpicy || item.tags.includes("spicy");
      return inCat && qHit && vegHit && spicyHit;
    });
  }, [query, activeCategory, onlyVeg, onlySpicy, data]);

  // Gruppenbildung nach Kategorie (für "Alle")
  const grouped = useMemo(() => {
    const byCat = new Map();
    for (const item of results) {
      const k = item.category;
      if (!byCat.has(k)) byCat.set(k, []);
      byCat.get(k).push(item);
    }
    return Array.from(byCat.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [results]);

  return (
    <div style={{ fontFamily: 'Causten Round, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif', background: THEME.cream }} className="min-h-screen text-slate-800">
      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b border-white/40">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full" style={{ background: THEME.teal }} aria-hidden />
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-bold tracking-tight" style={{ color: THEME.teal }}>Wasserski Paderborn – Bistro Speisekarte</h1>
            <p className="text-xs sm:text-sm text-slate-600">Frisch. Sommerlich. Direkt am See.</p>
          </div>
          <button onClick={() => setShowAllergenNote(true)} aria-label="Allergenhinweis öffnen" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium border border-slate-300 hover:bg-white shadow-sm">
            <Info className="w-4 h-4" /> Allergene
          </button>
        </div>

        {/* Suche + Filter */}
        <div className="mx-auto max-w-6xl px-4 pb-3">
          <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
            <label className="flex-1 relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden />
              <input aria-label="Suche in der Speisekarte" className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-300 bg-white/80 focus:outline-none focus:ring-2 focus:ring-[var(--teal)]" style={{ '--teal': THEME.teal }} placeholder="Suche nach Gericht, Zutat…" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="flex gap-2">
              <ToggleChip active={onlyVeg} onClick={() => setOnlyVeg((v) => !v)} icon={Leaf} label="Vegetarisch" />
              <ToggleChip active={onlySpicy} onClick={() => setOnlySpicy((v) => !v)} icon={Flame} label="Scharf" />
            </div>
          </div>
        </div>

        {/* Kategorien */}
        <nav className="border-t border-white/60">
          <div className="mx-auto max-w-6xl px-2">
            <div className="flex gap-2 overflow-x-auto py-2 hide-scrollbar">
              {CATEGORIES.map(({ key, icon: Icon }) => (
                <button key={key} onClick={() => setActiveCategory(key)} className={clsx("flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm border", activeCategory === key ? "bg-white text-slate-900 border-slate-300 shadow" : "bg-white/60 text-slate-700 border-transparent hover:bg-white")} aria-pressed={activeCategory === key}>
                  <Icon className="w-4 h-4" /> {key}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        {activeCategory !== "Alle" ? (
          <Section title={activeCategory}><CardGrid items={results} /></Section>
        ) : (
          grouped.map(([cat, items]) => (
            <Section key={cat} title={cat}><CardGrid items={items} /></Section>
          ))
        )}
      </main>

      {/* Sticky CTA Footer */}
      <footer className="sticky bottom-3 z-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg border border-white/60 px-4 py-3 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <p className="text-sm">👋 Lust auf mehr am See? <span className="font-medium">Jetzt reservieren oder online bestellen.</span></p>
            <div className="flex gap-2">
              <a href="#reservieren" className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-semibold" style={{ background: THEME.teal, color: "white" }}>Tisch reservieren</a>
              <a href="#bestellen" className="inline-flex items-center justify-center rounded-xl px-4 py-2 font-semibold border" style={{ borderColor: THEME.teal, color: THEME.teal }}>Jetzt bestellen</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Allergen Hinweis Modal */}
      {showAllergenNote && (
        <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4 bg-black/30" role="dialog" aria-modal>
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6">
            <h2 className="text-lg font-bold mb-2" style={{ color: THEME.teal }}>Allergene & Zusatzstoffe</h2>
            <p className="text-sm text-slate-700 mb-4">Sie erhalten bei unseren Servicemitarbeiter:innen eine Informationsliste über verwendete Allergene und Zusatzstoffe in unseren Speisen. Sprechen Sie uns gern an.</p>
            <div className="flex justify-end"><button onClick={() => setShowAllergenNote(false)} className="rounded-xl px-4 py-2 border border-slate-300 hover:bg-slate-50">Schließen</button></div>
          </div>
        </div>
      )}

      <style>{`
        /* hide horizontal scrollbar for category row */
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mb-8">
      <div className="flex items-baseline justify-between mb-3">
        <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function CardGrid({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <article key={item.id} className="group rounded-2xl bg-white border border-white/70 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
          <div className="aspect-[3/2] bg-slate-100 overflow-hidden">
            <img src={item.img} alt={item.name} className="w-full h-full object-cover" loading="lazy" onError={(e)=>{e.currentTarget.style.opacity=0; e.currentTarget.parentElement.style.background='#eee';}} />
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-semibold text-base leading-tight">{item.name}</h3>
              <span className="shrink-0 rounded-full px-2 py-0.5 text-sm font-semibold bg-white border border-slate-200">{moneyEUR(item.price)}</span>
            </div>
            <p className="mt-1 text-sm text-slate-600 min-h-[2.5rem]">{item.desc}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">{item.tags.map((t) => (<TagBadge key={t} type={t} />))}</div>
            <button className="mt-4 inline-flex items-center justify-center w-full rounded-xl px-3 py-2 text-sm font-semibold border border-slate-300 hover:bg-slate-50" aria-label={`${item.name} auswählen`}>Auswählen</button>
          </div>
        </article>
      ))}
    </div>
  );
}

function TagBadge({ type }) {
  const Meta = TAG_LABELS[type];
  const Icon = Meta.icon;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 text-xs">
      <Icon className="w-3.5 h-3.5" aria-hidden /> {Meta.label}
    </span>
  );
}

function ToggleChip({ active, onClick, icon: Icon, label }) {
  return (
    <button onClick={onClick} className={clsx("inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm border", active ? "bg-white text-slate-900 border-slate-300 shadow" : "bg-white/60 text-slate-700 border-transparent hover:bg-white")} aria-pressed={active}>
      <Filter className="w-4 h-4" /> <Icon className="w-4 h-4" /> {label}
    </button>
  );
}

// Initiale Tests für Default-Daten (damit Build bricht nicht, nur Console-Warnungen)
try { validateMenu(DEFAULT_MENU_DATA); } catch(e) { console.warn('Default-Daten-Prüfung fehlgeschlagen', e); }