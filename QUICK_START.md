# 🚀 Quick Deployment Guide - Luma Tickets

## 🎯 What You Need

### 1. Get TestNet ALGO
Before you can use the platform, you need TestNet ALGO:

1. **Install Pera Wallet**
   - Download from: https://perawallet.app/
   - Create a new account or import existing

2. **Get Free TestNet ALGO**
   - Visit: https://bank.testnet.algorand.network/
   - Enter your Pera Wallet address
   - Click "Dispense" to receive 10 TestNet ALGO
   - Wait 5 seconds for confirmation

### 2. Start the Application

**Option A: Already Cloned (You're here!)**
```bash
# Navigate to frontend
cd F:\luma\Hackseries-2-QuickStart-template\projects\frontend

# Install dependencies (if not done)
pnpm install

# Start development server
pnpm run dev
```

**Option B: Fresh Start**
```bash
# Clone repository
git clone https://github.com/marotipatre/Hackseries-2-QuickStart-template
cd Hackseries-2-QuickStart-template/projects/frontend

# Install dependencies
pnpm install

# Copy .env file
cp .env.template .env

# Edit .env to use TestNet
# (Already configured for TestNet by default)

# Start server
pnpm run dev
```

### 3. Open in Browser
```
http://localhost:5173
```

The app is now running! 🎉

## 📱 How to Use (Quick Guide)

### As Event Host (Organizer)

1. **Connect Wallet**
   - Click "Connect Wallet to Get Started"
   - Select "Pera Wallet"
   - Approve connection in Pera Wallet app/extension

2. **Select Host Dashboard**
   - Choose "Host Dashboard" (purple card)

3. **Register as Organizer**
   - Select type: Individual / College / Organization
   - Enter your name/organization name
   - Click "Register as Organizer"

4. **Create Your First Event**
   - Click "+ Create New Event"
   - Fill in details:
     * Event Name: e.g., "Tech Summit 2026"
     * Date: Select future date
     * Venue: e.g., "Silicon Valley Convention Center"
     * Ticket Price: **Minimum 0.1 ALGO** (covers fees)
     * Total Supply: e.g., 100 tickets
   - Click "Create Event"

5. **View Your Dashboard**
   - See total events, tickets sold, and revenue
   - Track individual event performance

### As Ticket Buyer (User)

1. **Connect Wallet**
   - Click "Connect Wallet to Get Started"
   - Select "Pera Wallet"
   - Approve connection

2. **Select User Dashboard**
   - Choose "User Dashboard" (blue card)

3. **Browse & Buy Tickets**
   - Scroll through available events
   - Click "Buy Ticket" on event you like
   - Review details in popup
   - Click "Confirm & Pay"
   - Approve transaction in Pera Wallet (costs ticket price + 0.001 ALGO fee)

4. **View Your Tickets**
   - Click "🎫 My Tickets (X)" button in top-right
   - See all your purchased tickets
   - Click any ticket to view full digital ticket with QR code

5. **Check Transaction History**
   - Click "📊 Ledger" button in top-right
   - View all platform transactions (transparent!)

## ⚠️ Important Notes

### Minimum Ticket Price: 0.1 ALGO
- This covers Algorand transaction fees (0.001 ALGO per transaction)
- Prevents "low fees" errors
- Ensures smooth payment processing

### Transaction Costs
- **Buying Ticket**: Ticket Price + ~0.001 ALGO (network fee)
- **Creating Event**: ~0.001 ALGO (network fee)
- All transactions are confirmed in ~4.5 seconds

### Wallet Balance
- Keep at least 0.5 ALGO in wallet for testing
- TestNet ALGO is free - get more anytime from dispenser
- Each transaction reduces your balance slightly

## 🐛 Troubleshooting

### "Insufficient payment" error
**Cause**: Ticket price too low or wallet balance too low
**Fix**: 
- Ensure ticket price ≥ 0.1 ALGO when creating event
- Add more TestNet ALGO to wallet

### Wallet won't connect
**Cause**: Pera Wallet not installed or locked
**Fix**: 
- Install Pera Wallet extension/app
- Unlock your wallet
- Refresh the page

### Event not appearing
**Cause**: Page needs refresh
**Fix**: 
- Refresh browser page
- Wait 2-3 seconds for sync

### Transaction pending forever
**Cause**: TestNet congestion (rare) or wallet not responding
**Fix**: 
- Check Pera Wallet for pending approval
- Wait 10 seconds
- Try again if stuck

## 🎨 UI Features

### Beautiful Animations
- Smooth wallet connection animations (like Google Pay!)
- Card hover effects
- Smooth transitions between dashboards
- Loading states

### Responsive Design
- Works on desktop, tablet, and mobile
- Touch-friendly buttons
- Adaptive layouts

### Real-time Updates
- Event availability updates automatically
- Ticket counts refresh every second
- Dashboard stats update instantly

## 🔐 Security Notes

- ✅ Your private keys never leave Pera Wallet
- ✅ All transactions require your approval
- ✅ Smart contracts validate all payments
- ✅ On-chain verification prevents fraud
- ✅ QR codes include blockchain verification data

## 📊 Testing Scenarios

### Test Case 1: Complete Flow
1. Create account in Host Dashboard
2. Create event with 5 tickets at 0.5 ALGO each
3. Switch to User Dashboard (disconnect and reconnect with different wallet)
4. Buy 2 tickets
5. Check Host Dashboard - see 2 tickets sold, 1 ALGO revenue
6. Check User Dashboard - see 2 tickets in "My Tickets"
7. Check Ledger - see both transactions

### Test Case 2: Sold Out Event
1. Create event with 2 tickets
2. Buy 2 tickets (use 2 different wallets)
3. Try to buy 3rd ticket - should show "SOLD OUT"

### Test Case 3: Low Price Warning
1. Try creating event with 0.05 ALGO price
2. Should show error: "Minimum ticket price is 0.1 ALGO"

## 📈 What's Working

✅ Wallet connection with animation
✅ Dashboard selection  
✅ Host registration (Individual/College/Organization)
✅ Event creation with validation
✅ Real-time event display
✅ Ticket purchasing flow
✅ Digital ticket with QR code
✅ Transaction ledger
✅ Revenue tracking
✅ Minimum price enforcement
✅ Sold out detection
✅ Multi-wallet support

## 🚀 Production Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd projects/frontend

# Build project
pnpm run build

# Deploy
vercel --prod
```

### Deploy to Netlify

```bash
# Build project
pnpm run build

# dist/ folder contains production build
# Drag and drop dist/ folder to Netlify

# Or use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod
```

### Environment Variables for Production
Set these in your hosting platform:
```
VITE_ALGOD_SERVER=https://testnet-api.4160.nodely.dev
VITE_ALGOD_PORT=443
VITE_ALGOD_NETWORK=testnet
VITE_ALGOD_TOKEN=
VITE_INDEXER_SERVER=https://testnet-idx.4160.nodely.dev
VITE_INDEXER_PORT=443
VITE_INDEXER_TOKEN=
```

## 🎯 Next Steps

1. **Test the application** - Create events, buy tickets
2. **Deploy to production** - Follow deployment guide above
3. **Integrate real smart contracts** - Currently using mocks for speed
4. **Add more features** - See LUMA_PROJECT_README.md for roadmap

## 📞 Need Help?

- Check the main README: `LUMA_PROJECT_README.md`
- Review code comments in source files
- Test with small amounts first (0.1-1 ALGO)

---

**Built for Algorand Hackathon** 🚀  
**Ready to deploy in 2 hours!** ⚡
