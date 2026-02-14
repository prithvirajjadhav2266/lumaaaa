import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWallet } from '@txnlab/use-wallet-react'
import algosdk from 'algosdk'
import { useSnackbar } from 'notistack'

interface HostDashboardProps {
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

const HostDashboard: React.FC<HostDashboardProps> = ({ onBack }) => {
  const { activeAddress, signTransactions } = useWallet()
  const { enqueueSnackbar } = useSnackbar()
  
  const [isRegistered, setIsRegistered] = useState(false)
  const [organizerType, setOrganizerType] = useState<'organization' | 'college' | 'individual'>('individual')
  const [organizerName, setOrganizerName] = useState('')
  const [showCreateEvent, setShowCreateEvent] = useState(false)
  const [events, setEvents] = useState<Event[]>([])

  // Event creation form state
  const [eventName, setEventName] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [venue, setVenue] = useState('')
  const [ticketPrice, setTicketPrice] = useState('')
  const [totalSupply, setTotalSupply] = useState('')

  const handleRegister = () => {
    if (!organizerName) {
      enqueueSnackbar('Please enter your name/organization name', { variant: 'error' })
      return
    }
    setIsRegistered(true)
    enqueueSnackbar('Successfully registered as event organizer!', { variant: 'success' })
  }

  const handleCreateEvent = async () => {
    if (!eventName || !eventDate || !venue || !ticketPrice || !totalSupply) {
      enqueueSnackbar('Please fill all fields', { variant: 'error' })
      return
    }

    const priceInAlgo = parseFloat(ticketPrice)
    if (priceInAlgo < 0.1) {
      enqueueSnackbar('Minimum ticket price is 0.1 ALGO to cover transaction fees', { variant: 'error' })
      return
    }

    // Create mock event (in production, this would deploy smart contract)
    const newEvent: Event = {
      id: Date.now(),
      name: eventName,
      date: eventDate,
      venue,
      ticketPrice: priceInAlgo,
      totalSupply: parseInt(totalSupply),
      ticketsSold: 0,
      appId: Math.floor(Math.random() * 1000000), // Mock app ID
      assetId: Math.floor(Math.random() * 1000000), // Mock asset ID
    }

    setEvents([...events, newEvent])
    
    // Store in localStorage to share with UserDashboard
    const existingEvents = JSON.parse(localStorage.getItem('lumaEvents') || '[]')
    existingEvents.push(newEvent)
    localStorage.setItem('lumaEvents', JSON.stringify(existingEvents))
    
    enqueueSnackbar('Event created successfully! It\'s now visible to users.', { variant: 'success' })
    
    // Reset form
    setEventName('')
    setEventDate('')
    setVenue('')
    setTicketPrice('')
    setTotalSupply('')
    setShowCreateEvent(false)
  }

  if (!isRegistered) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <button
          onClick={onBack}
          className="mb-4 px-4 py-2 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition border border-red-200"
        >
          ← Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-12 border border-gray-200"
        >
          <h1 className="text-4xl font-bold mb-8 text-center text-red-600">
            Register as Event Organizer
          </h1>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Organizer Type</label>
              <div className="grid grid-cols-3 gap-4">
                {(['individual', 'college', 'organization'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setOrganizerType(type)}
                    className={`p-4 rounded-xl border-2 transition ${
                      organizerType === type
                        ? 'border-red-600 bg-red-50'
                        : 'border-gray-200 hover:border-red-300'
                    }`}
                  >
                    <div className="text-2xl mb-2">
                      {type === 'individual' ? '👤' : type === 'college' ? '🎓' : '🏢'}
                    </div>
                    <div className="font-semibold capitalize">{type}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                {organizerType === 'individual' ? 'Your Name' : 'Organization/College Name'}
              </label>
              <input
                type="text"
                value={organizerName}
                onChange={(e) => setOrganizerName(e.target.value)}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-red-600 outline-none"
                placeholder="Enter name..."
              />
            </div>

            <div className="bg-red-50 p-4 rounded-xl">
              <p className="text-sm text-red-800">
                <strong>Connected Wallet:</strong> {activeAddress?.slice(0, 8)}...{activeAddress?.slice(-6)}
              </p>
            </div>

            <button
              onClick={handleRegister}
              className="w-full py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition"
            >
              Register as Organizer
            </button>
          </div>
        </motion.div>
      </div>
    )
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
          <h1 className="text-4xl font-bold text-red-600">Host Dashboard</h1>
          <div className="w-24"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="text-3xl mb-2">🎪</div>
            <div className="text-3xl font-bold text-red-600">{events.length}</div>
            <div className="text-gray-600">Total Events</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="text-3xl mb-2">🎫</div>
            <div className="text-3xl font-bold text-red-600">
              {events.reduce((sum: number, e: Event) => sum + e.ticketsSold, 0)}
            </div>
            <div className="text-gray-600">Tickets Sold</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
            <div className="text-3xl mb-2">💰</div>
            <div className="text-3xl font-bold text-green-600">
              {events.reduce((sum, e) => sum + e.ticketsSold * e.ticketPrice, 0).toFixed(2)} Ⱥ
            </div>
            <div className="text-gray-600">Total Revenue</div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Your Events</h2>
            <button
              onClick={() => setShowCreateEvent(!showCreateEvent)}
              className="px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
            >
              + Create New Event
            </button>
          </div>

          <AnimatePresence>
            {showCreateEvent && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-red-50 rounded-2xl p-6 mb-6 border border-red-200"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-800">Create New Event</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Event Name</label>
                    <input
                      type="text"
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-red-600 outline-none"
                      placeholder="e.g., Tech Conference 2026"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Event Date</label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-red-600 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Venue</label>
                    <input
                      type="text"
                      value={venue}
                      onChange={(e) => setVenue(e.target.value)}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-red-600 outline-none"
                      placeholder="e.g., Convention Center"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Ticket Price (ALGO) - Min: 0.1
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={ticketPrice}
                      onChange={(e) => setTicketPrice(e.target.value)}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-red-600 outline-none"
                      placeholder="e.g., 0.5"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-2">Total Ticket Supply</label>
                    <input
                      type="number"
                      min="1"
                      value={totalSupply}
                      onChange={(e) => setTotalSupply(e.target.value)}
                      className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-red-600 outline-none"
                      placeholder="e.g., 100"
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={handleCreateEvent}
                    className="flex-1 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
                  >
                    Create Event
                  </button>
                  <button
                    onClick={() => setShowCreateEvent(false)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            {events.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <div className="text-6xl mb-4">🎪</div>
                <p className="text-xl">No events yet. Create your first event!</p>
              </div>
            ) : (
              events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl p-6 border-2 border-red-200 hover:border-red-400 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{event.name}</h3>
                      <div className="grid grid-cols-2 gap-4 text-gray-700">
                        <div>📅 {event.date}</div>
                        <div>📍 {event.venue}</div>
                        <div>💰 {event.ticketPrice} ALGO/ticket</div>
                        <div>🎫 {event.ticketsSold}/{event.totalSupply} sold</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="bg-red-600 text-white px-4 py-2 rounded-lg mb-2">
                        <div className="text-xs">Revenue</div>
                        <div className="text-xl font-bold">{(event.ticketsSold * event.ticketPrice).toFixed(2)} Ⱥ</div>
                      </div>
                      <div className="text-xs text-gray-600">App ID: {event.appId}</div>
                      <div className="text-xs text-gray-600">Asset ID: {event.assetId}</div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HostDashboard
