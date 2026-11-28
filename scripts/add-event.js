// Liest ein GitHub-Issue (Env ISSUE_BODY, ISSUE_NUMBER), prüft das JSON und hängt es an events.json an.
const fs = require('fs');
const body = process.env.ISSUE_BODY || '';
const num = process.env.ISSUE_NUMBER || Date.now();
const m = body.match(/```json\s*([\s\S]*?)```/);
if (!m) { console.error('Kein JSON-Block gefunden'); process.exit(2); }
let e; try { e = JSON.parse(m[1]); } catch { console.error('JSON ungültig'); process.exit(2); }

const str = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const url = v => /^https?:\/\/[^\s]+$/i.test(String(v||'')) ? String(v).slice(0, 500) : '';
const date = v => /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v)) ? v : null;
const MON = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];

const isoStart = date(e.isoStart); const isoEnd = date(e.isoEnd) || isoStart;
if (!str(e.title,120) || !isoStart || !str(e.city,60) || !str(e.location,120)) { console.error('Pflichtfelder fehlen'); process.exit(2); }
if (isoEnd < isoStart) { console.error('Ende vor Beginn'); process.exit(2); }

const d = new Date(isoStart + 'T12:00:00');
const fmt = i => i.split('-').reverse().join('.');
const clean = {
  id: 'issue-' + num,
  title: str(e.title,120),
  year: String(d.getFullYear()),
  dateDisplay: isoEnd !== isoStart ? `${fmt(isoStart)} – ${fmt(isoEnd)}` : fmt(isoStart),
  months: [MON[d.getMonth()]],
  isoStart, isoEnd,
  city: str(e.city,60), state: str(e.state,40), location: str(e.location,120),
  category: e.category === 'Festival' ? 'Festival' : 'Konzert',
  genres: (Array.isArray(e.genres) ? e.genres : []).map(g => str(g,30)).filter(Boolean).slice(0,3),
  lineup: (Array.isArray(e.lineup) ? e.lineup : []).map(g => str(g,80)).filter(Boolean).slice(0,40),
  price: str(e.price,60), image: /^https:\/\/[^\s]+$/i.test(String(e.image||'')) ? String(e.image).slice(0,500) : '', ticketUrl: url(e.ticketUrl), description: str(e.description,800),
  source: 'community'
};
const file = 'events.json';
const list = JSON.parse(fs.readFileSync(file, 'utf8'));
if (list.some(x => x.id === clean.id)) { console.log('Schon vorhanden'); process.exit(0); }
if (list.some(x => x.title.toLowerCase() === clean.title.toLowerCase() && x.isoStart === clean.isoStart && x.city === clean.city)) { console.error('Duplikat'); process.exit(3); }
list.push(clean);
fs.writeFileSync(file, JSON.stringify(list, null, 2) + '\n');
console.log('Hinzugefügt:', clean.title);
