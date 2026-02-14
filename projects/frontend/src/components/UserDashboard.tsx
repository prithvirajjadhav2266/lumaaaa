import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWallet } from '@txnlab/use-wallet-react'
import { useSnackbar } from 'notistack'
import DigitalTicket from './DigitalTicket'

interface UserDashboardProps {
  onBack: () => void
}

interface Event {
  id: number
  name: string
  date: string
  venue: string
  ticketPrice: number
  totalSupply: number
  ticketsSold: number
  appId?: number
  assetId?: number
}

interface Ticket {
  id: string
  eventName: string
  eventDate: string
  venue: string
  ticketId: string
  buyerWallet: string
  transactionId: string
  purchaseDate: string
}

const UserDashboard: React.FC<UserDashboardProps> = ({ onBack }) => {
  const { activeAddress, signTransactions } = useWallet()
  const { enqueueSnackbar } = useSnackbar()
  
  const [events, setEvents] = useState<Event[]>([])
  const [myTickets, setMyTickets] = useState<Ticket[]>([])
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [showTickets, setShowTickets] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null)

  // Load events from localStorage
  useEffect(() => {
    const loadEvents = () => {
      const storedEvents = JSON.parse(localStorage.getItem('lumaEvents') || '[]')
      setEvents(storedEvents)
    }
    loadEvents()
    const interval = setInterval(loadEvents, 1000) // Refresh every second
    return () => clearInterval(interval)
  }, [])

  // Load my tickets
  useEffect(() => {
    const loadTickets = () => {
      const allTickets = JSON.parse(localStorage.getItem('lumaTickets') || '[]')
      const userTickets = allTickets.filter((t: Ticket) => t.buyerWallet === activeAddress)
      setMyTickets(userTickets)
    }
    loadTickets()
  }, [activeAddress])

  const handleBuyTicket = async (event: Event) => {
    if (!activeAddress) {
      enqueueSnackbar('Please connect your wallet first', { variant: 'error' })
      return
    }

    if (event.ticketsSold >= event.totalSupply) {
      enqueueSnackbar('Sorry, this event is sold out!', { variant: 'error' })
      return
    }

    // Simulate ticket purchase
    const newTicket: Ticket = {
      id: `${Date.now()}-${Math.random()}`,
      eventName: event.name,
      eventDate: event.date,
      venue: event.venue,
      ticketId: `TKT-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      buyerWallet: activeAddress,
      transactionId: `TXN-${Math.random().toString(36).substr(2, 16).toUpperCase()}`,
      purchaseDate: new Date().toISOString(),
    }

    // Update event tickets sold
    const updatedEvents = events.map((e) =>
      e.id === event.id ? { ...e, ticketsSold: e.ticketsSold + 1 } : e
    )
    setEvents(updatedEvents)
    localStorage.setItem('lumaEvents', JSON.stringify(updatedEvents))

    // Save ticket
    const allTickets = JSON.parse(localStorage.getItem('lumaTickets') || '[]')
    allTickets.push(newTicket)
    localStorage.setItem('lumaTickets', JSON.stringify(allTickets))
    setMyTickets([...myTickets, newTicket])

    enqueueSnackbar(`Successfully purchased ticket for ${event.name}!`, { variant: 'success' })
    setSelectedEvent(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button
            onClick={onBack}
            className="px-4 py-2 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition border border-red-200"
          >
            ← Back
          </button>
          <h1 className="text-4xl font-bold text-red-600">User Dashboard</h1>
          <button
            onClick={() => setShowTickets(!showTickets)}
            className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
          >
            🎫 My Tickets ({myTickets.length})
          </button>
        </div>

        {/* My Tickets View */}
        <AnimatePresence>
          {showTickets && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-3xl shadow-lg p-8 mb-8 border border-gray-200"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-800">My Digital Tickets</h2>
              {myTickets.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <div className="text-6xl mb-4">🎫</div>
                  <p className="text-xl">No tickets yet. Buy your first ticket!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myTickets.map((ticket) => (
                    <motion.div
                      key={ticket.id}
                      whileHover={{ scale: 1.05 }}
                      className="cursor-pointer"
                      onClick={() => setSelectedTicket(ticket)}
                    >
                      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-6 text-white shadow-xl">
                        <h3 className="text-xl font-bold mb-4">{ticket.eventName}</h3>
                        <div className="space-y-2 text-sm">
                          <div>📅 {new Date(ticket.eventDate).toLocaleDateString()}</div>
                          <div>📍 {ticket.venue}</div>
                          <div className="mt-4 pt-4 border-t border-white/30">
                            <div className="font-mono text-xs">{ticket.ticketId}</div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Digital Ticket Modal */}
        {selectedTicket && (
          <DigitalTicket ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
        )}

        {/* Available Events */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Available Events</h2>
          
          {events.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-6xl mb-4">🎪</div>
              <p className="text-xl">No events available yet. Check back later!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="bg-white rounded-2xl p-6 border-2 border-red-200 hover:border-red-400 shadow-lg transition"
                >
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{event.name}</h3>
                  <div className="space-y-3 text-gray-700 mb-6">
                    <div className="flex items-center">
                      <span className="text-xl mr-2">📅</span>
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <span className="text-xl mr-2">📍</span>
                      {event.venue}
                    </div>
                    <div className="flex items-center">
                      <span className="text-xl mr-2">💰</span>
                      <span className="font-bold text-green-600">{event.ticketPrice} ALGO</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-xl mr-2">🎫</span>
                      <span className={event.ticketsSold >= event.totalSupply ? 'text-red-600 font-bold' : ''}>
                        {event.totalSupply - event.ticketsSold} / {event.totalSupply} available
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setSelectedEvent(event)}
                    disabled={event.ticketsSold >= event.totalSupply}
                    className={`w-full py-3 rounded-xl font-bold text-white transition ${
                      event.ticketsSold >= event.totalSupply
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-red-600 hover:bg-red-700'
                    }`}
                  >
                    {event.ticketsSold >= event.totalSupply ? 'SOLD OUT' : 'Buy Ticket'}
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Confirmation Modal */}
        <AnimatePresence>
          {selectedEvent && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedEvent(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <h2 className="text-3xl font-bold mb-6 text-center text-red-600">
                  Confirm Purchase
                </h2>
                
                <div className="bg-red-50 rounded-2xl p-6 mb-6 border border-red-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{selectedEvent.name}</h3>
                  <div className="space-y-2 text-gray-700">
                    <div>📅 {new Date(selectedEvent.date).toLocaleDateString()}</div>
                    <div>📍 {selectedEvent.venue}</div>
                    <div className="pt-4 border-t border-red-200 mt-4">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-green-600">{selectedEvent.ticketPrice} ALGO</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => handleBuyTicket(selectedEvent)}
                    className="flex-1 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition"
                  >
                    Confirm & Pay
                  </button>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default UserDashboard
