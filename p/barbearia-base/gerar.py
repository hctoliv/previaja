"""Gera p/<pasta>/index.html a partir de p/<pasta>/{modelo.html,dados.json} + base.css + base.js.
Uso: python3 gerar.py colombiano
Tudo fica dentro do index.html, para uma página em cache nunca ficar com CSS/JS trocado.
Regra: nunca apagar ficheiros de m/ depois de publicar."""
import json, sys, html, pathlib
aqui = pathlib.Path(__file__).parent
p = aqui.parent / sys.argv[1]
D = json.loads((p/'dados.json').read_text())
e = html.escape
seta = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
def dur(m): return f'{m} min' if m < 60 else ('1 h' if m == 60 else f'1 h {m-60}')
def hm(v): return f'{int(v)}:{"30" if v % 1 else "00"}'
def horas(h): return ' e '.join(f'{hm(a)} às {hm(b)}' for a, b in zip(h[::2], h[1::2]))
def linha(s):
    n, pr, m = s[:3]; t = s[3] if len(s) > 3 else ''
    return (f'<li><a href="#marcar" data-servico="{e(n)}"><span class="s-nome">{e(n)}{f"<small>{e(t)}</small>" if t else ""}</span>'
            + (f'<span class="s-min">{dur(m)}</span>' if m else '') + (f'<span class="s-preco">{pr}&nbsp;€</span>' if pr else '') + '</a></li>')
grupos = ''.join(f'<section class="grupo"><h3>{e(g)}</h3><ul>{"".join(map(linha, l))}</ul></section>' if g else "".join(map(linha, l)) for g, l in D['servicos'])
dias = [('Segunda','1'),('Terça','2'),('Quarta','3'),('Quinta','4'),('Sexta','5'),('Sábado','6'),('Domingo','0')]
hor = ''.join(f'<div data-dia="{k}"><dt>{d}</dt><dd>{horas(D["horario"][k]) if D["horario"][k] else "Fechado"}</dd></div>' for d, k in dias if k in D['horario'])
todos = [(g, s) for g, l in D['servicos'] for s in l] + [('Com o Alejandro', s) for s in D.get('premium', [])]
op = ''; ant = None
for g, s in todos:
    if g != ant: op += ('</optgroup>' if ant else '') + f'<optgroup label="{e(g)}">'; ant = g
    op += f'<option value="{e(s[0])}">{e(s[0])}{f" · {s[1]} €" if s[1] else ""}</option>'
op += '</optgroup>'
op = op.replace('<optgroup label="">', '').replace('</optgroup>', '') if not D['servicos'][0][0] else op
troca = {'GRUPOS': grupos, 'PREMIUM': ''.join(map(linha, D.get('premium', []))), 'HORARIO': hor, 'OPCOES': op, 'SETA': seta,
  'BARBEIROS': ''.join(f'<option>{e(b)}</option>' for b in D.get('barbeiros', [])),
  'EQUIPA': ''.join(f'<li>{e(b)}</li>' for b in D.get('barbeiros', [])),
  'CSS': (p/'estilo.css' if (p/'estilo.css').exists() else aqui/'base.css').read_text(), 'JS': ((p/'cena.js').read_text() if (p/'cena.js').exists() else '') + (aqui/'base.js').read_text(),
  'DADOS': json.dumps({k: D[k] for k in ('whatsapp','horario','premium','nome') if k in D}, ensure_ascii=False),
  'TEL': D['telefone'].replace(' ','')}
troca |= {k.upper(): e(v) for k, v in D.items() if isinstance(v, str)}
h = (p/'modelo.html').read_text()
for _ in range(2):
    for k, v in troca.items(): h = h.replace('{{'+k+'}}', v)
assert '{{' not in h, h[h.index('{{'):][:40]
(p/'index.html').write_text(h); print(len(h))
