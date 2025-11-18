const Card = ({ children, className = '', hover = true }) => {
  return (
    <div
      className={`bg-tattoo-gray rounded-lg border border-tattoo-light-gray overflow-hidden transition-all duration-300 ${
        hover
          ? 'hover:border-tattoo-gold hover:shadow-lg hover:shadow-tattoo-gold/20 hover:-translate-y-1'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card

