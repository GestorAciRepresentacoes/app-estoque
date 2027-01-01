#!/usr/bin/env python3
"""Gera novo/index.html (visual 2.0) a partir do index.html do app atual.
Rodar de novo sempre que o index.html mudar: python3 tools/novo.py
As funções ficam num lugar só; aqui entram o visual, o início, as pendências, o menu Mais e a tela de produto."""
import re, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = os.path.join(R, 'tools')
rd = lambda p: open(p, encoding='utf-8').read()
s = rd(os.path.join(R, 'index.html'))
def r(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80]); s = s.replace(a, b)
# início do app antigo -> menu Mais
i = s.index('<section id="tPainel"'); j = s.index('</section>', i) + len('</section>'); velho = s[i:j]
miolo = velho[velho.index('<div class="tiles">'):velho.rindex('</div>', 0, velho.rindex('</section>'))]
adm = '<button class="tile" id="tileAdmin" style="display:none" onclick="abrirAdmin()"><div class="ico" style="background:#12204A"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/></svg></div><div><b>Acessos e celulares</b><span class="muted">Aprovar e criar acesso</span></div></button>\n    '
k = miolo.index('</div>\n    <button class="card" id="cardAdmin"'); miolo = miolo[:k] + adm + miolo[k:]
miolo = re.sub(r'\n\s*<button class="btn sec" id="btNovo".*?</button>', '', miolo)
s = s[:i] + rd(os.path.join(T, 'novo-telas.html')).replace('@@ANTIGO@@', miolo) + s[j:]
# caminhos: a cópia fica uma pasta abaixo
r('href="manifest.webmanifest"', 'href="../manifest.webmanifest"'); r('href="icon-192.png"', 'href="../icon-192.png"'); r('href="apple-touch-icon.png"', 'href="../apple-touch-icon.png"')
r('<img src="icon-192.png"', '<img src="../icon-192.png"'); r('href="lista/"', 'href="../lista/"'); r("fetch('lista/sug.json'", "fetch('../lista/sug.json'"); r("register('sw.js')", "register('../sw.js')")
# quem ainda não usa o visual novo (usaNovo, no index.html) volta para o antigo
r("if (usaNovo(u) && guardado('visual') !== 'antigo') { irNovo(); return; }", ''); r("  if (guardado('visualNovo')) { location.replace('novo/'); return; }\n", '')
r("  document.getElementById('btNovo').style.display = usaNovo(USER) ? '' : 'none';\n", '')
r("PIN=p; USER=u; guardar('pin',p);", "PIN=p; USER=u; guardar('pin',p); if (!usaNovo(u)) { guardar('visualNovo', null); location.replace('../'); return; } if (!u.dono) u.metas = false;")   # metas: por enquanto só o dono vê no visual novo (pedido do Kaique, 01/01/2027)
# cores
for a, b in {'1D4ED8':'1F56C4','111827':'14192B','0B0F14':'12204A','1F2937':'24356B','374151':'3A4358','4B5563':'5A6278','6B7280':'5A6278','F3F4F6':'F1F3F9','E5E7EB':'E0E4EF','D1D5DB':'C9D0E2','F9FAFB':'F4F6FB','EFF6FF':'E9EDF8','16A34A':'1E7B3E','15803D':'1B6B37'}.items():
    s = re.sub('#' + a, '#' + b, s, flags=re.I)
s = s.replace('rgba(11,15,20', 'rgba(18,32,74')
r('</style>\n</head>', '\n' + rd(os.path.join(T, 'novo.css')) + '</style>\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700&display=swap">\n</head>')
r('</body>\n</html>', '<script>\n' + rd(os.path.join(T, 'novo.js')) + '</script>\n</body>\n</html>')
os.makedirs(os.path.join(R, 'novo'), exist_ok=True)
open(os.path.join(R, 'novo', 'index.html'), 'w', encoding='utf-8').write(s.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- GERADO por tools/novo.py. Não editar aqui: mudar o index.html ou os arquivos de tools/ e gerar de novo. -->', 1))
print('novo/index.html', len(s))
