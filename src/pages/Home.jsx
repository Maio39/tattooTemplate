import { Link } from 'react-router-dom'
import { heroImage } from '../data/images'

const Home = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: `url('${heroImage.url}')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-tattoo-dark/60 via-tattoo-dark/80 to-tattoo-dark" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-gradient">
            Arte sulla Pelle
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-4 font-body">
            Benvenuto nel mio studio di tatuaggi
          </p>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto font-body">
            Trasformo le tue idee in opere d'arte permanenti. Ogni tatuaggio è
            unico, realizzato con passione e attenzione ai dettagli. Esplora il
            mio portfolio e prenota la tua consulenza gratuita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/calendario"
              className="px-8 py-4 bg-tattoo-gold text-tattoo-dark font-semibold rounded-lg hover:bg-tattoo-gold/90 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-tattoo-gold/30"
            >
              Prenota un Appuntamento
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 border-2 border-tattoo-gold text-tattoo-gold font-semibold rounded-lg hover:bg-tattoo-gold hover:text-tattoo-dark transition-all duration-300 transform hover:scale-105"
            >
              Vedi Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-center mb-12 text-gradient">
            Perché Scegliere Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Esperienza',
                description:
                  'Oltre 10 anni di esperienza nel settore, con migliaia di tatuaggi realizzati.',
                icon: '✨',
              },
              {
                title: 'Igiene e Sicurezza',
                description:
                  'Ambiente sterile e attrezzature monouso per garantire la massima sicurezza.',
                icon: '🛡️',
              },
              {
                title: 'Design Personalizzato',
                description:
                  'Ogni tatuaggio è progettato su misura per te, riflettendo la tua personalità.',
                icon: '🎨',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-tattoo-gray p-8 rounded-lg border border-tattoo-light-gray hover:border-tattoo-gold transition-all duration-300 text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-display font-semibold mb-3 text-tattoo-gold">
                  {feature.title}
                </h3>
                <p className="text-gray-400 font-body">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

