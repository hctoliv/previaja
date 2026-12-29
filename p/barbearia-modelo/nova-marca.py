#!/usr/bin/env python3
"""Nova barbearia a partir do modelo.
1. Criar p/<slug>/marca.js, cópia de p/barbearia-modelo/marca.js preenchida, com
   demonstracao: false, titulo_pagina e um aviso a dizer que é proposta e não o site oficial.
   Só dados públicos: o que faltar fica vazio (preco "", minutos 0, equipa [], whatsapp "").
2. python3 p/barbearia-modelo/nova-marca.py <slug>
   Gera p/<slug>/index.html. O estilo e o código são partilhados (base.css, base.js, pagina.html).
   Fotografias em p/<slug>/fotos/ e logótipo em p/<slug>/logo.svg, sempre os reais da barbearia.
Opcional: p/<slug>/og.jpg (1200x630) para a imagem do link."""
import sys, re, pathlib, hashlib
from html import escape as e
# a versão no endereço evita que o navegador misture ficheiros antigos com novos
versao = lambda f: hashlib.md5(f.read_bytes()).hexdigest()[:8]
aqui = pathlib.Path(__file__).resolve().parent
for slug in sys.argv[1:]:
    d = aqui.parent/slug; t = (d/'marca.js').read_text()
    campo = lambda c: re.search(c + r':\s*"([^"]+)"', t)[1]
    if re.search(r'demonstracao:\s*true', t): sys.exit(slug + ': demonstracao tem de ser false')
    nome, frase = campo('titulo_pagina'), campo('frase'); campo('aviso')
    meta = f'<title>{e(nome)}</title>\n<meta property="og:title" content="{e(nome)}">\n<meta property="og:description" content="{e(frase)} Proposta de site.">'
    if (d/'og.jpg').exists(): meta += f'\n<meta property="og:image" content="https://hctoliv.github.io/previaja/p/{slug}/og.jpg">'
    h = (aqui/'pagina.html').read_text().replace('<!--META-->', meta)
    for f in ['base.css','base.js']: h = h.replace(f'"{f}"', f'"../barbearia-modelo/{f}?v={versao(aqui/f)}"')
    h = h.replace('"marca.js"', f'"marca.js?v={versao(d/"marca.js")}"')
    (d/'index.html').write_text(h); print('ok', slug)
