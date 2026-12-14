{
const P = window.PASSAGES, K = 'pace1';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => fmt(new Date());
const plus = (ds, n) => { const [y, m, d] = ds.split('-').map(Number); return fmt(new Date(y, m - 1, d + n)); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r5 = n => Math.round(n / 5) * 5;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const IV = [1, 2, 4, 8, 16, 32, 64]; // review intervals in days by box
const PLAN = [
  ['Preview', 'Get the gist from first sentences', '15 s'],
  ['Paced read', 'Keep up with the highlight', '~1 min'],
  ['Check', 'Three quick questions', '45 s'],
  ['Scan', 'Find one fact fast', '20 s'],
  ['Recall', 'Flashcards, spaced over days', '1 min'],
];

const def = () => ({ target: null, sessions: [], cards: [], seen: [], font: 19, pacer: true });
let S;
try { S = Object.assign(def(), JSON.parse(localStorage.getItem(K)) || {}); } catch (e) { S = def(); }
const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} };

const streak = () => {
  const days = new Set(S.sessions.filter(s => s.type === 'daily').map(s => s.d));
  let d = today(), n = 0;
  if (!days.has(d)) d = plus(d, -1);
  while (days.has(d)) { n++; d = plus(d, -1); }
  return n;
};
const doneToday = () => S.sessions.some(s => s.type === 'daily' && s.d === today());
const due = () => S.cards.filter(c => c.due <= today());

/* ---------- shell ---------- */
let T = [], flow = [], fi = 0, ctx = {};
const stopTimers = () => { T.forEach(clearTimeout); T = []; };
const stage = h => { $('#stage').innerHTML = h; };
const show = id => { $('#home').hidden = id !== 'home'; $('#drill').hidden = id !== 'drill'; };
function dock(btns) {
  const d = $('#dock'), inn = $('#dockIn');
  inn.innerHTML = '';
  d.hidden = !btns;
  (btns || []).forEach(([t, f, cls]) => { const b = document.createElement('button'); b.textContent = t; if (cls) b.className = cls; b.onclick = f; inn.append(b); });
}
function run(steps, c) { flow = steps; fi = 0; ctx = Object.assign({ t0: performance.now() }, c); show('drill'); go(); }
function go() {
  stopTimers(); dock();
  $('#dots').innerHTML = flow.map((_, i) => `<i class="${i <= fi ? 'on' : ''}"></i>`).join('');
  window.scrollTo(0, 0);
  flow[fi]();
}
const next = () => { fi++; go(); };

function choose(head, title, arr, cb) {
  const opts = shuffle(arr.map((t, i) => ({ t, ok: i === 0 })));
  stage(`${head}<h2>${esc(title)}</h2><div class="opts">${opts.map((o, i) => `<button data-i="${i}">${esc(o.t)}</button>`).join('')}</div><p id="fb" class="mute"></p>`);
  $$('#stage .opts button').forEach(b => b.onclick = () => {
    const o = opts[b.dataset.i];
    $$('#stage .opts button').forEach(x => { x.disabled = true; x.style.opacity = 1; if (opts[x.dataset.i].ok) x.classList.add('right'); });
    if (!o.ok) b.classList.add('wrong');
    cb(o.ok);
  });
}

/* ---------- drill steps ---------- */
function sPreview() {
  const p = ctx.p;
  stage(`<p class="k">Preview · 15 seconds</p><h2>Get the gist first</h2><p>Read only the title and the first sentence of each paragraph, then say what the piece is about.</p><p class="why">Previewing gives you a frame to hang details on, so the full read goes faster.</p>`);
  dock([['Start preview', start]]);
  function start() {
    stage(`<div class="timer"><i id="tm"></i></div><div class="read"><div class="ttl">${esc(p.t)}</div>${p.p.map(x => {
      const m = x.match(/^(.+?[.!?])\s([\s\S]*)$/);
      return `<p><span>${esc(m ? m[1] : x)}</span> <span class="blur" aria-hidden="true">${esc(m ? m[2] : '')}</span></p>`;
    }).join('')}</div>`);
    const tm = $('#tm');
    tm.style.transition = 'width 15s linear';
    requestAnimationFrame(() => requestAnimationFrame(() => { tm.style.width = '0%'; }));
    T.push(setTimeout(ask, 15000));
    dock([['I have the gist', ask, 'ghost']]);
  }
  function ask() {
    stopTimers(); dock();
    choose('<p class="k">Preview</p>', 'What is this piece mainly about?', p.m, ok => {
      ctx.main = ok;
      $('#fb').textContent = ok ? 'Right. Now read it properly.' : 'Not quite. The green one is the gist. Keep it in mind as you read.';
      dock([['Next', next]]);
    });
  }
}

function sRead() {
  const p = ctx.p, base = ctx.daily && !S.target, pace = base ? 0 : (S.pacer && S.target ? S.target : 0);
  ctx.base = base;
  const intro = base ? 'No highlight this time. This read sets your starting speed.'
    : pace ? `The highlight moves at ${pace} words per minute. Stay with it and don't jump back to reread.`
    : 'Read briskly and don\'t jump back to reread.';
  stage(`<p class="k">${ctx.daily ? 'Paced read' : 'Your text'}</p><h2>${base ? 'Read at your normal pace' : 'Keep up with the highlight'}</h2><p>${intro} Tap Done when you finish, before or after the highlight.</p>${ctx.daily ? '<p class="why">Questions follow, so read for meaning.</p>' : ''}`);
  dock([['Start reading', start]]);
  function start() {
    stage(`<div class="read${pace ? '' : ' nopace'}"><div class="ttl">${esc(p.t)}</div>${p.p.map(par => '<p>' + par.split(/\s+/).filter(Boolean).map(w => `<span class="w">${esc(w)}</span>`).join(' ') + '</p>').join('')}</div>`);
    const ws = $$('#stage .w'), t0 = performance.now();
    dock([['Done', () => {
      ctx.secs = (performance.now() - t0) / 1000; ctx.words = ws.length; ctx.wpm = Math.round(ws.length / ctx.secs * 60);
      if (ctx.wpm <= 1000) return next();
      stopTimers();
      stage(`<p class="k">Too quick to count</p><h2>That was over 1,000 words a minute</h2><p>At that speed you are skipping, not reading. Give it a real read so your pace stays accurate.</p>`);
      dock([['Read it again', sRead]]);
    }]]);
    if (!pace) return;
    const endS = w => /[.!?;:]["'’”)]?$/.test(w.textContent);
    const nS = ws.filter(endS).length;
    const ms = 60000 / pace * ws.length / (ws.length + 0.6 * nS); // sentence pauses still average out to the target pace
    const C = 3;
    let i = 0, prev = [];
    const tick = () => {
      prev.forEach(w => { w.classList.remove('h'); w.classList.add('past'); });
      if (i >= ws.length) return;
      prev = ws.slice(i, i + C);
      let delay = 0;
      prev.forEach(w => { w.classList.add('h'); delay += ms; if (endS(w)) delay += ms * 0.6; });
      const r = prev[0].getBoundingClientRect();
      if (r.bottom > innerHeight * 0.62 || r.top < 0) window.scrollBy({ top: r.top - innerHeight * 0.3, behavior: reduced() ? 'auto' : 'smooth' });
      i += C;
      T.push(setTimeout(tick, delay));
    };
    tick();
  }
}

function sQuiz() {
  const qs = ctx.p.q;
  let k = 0;
  ctx.right = 0;
  const ask = () => choose(`<p class="k">Check · question ${k + 1} of ${qs.length}</p>`, qs[k][0], qs[k].slice(1), ok => {
    if (ok) ctx.right++;
    k++;
    T.push(setTimeout(() => k < qs.length ? ask() : (ctx.acc = ctx.right / qs.length, next()), ok ? 700 : 1600));
  });
  ask();
}

function sScan() {
  const [prompt, needle] = ctx.p.s;
  stage(`<p class="k">Scan · find it fast</p><h2>Find the sentence that tells you:</h2><div class="note"><b>${esc(prompt)}</b></div><p class="mute">Don't read it all. Let your eyes jump to likely words, then tap the sentence.</p>`);
  dock([['Show the text', start]]);
  function start() {
    const html = ctx.p.p.map(par => '<p>' + par.split(/(?<=[.!?])\s+(?=[A-Z0-9])/).map(s =>
      `<span class="sent" tabindex="0" role="button" data-ok="${s.includes(needle) ? 1 : 0}">${esc(s)}</span>`).join(' ') + '</p>').join('');
    stage(`<div class="note" style="position:sticky;top:8px;z-index:1"><b>${esc(prompt)}</b></div><div class="read">${html}</div>`);
    const t0 = performance.now();
    const finish = () => $$('#stage .sent').forEach(x => { x.onclick = x.onkeydown = null; });
    $$('#stage .sent').forEach(el => {
      const hit = () => {
        if (el.dataset.ok === '1') {
          ctx.scan = Math.round((performance.now() - t0) / 100) / 10;
          el.classList.add('yes'); finish();
          dock([[`Found in ${ctx.scan} s · Next`, next]]);
        } else {
          el.classList.add('no');
          T.push(setTimeout(() => el.classList.remove('no'), 500));
        }
      };
      el.onclick = hit;
      el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } };
    });
    dock([['Show me', () => {
      const y = $('#stage .sent[data-ok="1"]');
      if (y) { y.classList.add('yes'); y.scrollIntoView({ block: 'center' }); }
      ctx.scan = null; finish(); dock([['Next', next]]);
    }, 'ghost']]);
  }
}

function sRecall() {
  const list = shuffle(due()).slice(0, 4).map(c => ({ c, isNew: false }));
  if (ctx.daily) ctx.p.c.forEach((x, i) => {
    const id = ctx.p.id + ':' + i;
    if (!S.cards.some(c => c.id === id)) list.push({ c: { id, q: x[0], a: x[1], box: 0, due: today() }, isNew: true });
  });
  ctx.recalled = list.length; ctx.recallOk = 0;
  if (!list.length) {
    stage('<p class="k">Recall</p><h2>No cards today</h2><p>These cards are already in your deck and will come back when they are due.</p>');
    dock([['Next', next]]);
    return;
  }
  let k = 0;
  const one = () => {
    const { c, isNew } = list[k];
    stage(`<p class="k">Recall · card ${k + 1} of ${list.length}${isNew ? ' · from today' : ''}</p><h2>Answer it in your head</h2><div class="card"><div class="q">${esc(c.q)}</div><div class="a" id="ans" hidden>${esc(c.a)}</div></div><p class="why">${isNew ? 'Pulling it from memory now makes it stick far better than rereading.' : 'Spaced review: each card returns just before you would forget it.'}</p>`);
    const grade = ok => {
      if (ok) { c.box = Math.min(c.box + 1, IV.length - 1); ctx.recallOk++; } else c.box = 0;
      c.due = plus(today(), ok ? IV[c.box] : 1);
      if (isNew && !S.cards.some(x => x.id === c.id)) S.cards.push(c);
      save();
      k++;
      k < list.length ? one() : next();
    };
    dock([['Show answer', () => { $('#ans').hidden = false; dock([['Missed it', () => grade(false), 'ghost'], ['Knew it', () => grade(true)]]); }]]);
  };
  one();
}

const took = () => { const s = Math.round((performance.now() - ctx.t0) / 1000); return Math.floor(s / 60) + ' min ' + (s % 60) + ' s'; };

function sSummary() {
  const old = S.target, acc = ctx.acc, wpm = ctx.wpm, eff = Math.round(wpm * acc);
  let nt, why;
  if (ctx.base) {
    nt = r5(wpm * (acc >= 0.66 ? 1.05 : 0.95));
    why = 'Your first read set the baseline. The highlight will start just above it.';
  } else if (acc === 1) {
    nt = r5(old * 1.06); why = 'All questions right, so the pace goes up.';
  } else if (acc >= 0.66) {
    nt = r5(old * 1.02); why = 'Comprehension held, so the pace nudges up.';
  } else {
    nt = r5(old * 0.92); why = 'Comprehension dropped, so the pace eases off. Understanding comes first.';
  }
  if (!ctx.base && S.pacer && wpm < old * 0.85 && nt > old) { nt = old; why = 'You finished well behind the highlight, so the pace stays put.'; }
  nt = Math.min(1000, Math.max(100, nt));
  S.target = nt;
  S.sessions.push({ d: today(), type: 'daily', pid: ctx.p.id, wpm, acc, eff, main: ctx.main, scan: ctx.scan });
  S.seen = S.seen.filter(i => i !== ctx.p.id).concat(ctx.p.id);
  save();
  const st = streak();
  stage(`<p class="k">Finished in ${took()}</p><h2>Effective speed</h2><div class="big">${eff}</div><p class="mute">words per minute, counting only what you understood</p>
  <div class="stats"><div><b>${wpm}</b><small>reading wpm</small></div><div><b>${ctx.right}/${ctx.p.q.length}</b><small>questions</small></div><div><b>${ctx.scan ? ctx.scan + ' s' : '—'}</b><small>scan time</small></div></div>
  <div class="note"><b>Next pace: ${nt} wpm</b><br><span class="mute">${why}</span></div>
  <p class="mute">${st > 1 ? st + ' days in a row.' : 'Day one of your streak.'} ${ctx.recalled ? `Recall: ${ctx.recallOk} of ${ctx.recalled} cards.` : ''}</p>`);
  dock([['Finish', home]]);
}

/* ---------- own text ---------- */
function sOwnInput() {
  stage(`<p class="k">Your own text</p><h2>Paste something to read</h2><p class="mute">An article, a chapter, notes. Up to about 1,500 words works best.</p>
  <label for="ownT">Title (optional)</label><input type="text" id="ownT" autocomplete="off">
  <label for="ownX">Text</label><textarea id="ownX" placeholder="Paste text here"></textarea><p id="ownErr" class="mute"></p>`);
  dock([['Continue', () => {
    const x = $('#ownX').value.trim();
    const n = x.split(/\s+/).filter(Boolean).length;
    if (n < 40) { $('#ownErr').textContent = 'Paste at least a paragraph (40+ words).'; return; }
    ctx.p = { t: $('#ownT').value.trim() || 'Your text', p: x.split(/\n\s*\n|\r\n\s*\r\n/).map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean) };
    next();
  }]]);
}

function sOwnRate() {
  stage(`<p class="k">Recall</p><h2>What was it about?</h2><p class="mute">Without looking back, write one or two sentences. Typing it out is the point: it makes the ideas stick.</p><textarea id="sum" aria-label="Your summary"></textarea>`);
  dock([['Check myself', () => {
    ctx.summary = $('#sum').value.trim();
    stage(`<p class="k">Recall</p><h2>How much did you get?</h2>${ctx.summary ? `<div class="note">${esc(ctx.summary)}</div>` : ''}<p class="mute">Skim the text below and compare honestly.</p><div class="opts" id="rate">
      <button data-v="1">The main point and key details</button><button data-v="0.67">The main point, few details</button><button data-v="0.33">Only a vague idea</button></div>
      <details><summary>Show the text</summary><div class="read">${ctx.p.p.map(x => '<p>' + esc(x) + '</p>').join('')}</div></details>`);
    $$('#rate button').forEach(b => b.onclick = () => { ctx.acc = +b.dataset.v; next(); });
  }]]);
}

function sOwnCard() {
  stage(`<p class="k">Keep it</p><h2>Save a key point as a card?</h2><p class="mute">Write a question you want to be able to answer next week.</p>
  <label for="cq">Question</label><input type="text" id="cq" autocomplete="off"><label for="ca">Answer</label><input type="text" id="ca" autocomplete="off"><p id="cs" class="mute"></p>`);
  const add = () => {
    const q = $('#cq').value.trim(), a = $('#ca').value.trim();
    if (!q || !a) { $('#cs').textContent = 'Fill in both, or tap Skip.'; return; }
    S.cards.push({ id: 'own:' + Date.now(), q, a, box: 0, due: plus(today(), 1) });
    save();
    $('#cq').value = $('#ca').value = '';
    $('#cs').textContent = 'Saved. Add another, or tap Done.';
  };
  dock([['Skip', next, 'ghost'], ['Save card', add]]);
  const done = document.createElement('button');
  done.textContent = 'Done'; done.className = 'ghost wide'; done.style.marginTop = '12px'; done.onclick = next;
  $('#stage').append(done);
}

function sOwnSummary() {
  const eff = Math.round(ctx.wpm * ctx.acc);
  S.sessions.push({ d: today(), type: 'own', wpm: ctx.wpm, acc: ctx.acc, eff });
  save();
  stage(`<p class="k">Finished in ${took()}</p><h2>Effective speed</h2><div class="big">${eff}</div><p class="mute">words per minute, counting only what you understood</p>
  <div class="stats"><div><b>${ctx.wpm}</b><small>reading wpm</small></div><div><b>${ctx.words}</b><small>words</small></div><div><b>${Math.round(ctx.acc * 100)}%</b><small>self-rated</small></div></div>`);
  dock([['Finish', home]]);
}

function sCardsDone() {
  stage(`<p class="k">Recall</p><h2>Reviewed ${ctx.recallOk} of ${ctx.recalled}</h2><p class="mute">Cards you knew come back later; the ones you missed come back tomorrow.</p>`);
  dock([['Finish', home]]);
}

/* ---------- home ---------- */
function chart() {
  const ss = S.sessions.filter(s => s.type === 'daily').slice(-14);
  if (!ss.length) { $('#chart').innerHTML = '<div class="empty">Your sessions will show up here after the first round.</div>'; return; }
  const mx = Math.max(...ss.map(s => s.eff), 1);
  $('#chart').innerHTML = '<div class="chart">' + ss.map((s, i) =>
    `<div class="${i === ss.length - 1 ? 'last' : ''}" style="height:${Math.max(2, s.eff / mx * 100)}%" title="${s.d}: ${s.wpm} wpm, ${Math.round(s.acc * 100)}%"><span>${s.eff}</span></div>`).join('') + '</div>';
}

function home() {
  stopTimers(); dock(); show('home');
  document.documentElement.style.setProperty('--fs', S.font + 'px');
  const st = streak(), last = S.sessions[S.sessions.length - 1], dn = doneToday(), nd = due().length;
  $('#streak').textContent = st ? st + (st > 1 ? ' days' : ' day') + ' in a row' : '';
  $('#hello').textContent = dn ? 'Done for today' : 'Today\'s five minutes';
  $('#sub').textContent = dn ? 'Come back tomorrow, or do an extra round now.'
    : S.target ? 'Five short drills. Speed only counts if you understood what you read.'
    : 'First run: read at your normal pace so the app can find your starting speed.';
  $('#slab').innerHTML = `<div><b>${S.target || '—'}</b><small>${S.target ? 'words per minute, current pace' : 'pace is set after your first read'}</small></div><div class="side"><strong>${last ? last.eff : '—'}</strong>last effective<br><strong style="margin-top:6px">${nd}</strong>cards due</div>`;
  $('#plan').innerHTML = PLAN.map((p, i) => `<li class="${dn ? 'done' : ''}"><span>${dn ? '✓' : i + 1}</span><span><b>${p[0]}</b><small>${p[1]}</small></span><em>${p[2]}</em></li>`).join('');
  $('#start').textContent = dn ? 'Do an extra round' : 'Start today\'s drills';
  $('#cardsBtn').textContent = 'Review cards (' + nd + ')';
  $('#cardsBtn').disabled = !nd;
  $('#paceOut').textContent = S.target || '—';
  $('#size').value = S.font;
  $('#pacer').checked = S.pacer;
  chart();
}

function pick() { return P.find(x => !S.seen.includes(x.id)) || P.find(x => x.id === S.seen[0]) || P[0]; }

$('#start').onclick = () => run([sPreview, sRead, sQuiz, sScan, sRecall, sSummary], { p: pick(), daily: true });
$('#ownBtn').onclick = () => run([sOwnInput, sRead, sOwnRate, sOwnCard, sOwnSummary], { daily: false });
$('#cardsBtn').onclick = () => run([sRecall, sCardsDone], { daily: false });
$('#quit').onclick = home;
$('#paceUp').onclick = () => { if (!S.target) return; S.target = Math.min(1000, S.target + 10); save(); home(); };
$('#paceDown').onclick = () => { if (!S.target) return; S.target = Math.max(100, S.target - 10); save(); home(); };
$('#size').oninput = e => { S.font = +e.target.value; document.documentElement.style.setProperty('--fs', S.font + 'px'); save(); };
$('#pacer').onchange = e => { S.pacer = e.target.checked; save(); };
let armed = false;
$('#reset').onclick = e => {
  if (!armed) { armed = true; e.target.textContent = 'Tap again to erase everything'; T.push(setTimeout(() => { armed = false; e.target.textContent = 'Erase all progress'; }, 4000)); return; }
  S = def(); save(); armed = false; e.target.textContent = 'Erase all progress'; home();
};

home();
}
