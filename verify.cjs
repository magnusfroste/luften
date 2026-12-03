/* verify.cjs – kontrollerar Luftens faktaunderlag, svarslogik och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: rätt svar först i varje rad */
const FACIT = [
  ['Kväve', 'Syre', 'Koldioxid'],
  ['Ungefär 21 av 100 delar', 'Ungefär 78 av 100 delar', 'Ungefär 1 av 100 delar'],
  ['Syre', 'Kväve', 'Helium'],
  ['Koldioxid', 'Kväve', 'Vätgas'],
  ['Argon och små mängder andra gaser', 'Bara syre', 'Bara vatten'],
  ['Syre', 'Kväve', 'Koldioxid'],
  ['Det slocknar när syret tar slut', 'Det brinner starkare och starkare', 'Det brinner för alltid'],
  ['Koldioxid och vattenånga', 'Bara syre', 'Kväve och helium'],
  ['Järnet reagerar med syre och vatten', 'Järnet reagerar med kväve', 'Järnet smälter av solen'],
  ['Syret kommer inte fram', 'Filtens vatten brinner upp', 'Det blir för kallt i luften'],
  ['Koldioxid', 'Syre', 'Kväve'],
  ['Syre', 'Koldioxid', 'Argon'],
  ['Träden bildar syre och tar upp koldioxid', 'Träden bildar kväve', 'Träden tar upp allt syre'],
  ['Syret används och det bildas koldioxid', 'Syret blir fler', 'Syret förvandlas till kväve'],
  ['En blandning av flera gaser', 'Ett enda grundämne', 'En vätska som vi inte ser']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (u.ratt !== 0) fel.push(`uppgift ${i + 1}: rätt index ${u.ratt}, väntat 0`);
    if (JSON.stringify(u.svar) !== JSON.stringify(FACIT[i])) fel.push(`uppgift ${i + 1}: svaren stämmer inte med facit`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    const ratt = u.svar[u.ratt];
    if (u.q.toLowerCase().includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta: sammansättningen som appen påstår */
const text = alla.map((u) => u.bra + ' ' + u.fel2).join(' ');
if (!/78/.test(text) || !/21/.test(text)) fel.push('sammansättningen 78/21 står inte i förklaringarna');

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Luftens egenskaper och sammansättning.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('KE.4-6.1.4')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
