# Tattoo Studio - Sito Web

Sito web moderno per uno studio di tatuaggi realizzato con React, Vite e Tailwind CSS.

## Caratteristiche

- 🏠 **Home Page** con hero section e call-to-action
- 🎨 **Portfolio** con griglia di immagini e modale per i dettagli
- 💼 **Servizi** con card animate e descrizioni
- 📅 **Calendario** interattivo per prenotare appuntamenti
- 📧 **Contatti** con form e link ai social media
- 🎨 Design moderno e responsive con tema scuro elegante

## Tecnologie

- React 18
- Vite
- Tailwind CSS
- React Router DOM

## Installazione

1. Installa le dipendenze:
```bash
npm install
```

2. Avvia il server di sviluppo:
```bash
npm run dev
```

3. Apri il browser su `http://localhost:5173`

## Build per Produzione

```bash
npm run build
```

Il risultato sarà nella cartella `dist/`.

## Struttura del Progetto

```
tattooTemplate/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Modal.jsx
│   │   └── Card.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Services.jsx
│   │   ├── Calendar.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Personalizzazione

### Colori

I colori del tema possono essere modificati in `tailwind.config.js`:

- `tattoo-dark`: Colore di sfondo principale
- `tattoo-gray`: Colore delle card
- `tattoo-gold`: Colore di accento principale
- `tattoo-red`: Colore di accento secondario

### Dati Mock

I dati per portfolio, servizi e calendario sono definiti direttamente nei componenti. Puoi sostituirli con dati reali o integrarli con un backend.

### Immagini

Le immagini utilizzano placeholder da Unsplash. Puoi:

1. **Usare immagini locali**: Aggiungi le tue immagini in `public/images/` e modifica `src/data/images.js`
2. **Mantenere URL esterni**: Gli URL Unsplash sono già configurati e funzionanti
3. **Vedi `IMAGES_GUIDE.md`** per una guida completa su come trovare e aggiungere immagini

Tutte le immagini sono centralizzate in `src/data/images.js` per facilitare la gestione.

## Licenza

MIT

