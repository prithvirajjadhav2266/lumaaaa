import React from 'react'
import { motion } from 'framer-motion'

interface DashboardSelectorProps {
  onSelectDashboard: (dashboard: 'user' | 'host') => void
}

const DashboardSelector: React.FC<DashboardSelectorProps> = ({ onSelectDashboard }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-rose-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-3xl shadow-2xl p-12 max-w-4xl w-full"
      >
        <motion.h1
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-5xl font-bold text-center mb-4 text-red-600"
        >
          Welcome to Luma Tickets
        </motion.h1>
        <p className="text-center text-gray-600 mb-12 text-lg">Choose your dashboard to continue</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer"
            onClick={() => onSelectDashboard('user')}
          >
            <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-8 text-white shadow-xl h-full">
              <div className="text-6xl mb-4 text-center">🎫</div>
              <h2 className="text-3xl font-bold mb-4 text-center">User Dashboard</h2>
              <p className="text-center text-blue-100 mb-6">
                Browse events, purchase tickets, and manage your digital tickets
              </p>
              <ul className="space-y-2 text-red-50">
                <li className="flex items-center">
                  <span className="mr-2">✓</span> View all events
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Buy tickets with ALGO
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Digital ticket wallet
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Transaction history
                </li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05, y: -10 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer"
            onClick={() => onSelectDashboard('host')}
          >
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 text-white shadow-xl h-full">
              <div className="text-6xl mb-4 text-center">🎪</div>
              <h2 className="text-3xl font-bold mb-4 text-center">Host Dashboard</h2>
              <p className="text-center text-gray-300 mb-6">
                Create and manage events, sell tickets on-chain
              </p>
              <ul className="space-y-2 text-gray-200">
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Register as organizer
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Create events
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Set ticket prices
                </li>
                <li className="flex items-center">
                  <span className="mr-2">✓</span> Track sales & revenue
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default DashboardSelector
