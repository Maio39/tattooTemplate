# Guida alle Immagini

## Risorse per Trovare Immagini di Tatuaggi

### Servizi Gratuiti (con attribuzione)

1. **Unsplash** (https://unsplash.com)
   - Cerca: "tattoo", "tattoo art", "tattoo studio"
   - Licenza: Gratuita, attribuzione opzionale
   - Qualità: Alta

2. **Pexels** (https://pexels.com)
   - Cerca: "tattoo", "tattoo artist"
   - Licenza: Gratuita
   - Qualità: Alta

3. **Pixabay** (https://pixabay.com)
   - Cerca: "tattoo", "tattoo design"
   - Licenza: Gratuita
   - Qualità: Variabile

### Come Sostituire le Immagini

1. **Scarica le immagini** dai servizi sopra
2. **Salva in `public/images/`** seguendo la struttura consigliata
3. **Modifica `src/data/images.js`** per usare i percorsi locali

### Esempio di Modifica

```javascript
// Prima (URL esterno)
mainImage: 'https://images.unsplash.com/...'

// Dopo (immagine locale)
mainImage: '/images/portfolio/drago-orientale.jpg'
```

### Dimensioni Consigliate

- **Portfolio**: 1200x800px (aspect ratio 3:2)
- **Servizi**: 800x600px (aspect ratio 4:3)
- **Hero Background**: 1920x1080px (16:9)
- **Formato**: JPG (qualità 80-85%) o WebP

### Ottimizzazione

Prima di aggiungere le immagini, ottimizzale con:
- **TinyPNG** (https://tinypng.com)
- **Squoosh** (https://squoosh.app)
- **ImageOptim** (Mac)

Questo ridurrà i tempi di caricamento del sito.

