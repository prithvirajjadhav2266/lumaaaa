import React, { useRef } from 'react'
import { motion } from 'framer-motion'
import QRCode from 'qrcode'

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

interface DigitalTicketProps {
  ticket: Ticket
  onClose: () => void
}

const DigitalTicket: React.FC<DigitalTicketProps> = ({ ticket, onClose }) => {
  const qrCodeRef = useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    if (qrCodeRef.current) {
      const qrData = JSON.stringify({
        ticketId: ticket.ticketId,
        eventName: ticket.eventName,
        buyer: ticket.buyerWallet,
        txn: ticket.transactionId,
      })
      
      QRCode.toCanvas(qrCodeRef.current, qrData, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1e3a8a',
          light: '#ffffff',
        },
      })
    }
  }, [ticket])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, rotateY: -90 }}
        animate={{ scale: 1, rotateY: 0 }}
        exit={{ scale: 0.8, rotateY: 90 }}
        transition={{ type: 'spring', damping: 20 }}
        className="relative max-w-md w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ticket Design */}
        <div className="bg-gradient-to-br from-red-600 via-red-500 to-rose-500 rounded-3xl p-1 shadow-2xl">
          <div className="bg-white rounded-3xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-semibold">LUMA TICKETS</div>
                <div className="text-sm">🎫</div>
              </div>
              <h2 className="text-2xl font-bold">{ticket.eventName}</h2>
            </div>

            {/* Ticket Details */}
            <div className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-xs text-gray-500 mb-1">DATE</div>
                  <div className="font-semibold text-gray-800">
                    {new Date(ticket.eventDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">TIME</div>
                  <div className="font-semibold text-gray-800">
                    {new Date(ticket.eventDate).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs text-gray-500 mb-1">VENUE</div>
                  <div className="font-semibold text-gray-800">{ticket.venue}</div>
                </div>
              </div>

              {/* QR Code */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6 flex flex-col items-center">
                <canvas ref={qrCodeRef} className="mb-3"></canvas>
                <div className="text-xs text-gray-600 text-center">
                  Scan this QR code at the venue for entry
                </div>
              </div>

              {/* Ticket Info */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Ticket ID</span>
                  <span className="font-mono font-semibold text-blue-600">{ticket.ticketId}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Wallet Address</span>
                  <span className="font-mono text-xs text-gray-800">
                    {ticket.buyerWallet.slice(0, 6)}...{ticket.buyerWallet.slice(-4)}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                  <span className="text-gray-600">Transaction ID</span>
                  <span className="font-mono text-xs text-gray-800">
                    {ticket.transactionId.slice(0, 10)}...
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Purchase Date</span>
                  <span className="text-gray-800">
                    {new Date(ticket.purchaseDate).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Blockchain Badge */}
              <div className="mt-6 bg-red-50 rounded-xl p-4 flex items-center justify-center gap-2 border border-red-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-gray-700">
                  Verified on Algorand Blockchain
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-gray-600 hover:bg-gray-100 transition text-2xl"
        >
          ×
        </button>
      </motion.div>
    </motion.div>
  )
}

export default DigitalTicket
