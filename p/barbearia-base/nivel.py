"""Monta p/<novo>/ a partir de p/<velho>/ com o palco 3D. Uso: importar e chamar monta(...)"""
import shutil, pathlib
P = pathlib.Path(__file__).parent.parent; B = P/'barbearia-base'
def passo(t, p, src, alt, foco, g='', video=''):
    f = f' data-foco="{foco[0]},{foco[1]}" style="object-position:{foco[0]*100:.0f}% {foco[1]*100:.0f}%"'
    m = (f'<video data-cena muted loop playsinline preload="none" poster="m/{src}" data-src="m/{video}" aria-label="{alt}"{f}></video>' if video
         else f'<img src="m/{src}" alt="{alt}" loading="lazy"{f}{f" data-g=m/{g}" if g else ""}>')
    return f'    <article class="passo">{m}<div><h2>{t}</h2><p>{p}</p></div></article>'
def monta(velho, novo, h1, p, passos, sinal_alt, fim, css="", js="", troca=(), botoes=None, ini="<section id=\"inicio\"", corta=(), velha=False):
    v, n = P/velho, P/novo; (n/'m').mkdir(parents=True, exist_ok=True)
    for f in (v/'m').iterdir():
        if f.is_file() and not (n/'m'/f.name).exists(): shutil.copy(f, n/'m'/f.name)
    for x in passos:
        if '/' in x[2]: (n/'m'/x[2]).parent.mkdir(exist_ok=True); shutil.copy(v/'m'/x[2], n/'m'/x[2])
    shutil.copy(v/'dados.json', n/'dados.json')
    h = (v/'modelo.html').read_text().replace(f'/p/{velho}/m/og', f'/p/{novo}/m/og')
    a = h.index(ini); b = h.index(fim)
    botoes = botoes or '<a class="botao grande" href="#marcar">Marcar hora {{SETA}}</a><a class="botao grande vaz" href="#servicos">Ver serviços</a>'
    h = h[:a] + f'''<section id="inicio"><div class="tela">
  <div class="capa"><div class="sinal"><img src="m/palco.webp" alt="{sinal_alt}" fetchpriority="high"></div>
    <div class="fala"><h1>{h1}</h1><p>{p}</p><div class="acoes">{botoes}</div></div></div>
''' + '\n'.join(passo(*x) for x in passos) + '''
  <canvas aria-hidden="true"></canvas><div class="fio" aria-hidden="true"><i></i></div>
</div></section>

''' + h[b:]
    for x, y in corta: i = h.index(x); h = h[:i] + h[h.index(y, i):]
    for x, y in troca:
        assert x in h, x[:80]; h = h.replace(x, y)
    import re; ids=set(re.findall(r'id="([^"]+)"',h)); h=re.sub(r'href="#([a-z]+)"',lambda m:m[0] if m[1] in ids else 'href="#inicio"',h)
    (n/'modelo.html').write_text(h)
    (n/'estilo.css').write_text((v/'estilo.css').read_text() + (B/'palco.css').read_text() + css)
    (n/'cena.js').write_text(js + ((v/'cena.js').read_text() + '\nwindow.cenaVelha=window.cenaExtra;\n' if velha else '') + (B/'realce.js').read_text() + (B/'palco.js').read_text())
    if not (n/'m'/'palco.webp').exists():
        from PIL import Image; Image.new('RGBA', (16, 10)).save(n/'m'/'palco.webp')
