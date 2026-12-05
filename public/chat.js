// Floating AI helper, added to every page
(function () {
  const box = document.createElement('div');
  box.innerHTML = `
  <button id="chatBtn" aria-label="Ask EcoHelper">💬</button>
  <div id="chatBox">
    <div id="chatHead">🌿 EcoHelper <span id="chatClose">✕</span></div>
    <div id="chatLog"></div>
    <div id="chips"></div>
    <form id="chatForm"><input id="chatInput" placeholder="Ask about recycling..." maxlength="500" autocomplete="off"><button>Send</button></form>
  </div>`;
  document.body.appendChild(box);
  const $ = id => document.getElementById(id);
  const log = $('chatLog'), history = [];

  function add(text, who) {
    const d = document.createElement('div'); d.className = 'm ' + who; d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  add("Hi! I'm EcoHelper 🌿 Ask me anything about recycling, waste and the environment.", 'bot');

  ['Can I recycle pizza boxes?', 'Why is plastic bad for nature?', 'How do I start recycling at home?'].forEach(q => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = q;
    b.onclick = () => { ask(q); }; $('chips').appendChild(b);
  });

  async function ask(q) {
    $('chips').style.display = 'none';
    add(q, 'me'); history.push({ role: 'user', content: q });
    const wait = add('Thinking...', 'bot');
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }) });
      const d = await r.json();
      if (d.reply) { wait.textContent = d.reply;
        if (d.link) { const a = document.createElement('a'); a.href = d.link.url; a.textContent = '📖 Read more: ' + d.link.title; a.style.cssText = 'display:block;margin-top:6px;color:#157a40;font-weight:600'; wait.appendChild(a); } history.push({ role: 'assistant', content: d.reply }); }
      else { wait.textContent = d.error || 'Something went wrong.'; history.pop(); }
    } catch { wait.textContent = 'Cannot reach the server.'; history.pop(); }
    log.scrollTop = log.scrollHeight;
  }

  $('chatBtn').onclick = () => $('chatBox').classList.toggle('open');
  $('chatClose').onclick = () => $('chatBox').classList.remove('open');
  $('chatForm').onsubmit = e => { e.preventDefault(); const q = $('chatInput').value.trim(); if (q) { $('chatInput').value = ''; ask(q); } };
})();
