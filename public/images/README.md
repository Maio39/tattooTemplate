# Cartella Immagini

Questa cartella è destinata a contenere le immagini locali del progetto.

## Struttura Consigliata

```
public/images/
├── portfolio/
│   ├── tattoo-1.jpg
│   ├── tattoo-2.jpg
│   └── ...
├── services/
│   ├── service-1.jpg
│   ├── service-2.jpg
│   └── ...
└── hero/
    └── hero-background.jpg
```

## Come Usare le Immagini Locali

1. Aggiungi le tue immagini in questa cartella
2. Modifica il file `src/data/images.js` per usare i percorsi locali:

```javascript
// Esempio per immagini locali
export const portfolioImages = [
  {
    id: 1,
    title: 'Drago Orientale',
    mainImage: '/images/portfolio/tattoo-1.jpg',
    // ...
  }
]
```

3. Le immagini in `public/` sono accessibili direttamente con il percorso `/images/...`

## Note

- Le immagini devono essere ottimizzate per il web (formato JPG o WebP)
- Dimensioni consigliate:
  - Portfolio: 800x600px minimo
  - Servizi: 600x400px minimo
  - Hero: 1920x1080px minimo

