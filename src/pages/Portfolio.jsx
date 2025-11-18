import { useState } from 'react'
import Modal from '../components/Modal'
import Card from '../components/Card'
import { portfolioImages } from '../data/images'

const Portfolio = () => {
  const [selectedTattoo, setSelectedTattoo] = useState(null)

  // Dati mock per il portfolio con immagini dalla configurazione
  const tattoos = [
    {
      id: 1,
      title: 'Drago Orientale',
      image: portfolioImages[0].mainImage,
      description:
        'Tatuaggio realista di un drago orientale tradizionale, simbolo di potere e saggezza.',
      technique: 'Realismo',
      size: '25x15 cm',
      extraImages: portfolioImages[0].extraImages,
    },
    {
      id: 2,
      title: 'Rosa e Spina',
      image: portfolioImages[1].mainImage,
      description:
        'Design classico di rosa con spine, rappresentazione della bellezza e del dolore.',
      technique: 'Tradizionale',
      size: '12x8 cm',
      extraImages: portfolioImages[1].extraImages,
    },
    {
      id: 3,
      title: 'Geometrico Mandala',
      image: portfolioImages[2].mainImage,
      description:
        'Mandala geometrico intricato, simbolo di equilibrio e armonia spirituale.',
      technique: 'Geometrico',
      size: '18x18 cm',
      extraImages: portfolioImages[2].extraImages,
    },
    {
      id: 4,
      title: 'Aquila Americana',
      image: portfolioImages[3].mainImage,
      description:
        'Aquila stilizzata in stile old school, simbolo di libertà e forza.',
      technique: 'Old School',
      size: '20x15 cm',
      extraImages: portfolioImages[3].extraImages,
    },
    {
      id: 5,
      title: 'Foresta Notturna',
      image: portfolioImages[4].mainImage,
      description:
        'Paesaggio notturno di una foresta con alberi e luna, atmosfera mistica.',
      technique: 'Realismo',
      size: '30x20 cm',
      extraImages: portfolioImages[4].extraImages,
    },
    {
      id: 6,
      title: 'Serpente e Fiori',
      image: portfolioImages[5].mainImage,
      description:
        'Serpente avvolto tra fiori, combinazione di pericolo e bellezza.',
      technique: 'Neo-tradizionale',
      size: '22x12 cm',
      extraImages: portfolioImages[5].extraImages,
    },
    {
      id: 7,
      title: 'Tigre Realistica',
      image: portfolioImages[6].mainImage,
      description:
        'Ritratto dettagliato di una tigre in stile realista, simbolo di forza e coraggio.',
      technique: 'Realismo',
      size: '28x18 cm',
      extraImages: portfolioImages[6].extraImages,
    },
    {
      id: 8,
      title: 'Fenice',
      image: portfolioImages[7].mainImage,
      description:
        'Fenice stilizzata con fiamme, rappresentazione di rinascita e trasformazione.',
      technique: 'Neo-tradizionale',
      size: '24x16 cm',
      extraImages: portfolioImages[7].extraImages,
    },
    {
      id: 9,
      title: 'Tribale Moderno',
      image: portfolioImages[8].mainImage,
      description:
        'Design tribale moderno con linee fluide e pattern geometrici contemporanei.',
      technique: 'Tribale',
      size: '20x14 cm',
      extraImages: portfolioImages[8].extraImages,
    },
  ]

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-display font-bold text-center mb-4 text-gradient">
          Portfolio
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto font-body">
          Esplora la mia collezione di tatuaggi. Ogni pezzo racconta una storia
          unica.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tattoos.map((tattoo) => (
            <Card
              key={tattoo.id}
              className="cursor-pointer group"
              onClick={() => setSelectedTattoo(tattoo)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={tattoo.image}
                  alt={tattoo.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-display font-semibold text-white mb-1">
                      {tattoo.title}
                    </h3>
                    <p className="text-sm text-gray-300">{tattoo.technique}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={selectedTattoo !== null}
        onClose={() => setSelectedTattoo(null)}
      >
        {selectedTattoo && (
          <div className="p-6">
            <img
              src={selectedTattoo.image}
              alt={selectedTattoo.title}
              className="w-full h-96 object-cover rounded-lg mb-6"
            />
            <h2 className="text-3xl font-display font-bold mb-4 text-tattoo-gold">
              {selectedTattoo.title}
            </h2>
            <div className="space-y-4 mb-6">
              <div>
                <h3 className="text-lg font-semibold mb-2 text-gray-300">
                  Descrizione
                </h3>
                <p className="text-gray-400 font-body">
                  {selectedTattoo.description}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-300">
                    Tecnica
                  </h3>
                  <p className="text-tattoo-gold font-body">
                    {selectedTattoo.technique}
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-300">
                    Dimensioni
                  </h3>
                  <p className="text-tattoo-gold font-body">
                    {selectedTattoo.size}
                  </p>
                </div>
              </div>
            </div>
            {selectedTattoo.extraImages && selectedTattoo.extraImages.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-4 text-gray-300">
                  Foto Aggiuntive
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {selectedTattoo.extraImages.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${selectedTattoo.title} - ${idx + 1}`}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Portfolio

