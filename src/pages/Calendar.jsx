import { useState } from 'react'
import Card from '../components/Card'

const Calendar = () => {
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [appointments, setAppointments] = useState({})

  // Genera date per il prossimo mese
  const generateDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 30; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push(date)
    }
    return dates
  }

  const dates = generateDates()

  // Fasce orarie disponibili
  const timeSlots = [
    '09:00',
    '10:00',
    '11:00',
    '12:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
    '18:00',
  ]

  // Simula appuntamenti già prenotati (dati mock)
  const bookedSlots = {
    '2024-01-15': ['10:00', '14:00'],
    '2024-01-16': ['09:00', '11:00', '15:00'],
    '2024-01-20': ['10:00', '12:00', '16:00'],
  }

  const formatDate = (date) => {
    return date.toISOString().split('T')[0]
  }

  const formatDateDisplay = (date) => {
    return date.toLocaleDateString('it-IT', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
  }

  const isDateAvailable = (date) => {
    const dateStr = formatDate(date)
    const booked = bookedSlots[dateStr] || []
    return booked.length < timeSlots.length
  }

  const isTimeSlotAvailable = (date, time) => {
    const dateStr = formatDate(date)
    const booked = bookedSlots[dateStr] || []
    return !booked.includes(time)
  }

  const handleBooking = () => {
    if (selectedDate && selectedTime) {
      const dateStr = formatDate(selectedDate)
      const newAppointments = { ...appointments }
      if (!newAppointments[dateStr]) {
        newAppointments[dateStr] = []
      }
      newAppointments[dateStr].push(selectedTime)
      setAppointments(newAppointments)
      alert(
        `Appuntamento prenotato per ${formatDateDisplay(selectedDate)} alle ${selectedTime}`
      )
      setSelectedDate(null)
      setSelectedTime(null)
    }
  }

  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-display font-bold text-center mb-4 text-gradient">
          Calendario
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto font-body">
          Seleziona una data e un orario per prenotare il tuo appuntamento.
          Consulta la disponibilità in tempo reale.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calendario */}
          <Card>
            <div className="p-6">
              <h2 className="text-2xl font-display font-semibold mb-6 text-tattoo-gold">
                Seleziona Data
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {dates.map((date) => {
                  const dateStr = formatDate(date)
                  const isSelected = selectedDate && formatDate(selectedDate) === dateStr
                  const available = isDateAvailable(date)

                  return (
                    <button
                      key={dateStr}
                      onClick={() => available && setSelectedDate(date)}
                      disabled={!available}
                      className={`p-3 rounded-lg border transition-all duration-200 text-sm ${
                        isSelected
                          ? 'bg-tattoo-gold text-tattoo-dark border-tattoo-gold'
                          : available
                          ? 'bg-tattoo-light-gray border-tattoo-light-gray hover:border-tattoo-gold hover:bg-tattoo-gray text-white'
                          : 'bg-tattoo-dark border-tattoo-light-gray text-gray-600 cursor-not-allowed opacity-50'
                      }`}
                    >
                      <div className="font-semibold">
                        {date.toLocaleDateString('it-IT', { day: 'numeric' })}
                      </div>
                      <div className="text-xs mt-1">
                        {date.toLocaleDateString('it-IT', { month: 'short' })}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </Card>

          {/* Selezione Orario */}
          <Card>
            <div className="p-6">
              <h2 className="text-2xl font-display font-semibold mb-6 text-tattoo-gold">
                Seleziona Orario
              </h2>
              {selectedDate ? (
                <>
                  <p className="text-gray-400 mb-4 font-body">
                    {formatDateDisplay(selectedDate)}
                  </p>
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map((time) => {
                      const available = isTimeSlotAvailable(selectedDate, time)
                      const isSelected = selectedTime === time

                      return (
                        <button
                          key={time}
                          onClick={() => available && setSelectedTime(time)}
                          disabled={!available}
                          className={`p-3 rounded-lg border transition-all duration-200 ${
                            isSelected
                              ? 'bg-tattoo-gold text-tattoo-dark border-tattoo-gold'
                              : available
                              ? 'bg-tattoo-light-gray border-tattoo-light-gray hover:border-tattoo-gold hover:bg-tattoo-gray text-white'
                              : 'bg-tattoo-dark border-tattoo-light-gray text-gray-600 cursor-not-allowed opacity-50'
                          }`}
                        >
                          {time}
                        </button>
                      )
                    })}
                  </div>
                  {selectedTime && (
                    <button
                      onClick={handleBooking}
                      className="mt-6 w-full px-6 py-3 bg-tattoo-gold text-tattoo-dark font-semibold rounded-lg hover:bg-tattoo-gold/90 transition-all duration-300"
                    >
                      Conferma Prenotazione
                    </button>
                  )}
                </>
              ) : (
                <p className="text-gray-500 text-center py-8 font-body">
                  Seleziona prima una data
                </p>
              )}
            </div>
          </Card>
        </div>

        {/* Info */}
        <Card className="mt-8">
          <div className="p-6">
            <h2 className="text-2xl font-display font-semibold mb-4 text-tattoo-gold">
              Informazioni
            </h2>
            <div className="space-y-2 text-gray-400 font-body">
              <p>• Le prenotazioni sono confermate via email</p>
              <p>• Si prega di arrivare 10 minuti prima dell'appuntamento</p>
              <p>• Per cancellazioni, contattare almeno 24 ore prima</p>
              <p>• La prima consulenza è gratuita</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Calendar

