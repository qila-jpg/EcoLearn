# EcoLearn
1. Install Node.js (v18 or newer): https://nodejs.org
2. In this folder run:  npm install
3. Copy `.env.example` to `.env` and paste your Anthropic API key (https://console.anthropic.com).
   Without a key the website still works and EcoHelper runs in FREE mode, answering from your notes.
   With a key it becomes a full AI assistant.
4. Run:  npm start   then open http://localhost:3000
5. The terminal also prints an address (http://192.168.x.x:3000) for phones/laptops on the same Wi-Fi.

Edit the notes in `public/data.js`. Each topic there becomes a page automatically.
