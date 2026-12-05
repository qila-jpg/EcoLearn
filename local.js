// Free helper: answers from the notes in public/data.js and a small FAQ. No API key, no cost.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'public', 'data.js'), 'utf8') + ';this.T=TOPICS;', ctx);
const TOPICS = ctx.T;

const STOP = new Set('a an the is are was be can i you we do does did to of in on for and or it this that with my me how what why when where which should would could will about from at as by if so not no yes there their your our please tell much many get use put go'.split(' '));
const stem = w => { if (w.length > 4) w = w.replace(/(ing|ed|es|s)$/, ''); else w = w.replace(/s$/, ''); return w.replace(/e$/, ''); };
const words = s => s.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w)).map(stem);

// Curated quick answers (keywords are matched inside the question text)
const FAQ = [
 { k:['pizza'], t:'paper', a:'Only the clean parts of a pizza box can be recycled with paper. Greasy or food-stained parts spoil the paper fibres, so tear them off and put them in general waste.' },
 { k:['tissue','napkin','tissues'], t:'paper', a:'Used tissues and napkins are too dirty and their fibres are too short to recycle. Put them in general waste.' },
 { k:['plastic bag','cling','film','wrapper','chip bag'], t:'plastic', a:'Soft plastic such as bags and wrappers is often not accepted in normal recycling bins. Reuse bags as much as you can, and check whether a shop or local collection point takes them.' },
 { k:['cap','caps','lid'], t:'plastic', a:'Rules about bottle caps differ by area. Some places want them removed, others want them left on. Check your local council or waste authority.' },
 { k:['styrofoam','polystyrene','foam'], t:'plastic', a:'Foam polystyrene is hard to recycle and is rarely accepted in normal bins. Avoid it where you can and ask your local waste authority what to do.' },
 { k:['battery','batteries','phone','charger','electronic','e-waste','ewaste','cable'], t:'ewaste', a:'Batteries and electronics contain harmful substances and useful metals. Never put them in a normal bin. Take them to an e-waste collection point or a shop that accepts them.' },
 { k:['glass','jar','mirror'], t:'ewaste', a:'Glass bottles and jars can be recycled many times. Rinse them and keep them whole. Mirrors, window glass and ceramics usually cannot go in the same bin.' },
 { k:['food waste','compost','leftover','leftovers','food scrap','food scraps','scraps'], t:'ewaste', a:'Food scraps can become compost for plants. Plan your meals, store food well and eat leftovers to reduce food waste. Keep food waste out of your recycling bins.' },
 { k:['aluminium','aluminum','cans','soda can','drink can','foil'], t:'aluminium', a:'Aluminium cans and clean foil are some of the best things to recycle. Aluminium can be recycled again and again, and it saves a lot of energy compared with making new metal.' },
 { k:['3r','reduce reuse','reuse'], t:'why', a:'The 3Rs in order of importance are Reduce (use less), Reuse (use again), then Recycle. The best waste is the waste we never create.' },
 { k:['start recycling','how to start','begin recycling','at home','how to recycle'], t:'how', a:'To start at home: keep two or three labelled containers, separate paper, plastic and aluminium, empty and rinse containers, keep them dry, flatten them, and put them in the correct bin. Check your local rules if unsure.' },
 { k:['microplastic'], t:'plastic', a:'Microplastics are tiny pieces of plastic that form when plastic breaks down. They are found in water, soil and even animals, which is why keeping plastic out of nature matters.' },
 { k:['hello','hi','hey'], a:'Hello! 🌿 Ask me about sorting recyclables, why recycling matters, or how waste affects nature.' },
 { k:['thank'], a:"You're welcome! 🌱 Ask me anything else about recycling." }
];

function formatSection(topic, s) {
  const parts = [];
  if (s.p) parts.push(...s.p);
  if (s.list) parts.push(...s.list.map(x => '• ' + x));
  let text = `${s.h}\n` + parts.join('\n');
  if (text.length > 650) text = text.slice(0, 650).replace(/\s+\S*$/, '') + '…';
  return text;
}

function answer(question) {
  const q = ' ' + question.toLowerCase().replace(/[^a-z0-9\s\-]/g, ' ') + ' ';
  const topicLink = id => { const t = TOPICS.find(x => x.id === id); return t ? { url: 'topic.html?id=' + t.id, title: t.title } : undefined; };

  for (const f of FAQ) {
    if (f.k.some(k => q.includes(' ' + k + ' '))) return { reply: f.a, link: f.t ? topicLink(f.t) : undefined };
  }

  const qw = [...new Set(words(question))];
  let best = null, bestScore = 0;
  for (const t of TOPICS) for (const s of t.sections) {
    const head = new Set(words(t.title + ' ' + s.h));
    const body = new Set(words([...(s.p || []), ...(s.list || []), s.tip || ''].join(' ')));
    let score = 0;
    for (const w of qw) { if (head.has(w)) score += 3; else if (body.has(w)) score += 1; }
    if (score > bestScore) { bestScore = score; best = { t, s }; }
  }
  if (best && bestScore >= 2) return { reply: formatSection(best.t, best.s), link: topicLink(best.t.id) };
  return { reply: "I'm not sure about that one. Try asking about paper, plastic, aluminium, glass, e-waste, food waste, or why recycling matters. You can also browse the topics on the home page. For local rules, check your council or waste authority." };
}
module.exports = { answer };
