import { useWallet } from '@txnlab/use-wallet-react'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ConnectWallet from './components/ConnectWallet'
import DashboardSelector from './components/DashboardSelector'
import HostDashboard from './components/HostDashboard'
import UserDashboard from './components/UserDashboard'
import TransactionLedger from './components/TransactionLedger'

interface HomeProps {}

type DashboardType = 'none' | 'user' | 'host'

const Home: React.FC<HomeProps> = () => {
  const [openWalletModal, setOpenWalletModal] = useState<boolean>(false)
  const [selectedDashboard, setSelectedDashboard] = useState<DashboardType>('none')
  const [showLedger, setShowLedger] = useState<boolean>(false)
  const { activeAddress } = useWallet()

  const toggleWalletModal = () => {
    setOpenWalletModal(!openWalletModal)
  }

  const handleSelectDashboard = (dashboard: 'user' | 'host') => {
    setSelectedDashboard(dashboard)
  }

  const handleBackToDashboardSelector = () => {
    setSelectedDashboard('none')
  }

  // Landing page when wallet is not connected
  if (!activeAddress) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-rose-500 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [90, 0, 90],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="text-8xl mb-8"
            >
              🎫
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-7xl font-black text-white mb-6 drop-shadow-2xl"
            >
              Luma Tickets
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-2xl text-white/90 mb-12 font-light"
            >
              Decentralized Event Ticketing on Algorand
              <br />
              <span className="text-lg">Transparent • Secure • On-Chain</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 }}
              className="space-y-4"
            >
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleWalletModal}
                className="px-12 py-5 bg-white text-red-600 rounded-full font-bold text-xl shadow-2xl hover:bg-gray-100 transition"
              >
                Connect Wallet to Get Started
              </motion.button>

              <div className="flex gap-8 justify-center mt-12 text-white/80">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-2xl">✓</span>
                  <span>NFT-Based Tickets</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-2xl">✓</span>
                  <span>Instant Payments</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 }}
                  className="flex items-center gap-2"
                >
                  <span className="text-2xl">✓</span>
                  <span>Zero Fraud</span>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <ConnectWallet openModal={openWalletModal} closeModal={toggleWalletModal} />
      </div>
    )
  }

  // Dashboard selector or specific dashboard
  return (
    <div className="relative">
      {/* Floating Action Buttons */}
      <div className="fixed top-4 right-4 z-50 flex gap-3">
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowLedger(true)}
          className="px-4 py-2 bg-white text-red-600 rounded-full shadow-xl font-semibold hover:bg-gray-100 transition flex items-center gap-2 border border-red-200"
        >
          📊 Ledger
        </motion.button>
        
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleWalletModal}
          className="px-4 py-2 bg-white text-red-600 rounded-full shadow-xl font-semibold hover:bg-gray-100 transition border border-red-200"
        >
          {activeAddress.slice(0, 6)}...{activeAddress.slice(-4)}
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {selectedDashboard === 'none' && (
          <DashboardSelector onSelectDashboard={handleSelectDashboard} />
        )}
        {selectedDashboard === 'host' && (
          <HostDashboard onBack={handleBackToDashboardSelector} />
        )}
        {selectedDashboard === 'user' && (
          <UserDashboard onBack={handleBackToDashboardSelector} />
        )}
      </AnimatePresence>

      <ConnectWallet openModal={openWalletModal} closeModal={toggleWalletModal} />
      
      {showLedger && <TransactionLedger onClose={() => setShowLedger(false)} />}
    </div>
  )
}

export default Home
