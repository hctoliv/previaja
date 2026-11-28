"""Monta catalogo.html reaproveitando cabeçalho, rodapé e <head> da index.html."""
import os, re
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
idx = open(os.path.join(R, 'index.html')).read()
main = open(os.path.join(R, 'tools', 'catalogo-main.html')).read()

head = idx[:idx.index('<body>')]
head = re.sub(r'<title>.*?</title>', '<title>Catálogo de motos seminovas | Itaquera Motos</title>', head)
head = re.sub(r'<meta name="description" content=".*?">', '<meta name="description" content="Catálogo completo das motos seminovas da Itaquera Motos: Honda, Yamaha, Suzuki e mais. Filtre por modelo, ano e cor e peça fotos e preço no WhatsApp.">', head)
head = re.sub(r'<meta property="og:title" content=".*?">', '<meta property="og:title" content="Catálogo | Itaquera Motos">', head)
head = re.sub(r'<script type="application/ld\+json">.*?</script>\n', '', head, flags=re.S)

header = idx[idx.index('<header class="hdr"'):idx.index('</header>') + len('</header>')]
header = header.replace('href="#topo"', 'href="./"')
for a in ['ofertas', 'venda', 'financie', 'contato']:
    header = header.replace(f'href="#{a}"', f'href="./#{a}"')
header = header.replace('<a href="#estoque">Estoque</a>', '<a href="catalogo.html" aria-current="page">Catálogo</a>')
header = header.replace('<header class="hdr" id="topo">', '<header class="hdr solid" id="topo">')

foot = idx[idx.index('<footer class="ftr">'):idx.index('<script src="main.js"')]
html = head + '<body class="page-cat">\n\n' + header + '\n\n' + main + '\n' + foot + '<script src="catalogo.js" defer></script>\n</body>\n</html>\n'
open(os.path.join(R, 'catalogo.html'), 'w').write(html)
print('ok', len(html))
