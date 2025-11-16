# 🌀 Vibe Coding Portal

Portale web segreto e altamente animato per corsi di vibe coding. Un'esperienza immersiva che comunica innovazione attraverso animazioni cinematiche e design futuristico.

## ✨ Caratteristiche

- **Design Dark Futuristico**: Palette scura con accenti neon (cyan, magenta, violet)
- **Animazioni Avanzate**: Powered by Framer Motion con micro-interazioni fluide
- **Background Dinamico**: Canvas animato con particelle e gradienti fluidi
- **Responsive**: Perfettamente adattato a desktop, tablet e mobile
- **Atmosfera Criptica**: Testi minimal ed evocativi, focus sull'esperienza visiva

## 🛠 Stack Tecnologico

- **React 18** - Framework UI
- **Vite** - Build tool veloce
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Libreria animazioni
- **Canvas API** - Background animato con particelle

## 📦 Installazione

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev

# Build per produzione
npm run build

# Preview della build
npm run preview
```

## 🎨 Struttura Componenti

```
src/
├── components/
│   ├── AnimatedBackground.jsx  # Canvas con particelle e gradienti animati
│   ├── Navbar.jsx              # Navigazione minimal
│   ├── Hero.jsx                # Sezione hero con CTA
│   ├── Manifesto.jsx           # Mantra criptici del vibe coding
│   ├── Glimpses.jsx            # Frammenti animati di potenziale
│   ├── CoursesGate.jsx         # I tre percorsi formativi
│   └── FinalGate.jsx           # Form di contatto con animazioni
├── App.jsx                     # Componente principale
├── main.jsx                    # Entry point
└── index.css                   # Stili globali e Tailwind
```

## 🎯 Sezioni del Sito

1. **Hero** - Portale iniziale misterioso con forte impatto visivo
2. **Manifesto** - 6 mantra criptici che definiscono il vibe coding
3. **Glimpses** - Frammenti animati che mostrano il potenziale
4. **Percorsi** - 3 livelli formativi (Signal, Pulse, Overdrive)
5. **Il Gate** - Form di contatto con animazioni di conferma

## 🎨 Personalizzazione

### Modificare i Colori

I colori neon sono definiti in `tailwind.config.js`:

```javascript
colors: {
  'neon-cyan': '#00f0ff',
  'neon-magenta': '#ff00ff',
  'neon-violet': '#8b00ff',
  'neon-lime': '#ccff00',
}
```

### Aggiungere/Modificare Corsi

Modifica l'array `courses` in `src/components/CoursesGate.jsx`:

```javascript
const courses = [
  {
    code: 'SIGNAL',
    level: 'Iniziazione',
    points: [...],
    color: 'from-neon-cyan/20 to-transparent',
    accentColor: 'neon-cyan',
  },
  // Aggiungi qui nuovi corsi
]
```

### Modificare i Mantra

Modifica l'array `mantras` in `src/components/Manifesto.jsx`:

```javascript
const mantras = [
  'Il codice non è solo logica, è ritmo.',
  // Aggiungi qui nuovi mantra
]
```

## 🚀 Deployment

### Vercel (Consigliato)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Carica la cartella dist/
```

### GitHub Pages

```bash
npm run build
# Configura GitHub Pages per servire dalla cartella dist/
```

## 📝 Note

- Il form è solo front-end. Per raccogliere dati reali, integra un backend o servizi come Formspree, EmailJS, o Netlify Forms
- Le animazioni sono ottimizzate ma potrebbero rallentare su dispositivi molto datati
- I colori `text-{color}` e `bg-{color}` personalizzati potrebbero non funzionare con purge CSS. Usa sempre le classi predefinite di Tailwind o aggiungi safelist

## 🎭 Filosofia del Design

Questo sito è pensato per essere **un'esperienza**, non solo un contenitore di informazioni. L'approccio è:

- **Misterioso**: Non svela tutto subito
- **Cinematico**: Ogni sezione è una scena
- **Interattivo**: Ogni elemento risponde all'utente
- **Immersivo**: Le animazioni raccontano più delle parole

---

**Vibe Coding Lab** © 2025 - _Non è un corso. È un ingresso._
