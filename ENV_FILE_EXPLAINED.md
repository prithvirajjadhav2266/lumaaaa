# 🔧 .env File - Complete Explanation

## 📋 Overview
The `.env` file is located at: `projects/frontend/.env`

It tells your frontend **HOW** and **WHERE** to connect to Algorand blockchain.

---

## 🎯 Three Network Configurations

### 1️⃣ LocalNet (Development with Docker)

**When to use:** Local testing, unlimited test ALGO, instant transactions

**Configuration:**
```env
# ============================================
# LOCALNET - For Development with Docker
# ============================================

VITE_ENVIRONMENT=local

# Algod (Algorand Node) - Runs in Docker container
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_ALGOD_SERVER=http://localhost
VITE_ALGOD_PORT=4001
VITE_ALGOD_NETWORK=localnet

# Indexer (Transaction History) - Runs in Docker container
VITE_INDEXER_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_INDEXER_SERVER=http://localhost
VITE_INDEXER_PORT=8980

# KMD (Wallet Service) - Only for LocalNet
VITE_KMD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_SERVER=http://localhost
VITE_KMD_PORT=4002
VITE_KMD_WALLET=unencrypted-default-wallet
VITE_KMD_PASSWORD=
```

**Explanation:**

| Variable | Value | Why? |
|----------|-------|------|
| `VITE_ALGOD_TOKEN` | `aaaa...` (64 chars) | Default LocalNet token - authenticates with local node |
| `VITE_ALGOD_SERVER` | `http://localhost` | Local Docker container |
| `VITE_ALGOD_PORT` | `4001` | Default Algod port |
| `VITE_ALGOD_NETWORK` | `localnet` | Tells app it's local |
| `VITE_KMD_*` | Various | LocalNet has built-in wallet with test ALGO |

**How to start:**
```bash
# Start LocalNet (starts Docker containers)
algokit localnet start

# Frontend will connect to localhost:4001
pnpm run dev
```

---

### 2️⃣ TestNet (Public Test Network)

**When to use:** Testing with real network, free ALGO from dispenser

**Configuration:**
```env
# ============================================
# TESTNET - For Testing on Public Network
# ============================================

VITE_ENVIRONMENT=testnet

# Algod (Algorand Node) - Public TestNet Node
VITE_ALGOD_TOKEN=
VITE_ALGOD_SERVER=https://testnet-api.4160.nodely.dev
VITE_ALGOD_PORT=443
VITE_ALGOD_NETWORK=testnet

# Indexer (Transaction History) - Public TestNet Indexer
VITE_INDEXER_TOKEN=
VITE_INDEXER_SERVER=https://testnet-idx.4160.nodely.dev
VITE_INDEXER_PORT=443

# No KMD needed - Use Pera Wallet instead
```

**Explanation:**

| Variable | Value | Why? |
|----------|-------|------|
| `VITE_ALGOD_TOKEN` | Empty string | Public nodes don't need auth |
| `VITE_ALGOD_SERVER` | `https://testnet-api...` | Public TestNet node (free) |
| `VITE_ALGOD_PORT` | `443` | HTTPS port |
| `VITE_ALGOD_NETWORK` | `testnet` | Tells app it's TestNet |
| No `VITE_KMD_*` | - | Use Pera Wallet instead |

**How to use:**
```bash
# 1. Get TestNet ALGO from dispenser
# Visit: https://bank.testnet.algorand.network/

# 2. Connect with Pera Wallet
# No Docker needed!

# 3. Start frontend
pnpm run dev
```

**Alternative Public Nodes:**
```env
# Option 1: AlgoNode (recommended)
VITE_ALGOD_SERVER=https://testnet-api.algonode.cloud
VITE_INDEXER_SERVER=https://testnet-idx.algonode.cloud

# Option 2: Nodely (current)
VITE_ALGOD_SERVER=https://testnet-api.4160.nodely.dev
VITE_INDEXER_SERVER=https://testnet-idx.4160.nodely.dev

# Option 3: Purestake (requires API key)
VITE_ALGOD_SERVER=https://testnet-algorand.api.purestake.io/ps2
VITE_ALGOD_TOKEN=your-api-key-here
```

---

### 3️⃣ MainNet (Production - Real Money!)

**When to use:** Production deployment, real ALGO, real transactions

**Configuration:**
```env
# ============================================
# MAINNET - PRODUCTION (REAL MONEY!)
# ============================================

VITE_ENVIRONMENT=mainnet

# Algod (Algorand Node) - Public MainNet Node
VITE_ALGOD_TOKEN=
VITE_ALGOD_SERVER=https://mainnet-api.4160.nodely.dev
VITE_ALGOD_PORT=443
VITE_ALGOD_NETWORK=mainnet

# Indexer (Transaction History) - Public MainNet Indexer
VITE_INDEXER_TOKEN=
VITE_INDEXER_SERVER=https://mainnet-idx.4160.nodely.dev
VITE_INDEXER_PORT=443
```

⚠️ **WARNING:** This uses real ALGO (real money)! Only use for production.

---

## 🔍 Detailed Variable Breakdown

### VITE_ENVIRONMENT
```env
VITE_ENVIRONMENT=local    # or testnet or mainnet
```
**Purpose:** Tells app which network you're using
**Values:**
- `local` - LocalNet (Docker)
- `testnet` - TestNet (public test)
- `mainnet` - MainNet (production)

**Why it matters:** Different networks mean different wallets and different ALGO sources.

---

### VITE_ALGOD_TOKEN
```env
# LocalNet
VITE_ALGOD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa

# TestNet/MainNet
VITE_ALGOD_TOKEN=
```
**Purpose:** Authentication token to access Algorand node
**When needed:**
- ✅ LocalNet (private node needs auth)
- ❌ TestNet/MainNet public nodes (no auth needed)

**Note:** The LocalNet token is always the same (64 'a' characters)

---

### VITE_ALGOD_SERVER
```env
# LocalNet
VITE_ALGOD_SERVER=http://localhost

# TestNet
VITE_ALGOD_SERVER=https://testnet-api.4160.nodely.dev

# MainNet
VITE_ALGOD_SERVER=https://mainnet-api.4160.nodely.dev
```
**Purpose:** URL of Algorand node to connect to
**Protocol:**
- `http://` for LocalNet (no SSL needed)
- `https://` for public networks (secure)

**What is Algod?** The Algorand daemon that processes transactions.

---

### VITE_ALGOD_PORT
```env
# LocalNet
VITE_ALGOD_PORT=4001

# TestNet/MainNet (HTTPS)
VITE_ALGOD_PORT=443
```
**Purpose:** Network port number
**Standard ports:**
- `4001` - LocalNet default
- `443` - HTTPS default (public nodes)
- `8080` - Alternative HTTP port

---

### VITE_ALGOD_NETWORK
```env
VITE_ALGOD_NETWORK=localnet    # or testnet or mainnet
```
**Purpose:** Network identifier used by wallet SDK
**Must match:** The actual network you're connecting to
**Used for:** Wallet provider configuration

---

### VITE_INDEXER_TOKEN
```env
# Same rules as ALGOD_TOKEN
VITE_INDEXER_TOKEN=aaaa...   # LocalNet only
VITE_INDEXER_TOKEN=          # Empty for public
```
**Purpose:** Authentication for indexer service

---

### VITE_INDEXER_SERVER
```env
# LocalNet
VITE_INDEXER_SERVER=http://localhost

# TestNet
VITE_INDEXER_SERVER=https://testnet-idx.4160.nodely.dev
```
**Purpose:** URL of indexer service

**What is Indexer?** 
- Indexes blockchain data (transactions, accounts, assets)
- Provides search/query API
- Much faster than querying node directly

---

### VITE_INDEXER_PORT
```env
# LocalNet
VITE_INDEXER_PORT=8980

# TestNet/MainNet
VITE_INDEXER_PORT=443
```
**Purpose:** Indexer port
**Default:** 8980 for LocalNet, 443 for public HTTPS

---

### VITE_KMD_* (LocalNet Only)
```env
VITE_KMD_TOKEN=aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
VITE_KMD_SERVER=http://localhost
VITE_KMD_PORT=4002
VITE_KMD_WALLET=unencrypted-default-wallet
VITE_KMD_PASSWORD=
```

**Purpose:** Key Management Daemon for LocalNet
**What is KMD?** LocalNet's built-in wallet service
**Why only LocalNet?** TestNet/MainNet use Pera Wallet instead

**Variables:**
- `TOKEN` - Auth token (same 64 'a's)
- `SERVER` - Always localhost for LocalNet
- `PORT` - Default 4002
- `WALLET` - Wallet name (LocalNet default wallet)
- `PASSWORD` - Empty for default wallet (no password)

---

## 🔄 Switching Between Networks

### From LocalNet to TestNet:
1. **Stop LocalNet:**
   ```bash
   algokit localnet stop
   ```

2. **Edit `.env`:**
   ```env
   # Change from localnet config to:
   VITE_ENVIRONMENT=testnet
   VITE_ALGOD_SERVER=https://testnet-api.4160.nodely.dev
   VITE_ALGOD_PORT=443
   VITE_ALGOD_NETWORK=testnet
   VITE_ALGOD_TOKEN=
   VITE_INDEXER_SERVER=https://testnet-idx.4160.nodely.dev
   VITE_INDEXER_PORT=443
   VITE_INDEXER_TOKEN=
   # Remove or comment out KMD variables
   ```

3. **Restart frontend:**
   ```bash
   # Ctrl+C to stop
   pnpm run dev
   ```

### From TestNet to LocalNet:
1. **Start LocalNet:**
   ```bash
   algokit localnet start
   ```

2. **Edit `.env`:**
   ```env
   # Change from testnet config to localnet config
   # (See LocalNet configuration above)
   ```

3. **Restart frontend:**
   ```bash
   pnpm run dev
   ```

---

## ❓ Common Questions

### Q: Why are TestNet/MainNet tokens empty?
**A:** Public Algorand nodes don't require authentication. They're free public services!

### Q: Can I use my own Algorand node?
**A:** Yes! Replace the SERVER URL with your node's IP:
```env
VITE_ALGOD_SERVER=http://my-node-ip
VITE_ALGOD_PORT=4001
VITE_ALGOD_TOKEN=your-node-token
```

### Q: Do I need to restart after changing .env?
**A:** Yes! Vite loads .env at startup. Press Ctrl+C and run `pnpm run dev` again.

### Q: What if I use wrong network in .env?
**A:** Frontend will fail to connect. You'll see wallet connection errors.

### Q: Can I have multiple .env files?
**A:** Yes! Common pattern:
```
.env                    # Default (gitignored)
.env.local              # LocalNet config
.env.testnet            # TestNet config
.env.production         # MainNet config
```
Copy the one you need to `.env` before starting.

---

## 🎯 Quick Reference

### LocalNet Checklist:
- ✅ `VITE_ALGOD_TOKEN` = 64 'a' characters
- ✅ `_SERVER` = `http://localhost`
- ✅ `_PORT` = `4001` (algod), `8980` (indexer)
- ✅ `_NETWORK` = `localnet`
- ✅ KMD variables included
- ✅ `algokit localnet start` running

### TestNet Checklist:
- ✅ `VITE_ALGOD_TOKEN` = empty
- ✅ `_SERVER` = HTTPS public node
- ✅ `_PORT` = `443`
- ✅ `_NETWORK` = `testnet`
- ✅ No KMD variables
- ✅ Pera Wallet installed
- ✅ TestNet ALGO in wallet

---

## 📝 Current Configuration

Your project is currently configured for **TestNet** in the `.env` file.

**To use LocalNet instead:**
1. Start Docker Desktop
2. Run: `algokit localnet start`
3. Update `.env` with LocalNet config
4. Restart frontend: `pnpm run dev`

---

**Need help?** See [COMPLETE_DEPLOYMENT_GUIDE.md](./COMPLETE_DEPLOYMENT_GUIDE.md) for full setup instructions!
