# MCP Workshop - Pre-Workshop Setup

**Welcome to the MCP Workshop!**

Please complete this setup **BEFORE** the workshop day to ensure you're ready to go. This should only take 5-10 minutes.

## What This Does

This setup script will:
- ✅ Check that you have the correct version of Node.js installed (v20 LTS)
- ✅ Check that npm is installed
- ✅ Install all the required dependencies
- ✅ Verify that the MCP server can run on your machine

## Prerequisites

You need **Node.js v20 LTS** installed. If you don't have it yet, don't worry! The setup script will guide you.

## Step-by-Step Instructions

### Step 1: Install Node.js v20 LTS (if you don't have it)

**⚠️ IMPORTANT:** You must use **Node.js v20**. Other versions (v18, v21, v22, etc.) will NOT work correctly with the MCP Inspector tool we use in the workshop.

#### Option A: Direct Installation (Recommended for beginners) ⭐

👉 **Visit: [https://nodejs.org/en/download](https://nodejs.org/en/download)**

1. Download the **v20 LTS** installer for your operating system
2. Run the installer and follow the prompts (use default settings)
3. Restart your terminal after installation

#### Option B: Using nvm (Node Version Manager)

If you already have nvm installed, or prefer to manage multiple Node versions:

**Windows:**
👉 Use **nvm-windows**: [https://github.com/coreybutler/nvm-windows/releases](https://github.com/coreybutler/nvm-windows/releases)
- Download and run `nvm-setup.exe`

**macOS/Linux:**
👉 Use **nvm**: [https://github.com/nvm-sh/nvm#installing-and-updating](https://github.com/nvm-sh/nvm#installing-and-updating)

**After installing nvm**, run these commands:
```bash
nvm install 20
nvm use 20
node --version  # Should show v20.x.x
```

### Step 2: Verify Node.js Installation

After installing Node.js, open a new terminal/command prompt and check:

```bash
node --version
```

You should see something like: `v20.x.x`

If you see this, you're good to go! If not, try:
- Restarting your terminal
- Restarting your computer
- Reinstalling Node.js

### Step 3: Run the Setup Script

Navigate to this folder in your terminal and run:

```bash
node setup.js
```

The script will:
1. Check your Node.js version (must be v20)
2. Check npm is installed
3. Install all dependencies
4. Verify everything works

**This may take 1-2 minutes** as it downloads the required packages.

### Step 4: (Optional) Test Your Setup

After the setup completes, you can test that everything works:

```bash
npm run test
```

You should see:
```
MCP Server running on stdio
Ready to accept connections from MCP Inspector or AI clients!
```

**Press Ctrl+C to stop the server.**

## Troubleshooting

### "Node.js is NOT installed"
- Install Node.js v20 LTS from: https://nodejs.org/en/download
- Restart your terminal
- Run `node setup.js` again

### "Node.js is too old" or "Node.js is too new"
- You need exactly Node.js v20 LTS
- Uninstall your current version
- Install Node.js v20 LTS from: https://nodejs.org/en/download

### "Failed to install dependencies"
- Make sure you have a stable internet connection
- Try running `npm install` manually
- If it still fails, contact the workshop organizers

### Using nvm (Node Version Manager)
If you have nvm installed, you can easily switch to Node.js v20:

```bash
nvm install 20
nvm use 20
node setup.js
```

## What You Should See

If everything works correctly, you'll see:

```
🎉 SUCCESS! Your system is ready for the workshop!
```

## Need Help?

If you run into any issues:
1. Read the error messages carefully - they often tell you exactly what's wrong
2. Try the troubleshooting steps above
3. Ask for help in the Discord server before the workshop so we can help you troubleshoot

## What Happens at the Workshop?

On the workshop day, we'll:
- Give you the full workshop materials
- Guide you through 3 hands-on exercises
- Teach you how to build MCP servers from scratch
- Help you connect to external APIs

**You don't need to understand this code yet!** We'll explain everything during the workshop.

## System Requirements

- **Operating System:** Windows, macOS, or Linux
- **Node.js:** v20 LTS (required)
- **npm:** Comes with Node.js
- **Internet:** Needed for downloading dependencies
- **Text Editor:** Cursor recommended (https://cursor.com)

---

**That's it!** Once you see the success message, you're all set for the workshop. See you there! 🚀
