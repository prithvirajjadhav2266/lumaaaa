import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface Transaction {
  id: string
  type: 'ticket_purchase' | 'event_creation'
  eventName: string
  buyer?: string
  seller?: string
  amount: number
  timestamp: string
  transactionId: string
}

interface TransactionLedgerProps {
  onClose: () => void
}

const TransactionLedger: React.FC<TransactionLedgerProps> = ({ onClose }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filter, setFilter] = useState<'all' | 'purchases' | 'events'>('all')

  useEffect(() => {
    // Load transactions from tickets and events
    const tickets = JSON.parse(localStorage.getItem('lumaTickets') || '[]')
    const events = JSON.parse(localStorage.getItem('lumaEvents') || '[]')

    const txns: Transaction[] = []

    // Add ticket purchase transactions
    tickets.forEach((ticket: any) => {
      const event = events.find((e: any) => e.name === ticket.eventName)
      if (event) {
        txns.push({
          id: ticket.id,
          type: 'ticket_purchase',
          eventName: ticket.eventName,
          buyer: ticket.buyerWallet,
          amount: event.ticketPrice,
          timestamp: ticket.purchaseDate,
          transactionId: ticket.transactionId,
        })
      }
    })

    // Sort by timestamp
    txns.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

    setTransactions(txns)
  }, [])

  const filteredTransactions = transactions.filter((txn) => {
    if (filter === 'all') return true
    if (filter === 'purchases') return txn.type === 'ticket_purchase'
    if (filter === 'events') return txn.type === 'event_creation'
    return true
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="bg-white rounded-3xl p-8 max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-red-600">
            Transaction Ledger
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition text-2xl"
          >
            ×
          </button>
        </div>

        <div className="mb-6">
          <div className="flex gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-xl font-semibold transition ${
                filter === 'all'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              All Transactions
            </button>
            <button
              onClick={() => setFilter('purchases')}
              className={`px-6 py-2 rounded-xl font-semibold transition ${
                filter === 'purchases'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Ticket Purchases
            </button>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 max-h-[60vh] overflow-y-auto">
          {filteredTransactions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-xl">No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredTransactions.map((txn, index) => (
                <motion.div
                  key={txn.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-xl p-5 border-2 border-gray-100 hover:border-red-200 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          txn.type === 'ticket_purchase'
                            ? 'bg-red-100 text-red-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {txn.type === 'ticket_purchase' ? '🎫' : '🎪'}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-800 text-lg">{txn.eventName}</h3>
                          <div className="text-sm text-gray-500">
                            {new Date(txn.timestamp).toLocaleString()}
                          </div>
                        </div>
                      </div>
                      
                      <div className="ml-13 space-y-1 text-sm">
                        {txn.buyer && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-600">Buyer:</span>
                            <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                              {txn.buyer.slice(0, 8)}...{txn.buyer.slice(-6)}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600">Transaction ID:</span>
                          <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                            {txn.transactionId}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        {txn.amount} Ⱥ
                      </div>
                      <div className={`mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                        txn.type === 'ticket_purchase'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>>
                        {txn.type === 'ticket_purchase' ? 'Purchase' : 'Event Created'}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 bg-red-50 rounded-xl p-4 flex items-center justify-center gap-2 border border-red-200">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-semibold text-gray-700">
            All transactions are recorded on Algorand Blockchain
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default TransactionLedger
