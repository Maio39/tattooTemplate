// Configurazione immagini per il progetto
// Puoi sostituire questi URL con immagini locali nella cartella public/images
// Per immagini locali, usa: '/images/portfolio/nome-file.jpg'

export const heroImage = {
  url: '/images/portfolio/imgTattoo3.jpg',
  alt: 'Studio di tatuaggi artistico'
}

// Portfolio images - URL Unsplash ottimizzati per tatuaggi
export const portfolioImages = [
  {
    id: 1,
    title: 'Drago Orientale',
    mainImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format',
    extraImages: [
      'https://images.unsplash.com/photo-1605647540924-852290d6d19c?w=1200&q=85&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 2,
    title: 'Rosa e Spina',
    mainImage: '/images/portfolio/imgTattoo1.jpg',
    extraImages: [
      '/images/portfolio/imgTattoo2.jpg',
      '/images/portfolio/imgTattoo3.jpg'
    ]
  },
  {
    id: 3,
    title: 'Geometrico Mandala',
    mainImage: '/images/portfolio/imgTattoo2.jpg',
    extraImages: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1605647540924-852290d6d19c?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 4,
    title: 'Aquila Americana',
    mainImage: '/images/portfolio/imgTattoo4.jpg',
    extraImages: [
      'https://images.unsplash.com/photo-1605647540924-852290d6d19c?w=1200&q=85&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 5,
    title: 'Foresta Notturna',
    mainImage: '/images/portfolio/imgTattoo5.jpg',
    extraImages: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1605647540924-852290d6d19c?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 6,
    title: 'Serpente e Fiori',
    mainImage: '/images/portfolio/heroTattooColori.png',
    extraImages: [
      'https://images.unsplash.com/photo-1605647540924-852290d6d19c?w=1200&q=85&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 7,
    title: 'Tigre Realistica',
    mainImage: '/images/portfolio/imgTattoo2.jpg',
    extraImages: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 8,
    title: 'Fenice',
    mainImage: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format',
    extraImages: [
      'https://images.unsplash.com/photo-1605647540924-852290d6d19c?w=1200&q=85&fit=crop&auto=format'
    ]
  },
  {
    id: 9,
    title: 'Tribale Moderno',
    mainImage: '/images/portfolio/imgTattoo1.jpg',
    extraImages: [
      'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=1200&q=85&fit=crop&auto=format'
    ]
  }
]

// Service images - immagini per le card dei servizi
export const serviceImages = [
  '/images/portfolio/imgTattoo4.jpg',
  '/images/portfolio/imgTattoo3.jpg',
  '/images/portfolio/imgTattoo2.jpg',
  '/images/portfolio/imgTattoo1.jpg',
  '/images/portfolio/imgTattoo5.jpg',
  '/images/portfolio/heroTattooColori.png',
  '/images/portfolio/imgTattoo2.jpg',
  '/images/portfolio/imgTattoo1.jpg',
]

// Funzione helper per ottenere un'immagine locale se disponibile, altrimenti usa l'URL
export const getImageUrl = (imageName, fallbackUrl) => {
  // Se hai immagini locali in public/images, usa questa logica:
  // return `/images/${imageName}` || fallbackUrl
  return fallbackUrl
}

