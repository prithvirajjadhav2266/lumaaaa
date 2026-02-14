import { useWallet, Wallet, WalletId } from '@txnlab/use-wallet-react'
import { motion, AnimatePresence } from 'framer-motion'
import Account from './Account'

interface ConnectWalletInterface {
  openModal: boolean
  closeModal: () => void
}

const ConnectWallet = ({ openModal, closeModal }: ConnectWalletInterface) => {
  const { wallets, activeAddress } = useWallet()

  const isKmd = (wallet: Wallet) => wallet.id === WalletId.KMD

  return (
    <AnimatePresence>
      {openModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
          onClick={closeModal}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
            animate={{ scale: 1, opacity: 1, rotateY: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotateY: 90 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-bold text-3xl mb-6 text-center text-red-600">
                {activeAddress ? 'Wallet Connected' : 'Connect Your Wallet'}
              </h3>
            </motion.div>

            <div className="space-y-4 mb-6">
              {activeAddress && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.3 }}
                >
                  <Account />
                  <div className="divider"></div>
                </motion.div>
              )}

              {!activeAddress &&
                wallets?.map((wallet, index) => (
                  <motion.button
                    key={`provider-${wallet.id}`}
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                    data-test-id={`${wallet.id}-connect`}
                    className="w-full flex items-center gap-4 p-4 border-2 border-red-200 rounded-xl hover:border-red-400 hover:bg-red-50 transition"
                    onClick={() => {
                      return wallet.connect()
                    }}
                  >
                    {!isKmd(wallet) && (
                      <motion.img
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.5 }}
                        alt={`wallet_icon_${wallet.id}`}
                        src={wallet.metadata.icon}
                        className="w-10 h-10 object-contain"
                      />
                    )}
                    <span className="font-semibold text-lg">
                      {isKmd(wallet) ? 'LocalNet Wallet' : wallet.metadata.name}
                    </span>
                  </motion.button>
                ))}
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-test-id="close-wallet-modal"
                className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
                onClick={() => {
                  closeModal()
                }}
              >
                Close
              </motion.button>
              {activeAddress && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
                  data-test-id="logout"
                  onClick={async () => {
                    if (wallets) {
                      const activeWallet = wallets.find((w) => w.isActive)
                      if (activeWallet) {
                        await activeWallet.disconnect()
                      } else {
                        localStorage.removeItem('@txnlab/use-wallet:v3')
                        window.location.reload()
                      }
                    }
                  }}
                >
                  Logout
                </motion.button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
export default ConnectWallet
