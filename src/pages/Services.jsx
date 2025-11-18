import Card from '../components/Card'
import { serviceImages } from '../data/images'

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Tatuaggi Piccoli',
      description:
        'Tatuaggi di piccole dimensioni, perfetti per chi si avvicina per la prima volta al mondo dei tatuaggi o vuole un design discreto.',
      price: 'Da €80',
      duration: '30-60 min',
      image: serviceImages[0],
    },
    {
      id: 2,
      title: 'Tatuaggi Medi',
      description:
        'Tatuaggi di media grandezza, ideali per braccia, gambe e altre aree del corpo. Design dettagliati e personalizzati.',
      price: 'Da €150',
      duration: '1-3 ore',
      image: serviceImages[1],
    },
    {
      id: 3,
      title: 'Tatuaggi Grandi',
      description:
        'Tatuaggi di grandi dimensioni, sleeve, back pieces e progetti complessi. Realizzati in più sessioni per garantire la massima qualità.',
      price: 'Da €300',
      duration: '3+ ore',
      image: serviceImages[2],
    },
    {
      id: 4,
      title: 'Cover-up',
      description:
        'Trasformazione di tatuaggi esistenti in nuove opere d\'arte. Esperienza specializzata nel nascondere e migliorare tatuaggi precedenti.',
      price: 'Su preventivo',
      duration: 'Variabile',
      image: serviceImages[3],
    },
    {
      id: 5,
      title: 'Consulenza e Design',
      description:
        'Sessione di consulenza gratuita per discutere le tue idee, creare un design personalizzato e pianificare il tuo tatuaggio perfetto.',
      price: 'Gratuita',
      duration: '30 min',
      image: serviceImages[4],
    },
    {
      id: 6,
      title: 'Ritocchi',
      description:
        'Servizio di ritocco per tatuaggi esistenti che necessitano di essere ravvivati o perfezionati nel tempo.',
      price: 'Da €50',
      duration: '30-60 min',
      image: serviceImages[5],
    },
  ]

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-display font-bold text-center mb-4 text-gradient">
          Servizi
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto font-body">
          Offro una gamma completa di servizi per soddisfare ogni esigenza. Ogni
          progetto è trattato con la massima cura e professionalità.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-tattoo-gold text-tattoo-dark px-3 py-1 rounded-full text-sm font-semibold">
                  {service.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-display font-semibold mb-3 text-tattoo-gold">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-4 font-body">
                  {service.description}
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <svg
                    className="w-4 h-4 mr-2"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {service.duration}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-tattoo-gray rounded-lg border border-tattoo-light-gray p-8">
          <h2 className="text-3xl font-display font-bold mb-6 text-center text-tattoo-gold">
            Informazioni Importanti
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-300">
                Preparazione
              </h3>
              <ul className="space-y-2 text-gray-400 font-body">
                <li>• Idratare la pelle nei giorni precedenti</li>
                <li>• Evitare alcol 24 ore prima</li>
                <li>• Mangiare prima della sessione</li>
                <li>• Portare un documento d'identità</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-3 text-gray-300">
                Dopo il Tatuaggio
              </h3>
              <ul className="space-y-2 text-gray-400 font-body">
                <li>• Seguire le istruzioni per la cura</li>
                <li>• Mantenere pulita e idratata l'area</li>
                <li>• Evitare esposizione al sole</li>
                <li>• Contattarmi per qualsiasi dubbio</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Services

