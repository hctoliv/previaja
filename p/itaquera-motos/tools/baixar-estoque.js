const { chromium } = require('playwright'); const fs = require('fs');
const OUT = 'tools/estoque-bruto.json';
(async () => { const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1280, height: 900 } });
 await pg.goto('http://ogestor2.hospedagemdesites.ws/site/gsl28/Estoque.aspx', { waitUntil: 'networkidle', timeout: 120000 });
 const parse = () => pg.evaluate(() => {
  const t = document.body.innerText.replace(/ /g, ' ').split('\n').map(s => s.trim()).filter(Boolean); const o = [];
  for (let i = 0; i < t.length - 2; i++) {
   const m = t[i].match(/^(.+?)\s+(\d{4})$/); const n = t[i + 1].match(/^(.+?), (.+?), Placa Final (\d)$/);
   if (m && n && /^R\$/.test(t[i + 2])) o.push({ nome: m[1].replace(/\s+/g, ' '), ano: m[2], cor: n[1], comb: n[2], placa: n[3], preco: t[i + 2].replace(/^R\$\s*/, '') });
  }
  return o; });
 const all = []; let p = 1, last = '';
 while (p < 40) {
  const it = await parse(); const sig = JSON.stringify(it.slice(0, 3));
  if (sig === last) break; last = sig; all.push(...it); console.log('pagina', p, it.length);
  const nx = await pg.$('a[href*="Page$Next"]'); if (!nx) break;
  await Promise.all([pg.waitForLoadState('networkidle').catch(() => {}), pg.evaluate(() => __doPostBack('ctl00$cphGSL28_Body$GridView1', 'Page$Next'))]);
  await pg.waitForFunction(s => { const x = document.body.innerText; return !x.includes(s); }, it[0] ? it[0].nome + ' ' : '###', { timeout: 30000 }).catch(() => {});
  await pg.waitForTimeout(1500); p++;
 }
 fs.writeFileSync(OUT, JSON.stringify(all, null, 1)); console.log('total', all.length); await br.close(); })();
