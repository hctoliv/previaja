"""Gera catalogo.json a partir da lista crua do sistema de estoque da loja (ogestor).

Uso:  node tools/baixar-estoque.js  (salva tools/estoque-bruto.json)
      python3 tools/gerar-catalogo.py
"""
import json, re, os, datetime

AQUI = os.path.dirname(os.path.abspath(__file__))
bruto = json.load(open(os.path.join(AQUI, 'estoque-bruto.json')))

# família, estilo e cilindrada (cc) por prefixo do modelo
FAMILIAS = [
    (r'^NMAX', 'NMAX 160', 'Scooter'), (r'^ELITE', 'Elite 125', 'Scooter'), (r'^NEO', 'Neo 125', 'Scooter'),
    (r'^ADV', 'ADV 150', 'Scooter'), (r'^PCX', 'PCX', 'Scooter'), (r'^FLUO', 'Fluo 125', 'Scooter'),
    (r'^BURGMAN', 'Burgman 125', 'Scooter'), (r'^LEAD', 'Lead 110', 'Scooter'), (r'^SH ', 'SH', 'Scooter'),
    (r'^CITYCOM', 'Citycom 300', 'Scooter'),
    (r'^BIZ', 'Biz', 'Cub'), (r'^POP', 'Pop 110', 'Cub'),
    (r'^CG 160', 'CG 160', 'Street'), (r'^CG 150', 'CG 150', 'Street'), (r'^CG 125', 'CG 125', 'Street'),
    (r'^YBR 125|YBR125', 'Factor 125', 'Street'), (r'^YBR', 'Factor 150', 'Street'),
    (r'^YS (150|FZ ?15)', 'Fazer 150', 'Street'), (r'^(FAZER|YS)', 'Fazer 250', 'Street'),
    (r'^XMAX', 'XMAX 250', 'Scooter'), (r'^(CBX|CB 300)', 'CB 300 / Twister', 'Street'),
    (r'^EN', 'Yes 125', 'Street'), (r'^RIVA', 'Riva 150', 'Street'), (r'^DK', 'DK 150', 'Street'),
    (r'^MASTER', 'Master Ride 150', 'Street'),
    (r'^(XRE)', 'XRE', 'Trail'), (r'^(BROS|NXR)', 'Bros', 'Trail'), (r'CROSSER', 'Crosser 150', 'Trail'),
    (r'LANDER', 'Lander 250', 'Trail'), (r'TENERE', 'Ténéré 250', 'Trail'),
    (r'^MT-03', 'MT-03', 'Naked'), (r'DOMINAR', 'Dominar 400', 'Naked'),
    (r'^INTRUDER', 'Intruder 125', 'Custom'),
]
BONITO = {'ESI': 'ESi', 'ESDI': 'ESDi', 'ESDD': 'ESDD', 'ABS': 'ABS', 'SE': 'SE', 'ES': 'ES', 'ESD': 'ESD', 'KS': 'KS', 'EX': 'EX',
          'I': 'i', '110I': '110i', '150I': '150i', '300I': '300i', 'HD': 'HD', 'ED': 'ED', 'MT-03': 'MT-03', 'MT03': '', 'FZ25': 'FZ25',
          'CB': 'CB', 'CG': 'CG', 'XRE': 'XRE', 'NXR': 'NXR', 'XTZ': 'XTZ', 'ADV': 'ADV', 'PCX': 'PCX', 'SH': 'SH', 'NMAX': 'NMAX',
          'YBR': 'YBR', 'YS': 'YS', 'EN': 'EN', 'DK': 'DK', 'C': 'C', 'F': 'F', 'AN125': 'AN125', '300R': '300R', 'D': '', 'CBX': 'CBX', 'YBR125': '', 'YS250': '', 'XMAX': 'XMAX', 'TENERE': 'Ténéré', 'K1': 'K1', 'E': 'E', '125I': '125i', 'FZ15': 'FZ15', 'FZ': 'FZ'}
COR = {'Preta': '#141414', 'Vermelha': '#C8102E', 'Branca': '#F2F2F2', 'Azul': '#1F4FB8', 'Cinza': '#7C7F86', 'Prata': '#BFC3C8',
       'Amarela': '#FFD000', 'Marrom': '#6B4226', 'Roxa': '#6A2C91', 'Verde': '#2E8B57', 'Dourada': '#C9A227', 'Bege': '#D8C7A5', 'Laranja': '#F26A1B'}

def limpa(nome):
    toks = nome.split()
    marca, resto = toks[0], toks[1:]
    if marca == 'YAMAHA' and resto[:2] == ['AXIS', 'BAJAJ']:  # cadastro trocado no sistema
        marca, resto = 'BAJAJ', resto[2:]
    vistos, out = set(), []
    for t in resto:
        if t in vistos: continue
        vistos.add(t); out.append(t)
    modelo = ' '.join(out)
    return marca.title(), modelo

def bonito(modelo):
    r = []
    for t in modelo.split():
        if t in BONITO:
            if BONITO[t]: r.append(BONITO[t])
        elif re.fullmatch(r'[\d.]+', t): r.append(t)
        else: r.append(t.title())
    return ' '.join(r)

itens, ignorados = [], []
for i, x in enumerate(bruto):
    marca, modelo = limpa(x['nome'])
    if marca == 'Ford':
        ignorados.append(x['nome']); continue
    fam, est = None, None
    for rx, f, e in FAMILIAS:
        if re.search(rx, modelo): fam, est = f, e; break
    if not fam: fam, est = bonito(modelo), 'Street'
    comb = x['comb'].replace('Álcool E Gasolina', 'Flex').replace(' E ', ' e ')
    itens.append({'id': i + 1, 'marca': marca, 'modelo': bonito(modelo), 'familia': fam, 'estilo': est, 'ano': int(x['ano']),
                  'cor': x['cor'], 'hex': COR.get(x['cor'], '#888'), 'comb': comb, 'placa': x['placa']})

itens.sort(key=lambda m: (-m['ano'], m['familia'], m['modelo']))
saida = {'atualizado': datetime.date.today().isoformat(), 'total': len(itens), 'motos': itens}
json.dump(saida, open(os.path.join(AQUI, '..', 'catalogo.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('motos', len(itens), 'ignorados', ignorados)
from collections import Counter
print(Counter(m['familia'] for m in itens).most_common())
print(Counter(m['estilo'] for m in itens))
print(sorted({m['modelo'] for m in itens}))
