// ===================== VISUAL 2.0 (gerado por tools/novo.py; as funções são as mesmas do app antigo) =====================
var N = { d: {}, t: {}, erro: {} };
function nIc(d, c, s){ return '<svg aria-hidden="true" width="'+(s||26)+'" height="'+(s||26)+'" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="'+d+'"/></svg>'; }
var NI = { grupo:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', calc:'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01', lupa:'M11 4a7 7 0 1 0 .1 0M20 20l-4-4', casa:'m4 11 8-7 8 7v9h-5v-6H9v6H4z', graf:'M4 20h16M7 16v-5M12 16V5M17 16V9', cam:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9v6M12 9v6M16 9v6', lista:'M9 6h11M9 12h11M9 18h11M4 6l1 1 1.500-2M4 12l1 1 1.500-2M4 18l1 1 1.500-2', mais:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
  troca:'M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4', carro:'M3 4h2.500l2.200 11h10.600L20.500 7.500H6.300M9 19a1 1 0 1 0 .1 0M17 19a1 1 0 1 0 .1 0', bal:'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.500 3.500 0 0 0 6 0L5 7ZM19 7l-3 7a3.500 3.500 0 0 0 6 0l-3-7Z', doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 14l2 2 4-4', caixa:'m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9',
  gente:'M9 5a3 3 0 1 0 .1 0M3.500 19c0-3.500 2.500-5.500 5.500-5.500s5.500 2 5.500 5.500M16 6a2.500 2.500 0 1 1 0 5M17 14c2 .5 3.500 2.200 3.500 5', alvo:'M12 4a8 8 0 1 0 .1 0M12 8.500a3.500 3.500 0 1 0 .1 0M12 12l7-7M16.500 5H19v2.500' };
function nAntigo(){ guardar('visual', 'antigo'); guardar('visualNovo', null); location.replace('../'); }

// barra de baixo
var nNav = document.createElement('nav'); nNav.className = 'n-nav'; nNav.setAttribute('aria-label', 'Principal');
function nGal(){ return !!USER && USER.nome === 'Galpão'; }   // Galpão (Daniel): o app dele é, na prática, só transferência
function nNavMonta(){
  nNav.innerHTML = (nGal() ? [['tPainel','Início','casa','irPainel()'],['tPed','Pedidos','lista','abrirPedidos()'],['','Transferir','cam',"abrirScan('transferir')"],['x','Consultar','lupa',"abrirScan('consultar')"],['tMais','Mais','mais','nMais()']]
    : perfilLoja() ? [['tPainel','Início','casa','irPainel()'],['x','Galpão','caixa','abrirVitrine()'],['','Escanear','cam',"abrirScan('consultar')"],['x','Quebra','taca',"abrirScan('quebra')"],['tMais','Mais','mais','nMais()']]
    : [['tPainel','Início','casa','irPainel()'],['tVendas','Vendas','graf','abrirVendasDia()'],['','Escanear','cam',"abrirScan('consultar')"],['tPendN','Pendências','lista',"nPendencias('Tudo')"],['tMais','Mais','mais','nMais()']])
    .map(function(b){ return '<button data-t="'+b[0]+'" class="'+(b[0]?'':'n-cam')+'" onclick="'+b[3]+'">'+(b[0]?nIc(NI[b[2]],'',24):'<span>'+nIc(NI[b[2]],'',28)+'</span>')+b[1]+'</button>'; }).join('');
}
document.body.appendChild(nNav);
var telaBase = tela;
tela = function(id){ telaBase(id); nNav.classList.toggle('on', !!USER && !(id === 'tPed' && !nGal()) && (nGal() ? ['tPainel','tPed','tMais'] : perfilLoja() ? ['tPainel','tMais'] : ['tPainel','tVendas','tPendN','tMais']).indexOf(id) >= 0); nNav.querySelectorAll('button').forEach(function(b){ var on = b.dataset.t === id; b.classList.toggle('sel', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); };
Object.assign(NI, { taca:'M7 3h10l-1 8a4 4 0 0 1-8 0L7 3ZM12 15v5M8 21h8M12 3l-1.500 3.500L13 8l-1 3', nota:'M3 7h18v10H3zM12 9.500a2.500 2.500 0 1 0 .1 0M6 10v4M18 10v4', estrela:'M12 3.500l2.600 5.300 5.900.8-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800L3.500 9.600l5.900-.8z', relogio:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2', cadeado:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3' });
// [grupo, [nome, ícone, cor, função, botão antigo que diz se este acesso vê (ou uma função), aviso]]
var N_MENU = [
  ['Estoque', [['Consultar','cam','#1F56C4',"abrirScan('consultar')"], ['Transferir','troca','#1F56C4',"abrirScan('transferir')",'tileTransf'], ['Repor hoje','troca','#1E7B3E','abrirRh()','tileRh'], ['Contagem rápida','lista','#1E7B3E','abrirCr()','tileCr'], ['Balanço','bal','#B54B0B','abrirBalancos()','tileBal'], ['Quebra','taca','#C4321F',"abrirScan('quebra')",'tileQuebra']]],
  ['Galpão e compras', [['Chegou no Galpão','caixa','#1E7B3E','abrirVitrine()','tileVit'], ['Pedidos das lojas','lista','#1F56C4','abrirPedidos()',function(){ return vitPodeSeparar(); }], ['Conferir nota','doc','#1E7B3E','abrirConferencia()','tileConf'], ['Modo showroom','cam','#0F766E','abrirShow()','tileCp','Só você'], ['Compras','carro','#0F766E','abrirCp()','tileCp','Só você'], ['Calculadora de preço','calc','#0F766E','abrirCalc()','tileCalc'], ['Grupos de produtos','grupo','#1F56C4','abrirGrupos()','tileFam']]],
  ['Vendas e equipe', [['Vendas','graf','#1F56C4','abrirVendasDia()','tileVendas'], ['Fechar caixa','nota','#1E7B3E','abrirFechamento()',function(){ return podeFech(); },'Você e Amanda'], ['Metas da equipe','alvo','#A31D5D','abrirMetas()','tileMetas'], ['Pontos no app','estrela','#B54B0B','abrirPt()','tilePt','Só você'], ['Presença','relogio','#1F56C4','abrirPres()','tilePres','Você e Amanda'], ['Sem venda','relogio','#5A6278','abrirSemVenda()','tileSemV']]],
  ['Clientes', [['Lista escolar','doc','#1F56C4','abrirLista()','tileLista']]],
  ['Administração', [['Acessos e celulares','cadeado','#12204A','abrirAdmin()','tileAdmin'], ['Relatórios','graf','#5A6278','abrirRelatorios()','tileRel']]]
];
function nMais(){
  document.getElementById('nMaisLista').innerHTML = N_MENU.map(function(g){
    var l = g[1].filter(function(b){ return !b[4] || (typeof b[4] === 'function' ? b[4]() : document.getElementById(b[4]).style.display !== 'none'); });
    return l.length ? '<section class="n-g"><h2>'+g[0]+'</h2><div>' + l.map(function(b){ return '<button onclick="'+b[3]+'">'+nIc(NI[b[1]], b[2])+'<span>'+b[0]+(b[5] && USER.dono ? '<small>'+b[5]+'</small>' : '')+'</span></button>'; }).join('') + '</div></section>' : '';
  }).join('');
  tela('tMais');
}

// a tela antiga decide quais botões cada acesso vê; as buscas dela não rodam aqui, porque o início novo faz as próprias
var irPainelAntigo = irPainel;
irPainel = function(){
  nNavMonta(); document.body.classList.toggle('n-gal', nGal());
  var s = srv, b = mostrarOfertaBio; srv = function(){ return new Promise(function(){}); }; mostrarOfertaBio = function(){};
  try { irPainelAntigo(); } finally { srv = s; mostrarOfertaBio = b; }
  ['cardAdmin','cardPed','cardPend','linkQuebra'].forEach(function(id){ document.getElementById(id).style.display = 'none'; });
  document.getElementById('tileAdmin').style.display = USER.dono || USER.libera ? '' : 'none';
  document.getElementById('nQuem').textContent = nGal() ? 'Estoque Central' : USER.admin || USER.dono ? 'Gerência, todas as lojas' : (vitLojaFixa() ? pedNomeLoja(vitLojaFixa()) : 'Top Mix');
  mostrarOfertaBio(); nDesenha(); nCarrega(false);
};
function nBusca(){
  var v = document.getElementById('nQ').value.trim(); if (!v) return;
  modo = nGal() ? 'transferir' : 'consultar'; document.getElementById('scanTitulo').textContent = nGal() ? 'Transferir para loja' : 'Consultar estoque'; document.getElementById('resultados').innerHTML = ''; document.getElementById('scanErro').innerHTML = '';
  document.getElementById('leitor').innerHTML = '<div class="aviso-cam">Para escanear, toque em <b>Ligar câmera</b>.</div>'; pintarRepetir(); tela('tScan');
  document.getElementById('busca').value = v; document.getElementById('nQ').value = ''; buscarCampo();
}
// buscas do início: cada uma aparece quando chega; repetem no máximo a cada poucos minutos
function nPega(k, min, forca, args){
  if (!forca && N.t[k] && Date.now() - N.t[k] < min * 60000) return;
  N.t[k] = Date.now(); var de = USER.nome;
  srv.apply(null, args).then(function(r){ if (!USER || USER.nome !== de) return; N.d[k] = r; N.erro[k] = null; nDesenha(); })
    .catch(function(m){ N.t[k] = 0; N.erro[k] = String(m); nDesenha(); });
}
function nCarrega(f){
  if (N.quem !== USER.nome) { N = { d: {}, t: {}, erro: {}, quem: USER.nome }; f = true; nDesenha(); }
  if (USER.admin) nPega('vendas', 5, f, ['vendasDia', PIN]);
  if (vitPodeSeparar() || perfilLoja()) nPega('ped', 1, f, ['vitrinePedidos', PIN]);
  if (USER.dono || USER.libera) nPega('blq', 1, f, ['bloqueios', PIN]);
  if (!perfilLoja() && USER.so !== 'consulta') nPega('pend', 1, f, ['transfResumo', PIN]);
  if (USER.admin) nPega('lista', 3, f, ['listaEnviadas', PIN]);
  if (podeFech()) nPega('caixa', 30, f, ['fechamentos', PIN, nOntem()]);
  if (podeFech()) nPega('pres', 5, f, ['presencaEquipe', PIN]);
  if (USER.metas) nPega('metas', 5, f, ['metas', PIN, 'dia', '']);
}
function nPl(n, um, varios){ return n + ' ' + (n === 1 ? um : varios); }
function nOntem(){ var d = new Date(hojeIso() + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() - 1); return d.toISOString().slice(0, 10); }
var N_COR = { Listas: ['#FFE4DF', '#A82A18'], Estoque: ['#FFEFC4', '#6E4E00'], Caixa: ['#DFE9FF', '#1A479F'], Acessos: ['#E4EAF8', '#12204A'] };
var N_ORIG = { 'Repor hoje': 'pelo Repor hoje', 'Consulta': 'pela Consulta', 'Vitrine': 'pelo Chegou no Galpão' };
// cada pendência: grupo, etiqueta, quando, título, texto e até dois botões [nome, função]
function nItens(){
  var l = [], d = N.d;
  (d.lista || []).filter(function(x){ return x.situacao === 'Nova'; }).forEach(function(x){
    var tel = String(x.contato || '').replace(/\D/g, ''); if (tel && tel.length <= 11) tel = '55' + tel;
    l.push({ g: 'Listas', tag: 'Lista escolar', q: x.quando, t: [x.escola, x.serie].filter(Boolean).join(', '), x: 'Mandou a lista e espera o orçamento.' + (x.contato ? ' Contato: ' + x.contato + '.' : ''), b: [['Ver a lista', abrirEnviadas]].concat(tel ? [['WhatsApp', function(){ window.open('https://wa.me/' + tel, '_blank', 'noopener'); }]] : []) }); });
  if (d.blq) {
    if (d.blq.travado) l.push({ g: 'Acessos', tag: 'Trava de segurança', q: '', t: 'Novos acessos estão travados', x: 'Houve muitas tentativas de PIN erradas.', b: [['Ver e liberar', abrirAdmin]] });
    d.blq.pendentes.forEach(function(x){ l.push({ g: 'Acessos', tag: 'Celular novo', q: x.quando ? quando(x.quando) : '', t: 'Aprovar celular de ' + x.nome, x: 'Entrou com o PIN certo. Aparelho: ' + aparelho(x.ua) + '.', b: [['Aprovar', function(){ nLibera(x, 'aprovar'); }], ['Recusar', function(){ if (confirm('Recusar o celular de ' + x.nome + '?')) nLibera(x, 'recusar'); }]] }); });
    if (d.blq.lista.length) l.push({ g: 'Acessos', tag: 'Bloqueado', q: '', t: nPl(d.blq.lista.length, 'celular bloqueado', 'celulares bloqueados'), x: 'Errou o PIN 3 vezes.', b: [['Ver', abrirAdmin]] });
  }
  nPedGrupos(d.ped).forEach(function(x){ var n = x.itens.length;
    l.push({ g: 'Estoque', tag: 'Pedido da loja', q: x.quando, t: nPl(n, 'produto para separar', 'produtos para separar'), x: pedNomeLoja(x.loja) + ', ' + x.quem.join(', ') + ', ' + (N_ORIG[x.origem] || 'pelo app') + '.' + (x.marc ? ' ' + x.marc + ' de ' + n + ' já marcados.' : ''), b: [['Separar', abrirPedidos]] }); });
  if (d.pend) { var tot = d.pend.lojas.reduce(function(s, x){ return s + x.itens.length; }, 0), a = d.pend.aut, feita = a && a.pendentes && a.pendentes >= tot;
    d.pend.lojas.forEach(function(x){ if (!x.itens.length) return; var nm = x.itens.slice(0, 2).map(function(i){ return i.nome || i.codigo; }).join(', '), mais = x.itens.length - 2;
      l.push({ g: 'Estoque', tag: 'Transferência', q: feita ? 'autorizada ' + a.quando : '', t: nPl(x.itens.length, 'produto', 'produtos') + ' para a ' + x.nome, x: feita ? (USER.dono ? 'Já autorizada. Para lançar no Microvix, diga ao Claude: pode transferir.' : 'Já autorizada, esperando o lançamento no Microvix.') : nm + (mais > 0 ? ' e mais ' + mais : '') + '.', b: [[feita || !USER.dono ? 'Ver os itens' : 'Ver e autorizar', abrirTransfAut]] }); }); }
  if (d.caixa) d.caixa.lojas.forEach(function(x){
    var vai = function(){ abrirFechamento(nOntem()); };
    x.caixas.forEach(function(c){ if (c.sit !== 'dif' || c.conferido) return; l.push({ g: 'Caixa', tag: 'Fechamento', q: 'ontem', t: 'Caixa de ' + c.quem + ' com diferença', x: x.nome + ': ' + (c.totDif < 0 ? 'faltam ' : c.totDif > 0 ? 'sobram ' : 'formas de pagamento trocadas') + (c.totDif ? brl(Math.abs(c.totDif)) : '') + '.', b: [['Conferir', vai]] }); });
    x.alertas.forEach(function(c){ l.push({ g: 'Caixa', tag: 'Fechamento', q: 'ontem', t: 'Venda sem fechamento de ' + c.quem, x: x.nome + ': ' + brl(c.valor) + (c.fechou ? ' depois do último fechamento.' : ' sem fechar o caixa.'), b: [['Conferir', vai]] }); }); });
  return l;
}
function nLibera(x, acao){ load(true); srv('liberar', PIN, x.chave, acao).then(function(b){ load(false); N.d.blq = b; nDesenha(); }).catch(function(m){ load(false); alert(m); nPega('blq', 0, true, ['bloqueios', PIN]); }); }
var N_PEND = ['lista','ped','pend','blq','caixa'];
function nFaltaPend(){ return N_PEND.filter(function(k){ return N.t[k] && !N.d[k] && !N.erro[k]; }).length; }
function nErroPend(){ return N_PEND.some(function(k){ return N.erro[k]; }); }
function nPendTexto(l){ return l.length ? '' : nFaltaPend() ? 'Conferindo o que espera você…' : nErroPend() ? 'Não consegui conferir tudo. Toque em atualizar.' : 'Tudo resolvido por aqui.'; }
// resumo do início: uma linha por assunto
function nResumo(l){
  var n = function(g){ return l.filter(function(i){ return i.g === g; }); }, h = [], a;
  if ((a = n('Listas')).length) h.push(['Listas', a.length, a.length === 1 ? 'Lista de pai sem resposta' : 'Listas de pais sem resposta', a[0].t]);
  if ((a = n('Estoque')).length) { var p = a.filter(function(i){ return i.tag === 'Pedido da loja'; }).length, t = a.length - p; h.push(['Estoque', a.length, 'Estoque para resolver', [p ? nPl(p, 'pedido para separar', 'pedidos para separar') : '', t ? nPl(t, 'envio na planilha', 'envios na planilha') : ''].filter(Boolean).join(' e ')]); }
  if ((a = n('Caixa')).length) h.push(['Caixa', a.length, 'Caixa para conferir', 'Fechamento de ontem']);
  if ((a = n('Acessos')).length) h.push(['Acessos', a.length, a.length === 1 ? a[0].t : 'Acessos para resolver', a.length === 1 ? a[0].tag : 'Celulares esperando você']);
  return '<div class="n-lista">' + h.map(function(i){ var c = N_COR[i[0]]; return '<button class="n-it" onclick="nPendencias(\''+i[0]+'\')"><b style="background:'+c[0]+';color:'+c[1]+'">'+i[1]+'</b><span>'+esc(i[2])+'<small>'+esc(i[3])+'</small></span></button>'; }).join('') + '</div>';
}
function nPendDesenha(l){
  var f = N.fil || 'Tudo', v = l.filter(function(i){ return f === 'Tudo' || i.g === f; }); N.ac = [];
  document.getElementById('nPendTxt').textContent = l.length ? nPl(l.length, 'coisa espera você', 'coisas esperam você') + (nFaltaPend() ? ', ainda conferindo…' : '') : nPendTexto(l);
  document.getElementById('nPendFil').innerHTML = ['Tudo','Listas','Estoque','Caixa','Acessos'].filter(function(x){ return x === 'Caixa' ? podeFech() : x === 'Acessos' ? USER.dono || USER.libera : true; }).map(function(x){ return '<button aria-pressed="'+(x===f)+'" class="'+(x===f?'sel':'')+'" onclick="N.fil=\''+x+'\';nDesenha()">'+x+'</button>'; }).join('');
  document.getElementById('nPend').innerHTML = v.slice(0, 30).map(function(i){ var c = N_COR[i.g];
    return '<article class="n-pc"><div class="n-lin"><span class="n-tag" style="background:'+c[0]+';color:'+c[1]+'">'+esc(i.tag)+'</span><span style="font-size:14px;color:#5A6278">'+esc(i.q || '')+'</span></div><div><h2>'+esc(i.t)+'</h2><p>'+esc(i.x)+'</p></div><div style="display:flex;gap:10px">' +
      i.b.map(function(b, k){ N.ac.push(b[1]); return '<button class="'+(k?'dois':'')+'" onclick="N.ac['+(N.ac.length-1)+']()">'+esc(b[0])+'</button>'; }).join('') + '</div></article>'; }).join('') +
    (v.length > 30 ? '<div class="n-esp" style="text-align:center">E mais '+(v.length-30)+'</div>' : '') +
    (v.length ? '' : '<div style="padding:56px 20px;text-align:center"><b style="font-size:19px">'+(l.length ? 'Nada em ' + f : nFaltaPend() ? 'Conferindo…' : nErroPend() ? 'Não consegui conferir tudo' : 'Tudo resolvido por aqui')+'</b><div class="n-esp" style="margin-top:6px">'+(nErroPend() && !nFaltaPend() ? 'Toque em atualizar, no topo.' : 'O que precisar de você aparece aqui.')+'</div></div>');
}
// olhinho: esconde o faturamento; a escolha fica guardada neste celular
var N_OLHO = 'M2.500 12s3.500-6.500 9.500-6.500 9.500 6.500 9.500 6.500-3.500 6.500-9.500 6.500S2.500 12 2.500 12zM12 9a3 3 0 1 0 .1 0', N_OLHO_X = 'M4 4l16 16M9.500 5.900A9.500 9.500 0 0 1 12 5.500c6 0 9.500 6.500 9.500 6.500a17 17 0 0 1-3 3.700M6.300 7.800A16.500 16.500 0 0 0 2.500 12s3.500 6.500 9.500 6.500a9.300 9.300 0 0 0 4-.9M10 10a3 3 0 0 0 4 4';
function nOculto(){ return guardado('ocultaV') === '1'; }
function nOlhoHtml(){ var o = nOculto(); return '<button type="button" class="n-olho" aria-pressed="'+o+'" aria-label="'+(o ? 'Mostrar' : 'Esconder')+' o faturamento" onclick="nOlho()">'+nIc(o ? N_OLHO_X : N_OLHO, '', 24)+'</button>'; }
function nOlho(){ guardar('ocultaV', nOculto() ? null : '1'); nOlhoPinta(); nDesenha(); }
function nOlhoPinta(){ document.body.classList.toggle('n-oculto', nOculto()); document.querySelectorAll('[data-olho]').forEach(function(e){ e.innerHTML = nOlhoHtml(); }); }
['tVendas','tVP','tMetas'].forEach(function(id){ document.querySelector('#'+id+' .topo').insertAdjacentHTML('beforeend', '<span data-olho></span>'); });
nOlhoPinta();
function nVendas(){
  if (!USER.admin) return '';
  var r = N.d.vendas, oc = nOculto(), cab = function(a, b){ return '<div class="n-cx sombra" style="gap:10px"><div class="n-lin" style="margin:-8px -8px -8px 0"><span style="font-size:15px;color:#5A6278">'+a+'</span><span style="display:flex;align-items:center;gap:6px;font-size:14px;font-weight:500">'+b+nOlhoHtml()+'</span></div><button class="n-vb" onclick="abrirVendasDia()">'; }, fim = '</button></div>';
  if (!r) return cab('Vendas de hoje', '') + '<span class="n-esp" style="min-height:76px">' + (N.erro.vendas ? esc(N.erro.vendas) : 'Buscando no Microvix…') + '</span>' + fim;
  var t = 0, o = 0, cor = ['#1F56C4', '#FF9A3D']; r.lojas.forEach(function(l){ t += l.dias[0].total; o += l.dias[1].ateAgora; });
  var p = o > 0 ? Math.round((t / o - 1) * 100) : null, val = function(v){ return oc ? 'R$ ••••' : brl(v); };
  var h = cab('Vendas até '+esc(r.hora), p === null ? '' : '<span style="color:'+(p >= 0 ? '#1E7B3E' : '#A82A18')+'">'+(p === 0 ? 'igual a ontem' : Math.abs(p)+'% '+(p > 0 ? 'acima' : 'abaixo')+' de ontem')+'</span>') + '<span class="n-preco" style="font-size:36px">'+val(t)+'</span>';
  if (t > 0) h += '<span aria-hidden="true" style="display:flex;gap:4px;height:12px">' + r.lojas.map(function(l, i){ return '<i style="flex:'+(oc ? 1 : Math.max(0, l.dias[0].total))+' 1 0;border-radius:6px;background:'+(oc ? '#E0E4EF' : cor[i % 2])+'"></i>'; }).join('') + '</span>';
  return h + '<span class="n-2">' + r.lojas.map(function(l, i){ return '<span><span style="display:flex;align-items:center;gap:7px;font-size:14px;color:#5A6278"><i style="width:10px;height:10px;border-radius:3px;background:'+cor[i % 2]+'"></i>'+esc(l.nome)+'</span><b style="font-size:17px">'+val(l.dias[0].total)+'</b></span>'; }).join('') + '</span>' + fim;
}
function nEquipe(){
  var c = [], bt = function(fn, ic, cor, t, v, s, cs){ return '<button class="n-cx" onclick="'+fn+'"><em>'+nIc(NI[ic],cor,22)+t+'</em><strong>'+v+'</strong><small'+(cs?' style="color:'+cs+'"':'')+'>'+s+'</small></button>'; };
  if (podeFech()) { var r = N.d.pres;
    if (!r) c.push(bt('abrirPres()', 'gente', '#1F56C4', 'Presença', '–', N.erro.pres ? 'Não consegui ver' : 'Conferindo…'));
    else { var esp = r.lista.filter(function(x){ return ['folga','sem_escala','aguardando'].indexOf(x.status) < 0; }), pr = esp.filter(function(x){ return x.status === 'trabalhando' || x.status === 'intervalo'; }).length, fal = esp.filter(function(x){ return x.status === 'nao_chegou'; }).length;
      c.push(r.lista.length ? bt('abrirPres()', 'gente', '#1F56C4', 'Presença', pr+' de '+esp.length, fal ? nPl(fal, 'ainda não chegou', 'ainda não chegaram') : 'Ninguém atrasado', fal ? '#A82A18' : '') : bt('abrirPres()', 'gente', '#1F56C4', 'Presença', '–', 'Começa em janeiro')); } }
  if (USER.metas) { var m = N.d.metas;
    c.push(!m ? bt('abrirMetas()', 'alvo', '#A31D5D', 'Meta de hoje', '–', N.erro.metas ? 'Não consegui ver' : 'Conferindo…') : m.temMeta ? bt('abrirMetas()', 'alvo', '#A31D5D', 'Meta de hoje', m.loja.pct+'%', 'Top Mix 02') : bt('abrirMetas()', 'alvo', '#A31D5D', 'Metas da equipe', '–', m.ate < '2027-01-01' ? 'Começam em janeiro' : 'Falta definir o mês')); }
  return c.length ? '<div class="n-sec"><h2>Sua equipe agora</h2><div class="'+(c.length > 1 ? 'n-2' : '')+'">'+c.join('')+'</div></div>' : '';
}
function nDesenha(){
  if (!USER) return;
  if (nGal()) { nGalpao(); return; }
  if (perfilLoja()) { nLoja(); return; }
  var l = nItens(), x = nPendTexto(l), h = nVendas(), vis = function(id){ var e = document.getElementById(id); return e && e.style.display !== 'none'; };
  h += '<div class="n-sec" style="gap:4px"><div class="n-lin" style="min-height:44px"><h2>Esperando você</h2><button class="n-link" onclick="nPendencias(\'Tudo\')">Ver todas</button></div>' + (l.length ? nResumo(l) : '<div class="n-cx n-esp">'+esc(x)+'</div>') + '</div>';
  h += nEquipe();
  var a = [['tileTransf','troca','#1F56C4','Transferir',"abrirScan('transferir')"],['tileCp','carro','#0F766E','Compras','abrirCp()'],['tileBal','bal','#B54B0B','Balanço','abrirBalancos()'],['tileConf','doc','#1E7B3E','Conferir','abrirConferencia()']].filter(function(b){ return vis(b[0]); });
  if (a.length) h += '<div class="n-sec"><h2>Fazer agora</h2><div class="n-4">' + a.map(function(b){ return '<button onclick="'+b[4]+'">'+nIc(NI[b[1]],b[2])+b[3]+'</button>'; }).join('') + '</div></div>';
  if (vis('tileVit')) h += '<button class="n-am" onclick="abrirVitrine()">'+nIc(NI.caixa,'',34)+'<span style="flex:1"><b>Chegou no Galpão</b>Notas dos últimos 7 dias</span><i>Ver</i></button>';
  document.getElementById('nInicio').innerHTML = h;
  nPendDesenha(l);
}
// início do Galpão: transferir em destaque, pedidos das lojas e o que já está na planilha
// junta os pedidos das lojas por loja (cada reserva vira um pedido no servidor; antes aparecia uma linha por reserva)
function nPedGrupos(ped){
  var g = {}, ordem = [];
  (ped || []).forEach(function(p){ var k = String(p.loja); if (!g[k]) { g[k] = { loja: p.loja, itens: [], quem: [], de: p.quando, ate: p.quando, origem: p.origem }; ordem.push(k); }
    var x = g[k]; x.itens.push(p); if (p.quem && x.quem.indexOf(p.quem) < 0) x.quem.push(p.quem); x.ate = p.quando; });
  return ordem.map(function(k){ var x = g[k]; x.marc = x.itens.filter(function(i){ return i.marca; }).length; x.quando = x.de === x.ate ? x.de : x.de + ' a ' + String(x.ate).split(' ').pop(); return x; });
}
function nGalpao(){
  var d = N.d, ids = {}, h = '<button class="n-cx sombra n-tr" onclick="abrirScan(\'transferir\')">'+nIc(NI.cam,'#12204A',44)+'<span><b>Transferir</b>Escaneie o produto e escolha a loja</span></button>';
  var k = nPedGrupos(d.ped);
  h += '<div class="n-sec"><h2>Pedidos das lojas</h2>' + (k.length ? '<div class="n-lista">' + k.map(function(x){ var n = x.itens.length;
    return '<button class="n-it" onclick="abrirPedidos()"><b style="background:#FFEFC4;color:#6E4E00">'+n+'</b><span>'+esc(pedNomeLoja(x.loja))+'<small>'+esc(nPl(n, 'produto', 'produtos'))+' · '+esc(x.quando)+', '+esc(x.quem.join(', '))+(x.marc ? ', '+x.marc+' de '+n+' marcados' : '')+'</small></span></button>'; }).join('') + '</div>'
    : '<div class="n-cx n-esp">'+(d.ped ? 'Nenhum pedido esperando.' : N.erro.ped ? 'Não consegui ver os pedidos. Toque em atualizar.' : 'Conferindo…')+'</div>') + '</div>';
  var ls = d.pend ? d.pend.lojas.filter(function(x){ return x.itens.length; }) : [];
  h += '<div class="n-sec"><h2>Já na planilha</h2>' + (ls.length ? '<button class="n-cx" style="gap:10px" onclick="abrirTransfAut()">' + ls.map(function(x){ return '<span class="n-lin"><span style="font-size:16px;font-weight:500">'+esc(x.nome)+'</span><b style="font-size:17px">'+nPl(x.itens.length, 'produto', 'produtos')+'</b></span>'; }).join('') + '<span class="n-esp" style="font-size:14px">Esperando a transferência no Microvix</span></button>'
    : '<div class="n-cx n-esp">'+(d.pend ? 'Nada esperando transferência.' : N.erro.pend ? 'Não consegui ler a planilha. Toque em atualizar.' : 'Conferindo…')+'</div>') + '</div>';
  h += '<button class="n-am" onclick="abrirVitrine()">'+nIc(NI.caixa,'',34)+'<span style="flex:1"><b>Chegou no Galpão</b>Notas dos últimos 7 dias</span><i>Ver</i></button>';
  document.getElementById('nInicio').innerHTML = h;
}
// início das lojas: consultar e reservar, o que a loja já pediu ao Galpão e os atalhos que o acesso permite
function nLoja(){
  var d = N.d, lj = vitLojaFixa(), vis = function(id){ return document.getElementById(id).style.display !== 'none'; };
  var h = '<button class="n-cx sombra n-tr" onclick="abrirScan(\'consultar\')">'+nIc(NI.cam,'#12204A',44)+'<span><b>Consultar</b>Veja preço e estoque e reserve do Galpão</span></button>';
  var a = [['tileQuebra','taca','#C4321F','Quebra',"abrirScan('quebra')"],['tileLista','doc','#1F56C4','Lista escolar','abrirLista()'],['tileRh','troca','#1E7B3E','Repor hoje','abrirRh()'],['tileCr','lista','#1E7B3E','Contagem','abrirCr()']].filter(function(b){ return vis(b[0]); });
  if (a.length) h += '<div class="n-sec"><h2>Fazer agora</h2><div class="n-4" style="grid-template-columns:repeat('+a.length+',minmax(0,1fr))">' + a.map(function(b){ return '<button onclick="'+b[4]+'">'+nIc(NI[b[1]],b[2])+b[3]+'</button>'; }).join('') + '</div></div>';
  if (vis('tileVit')) h += '<button class="n-am" onclick="abrirVitrine()">'+nIc(NI.caixa,'',34)+'<span style="flex:1"><b>Chegou no Galpão</b>Veja as novidades e peça para a loja</span><i>Ver</i></button>';
  var p = (d.ped || []).filter(function(x){ return x.loja === lj; }), max = N.tudo ? 200 : 5;
  h += '<div class="n-sec"><h2>Pedidos ao Galpão</h2>' + (p.length ? '<div class="n-lista">' + p.slice(0, max).map(function(x){ var ok = String(x.marca || '').indexOf('OK') === 0, c = !x.marca ? ['#FFEFC4','#6E4E00','Esperando o Galpão'] : ok ? ['#DDF3E3','#14532B','Separado'] : ['#FFE4DF','#A82A18','Esgotou no Galpão'];
    return '<div class="n-it"><b style="background:'+c[0]+';color:'+c[1]+'">'+fmt(x.q)+'</b><span>'+esc(x.nome)+'<small>'+c[2]+', '+esc(x.quem)+', '+esc(x.quando)+'</small></span></div>'; }).join('') + (p.length > max ? '<button class="n-it" style="justify-content:center;color:#1F56C4;font-size:15px;font-weight:500;min-height:52px" onclick="N.tudo=1;nDesenha()">Ver os '+p.length+' produtos</button>' : '') + '</div>'
    : '<div class="n-cx n-esp">'+(d.ped ? 'Nenhum pedido esperando.' : N.erro.ped ? 'Não consegui ver os pedidos. Toque em atualizar.' : 'Conferindo…')+'</div>') + '</div>';
  document.getElementById('nInicio').innerHTML = h;
}
function nPendencias(f){ if (f) N.fil = f; tela('tPendN'); nDesenha(); nCarrega(false); }

// ---------- produto ----------
var mostrarProdutoAntigo = mostrarProduto;
mostrarProduto = function(){
  // o giro chega depois e redesenha a tela: não pode apagar a quantidade digitada nem a reserva aberta
  var mesma = produto === N.prod && modo === N.modo && document.getElementById('tProduto').classList.contains('on'), y = window.scrollY, rm = mesma ? document.getElementById('reservaMsg') : null; var im = mesma ? document.getElementById('imprMsg') : null;
  N.prod = produto; N.modo = modo;
  if (modo !== 'consultar') { if (!mesma) mostrarProdutoAntigo(); return; }
  var p = produto, loja = perfilLoja(), max = 1, h = '', dur = {};
  document.getElementById('horaCons').textContent = 'às ' + p.hora;
  p.lojas.forEach(function(l){ max = Math.max(max, l.qtd || 0); });
  if (p.repo && p.repo.pronto && p.repo.lojas) p.repo.lojas.forEach(function(r){ dur[r.id] = r; });
  if (p.offline) h += '<div class="sug c" style="margin:0"><b>Linx fora do ar.</b> Nome do catálogo guardado; estoque e preço indisponíveis agora.</div>';
  h += '<div class="card" style="padding:0;overflow:hidden"><button id="fotoBox" class="n-foto"></button><div style="padding:16px 18px 18px;display:flex;flex-direction:column;gap:12px"><div><div style="font-size:20px;font-weight:600;line-height:1.25;overflow-wrap:anywhere">'+esc(p.nome)+'</div><div class="muted" style="margin-top:4px">'+esc(p.ref)+(p.ref?' · ':'')+esc(p.codBarra)+'</div></div>' +
    '<div class="n-lin" style="align-items:flex-end"><div class="n-preco">'+(p.offline?'—':brl(p.precoVenda))+'</div><button id="fotoTroca" style="display:none;border:0;background:none;color:#1F56C4;font-size:14px;font-weight:500;padding:12px 0">Trocar foto</button></div>' +
    (p.custo !== null ? '<div class="muted">Custo total '+brl(p.custo)+' '+markupHtml(p.precoVenda, p.custo)+'</div>'+calcPHtml() : '') + '</div></div>';
  h += '<div class="card" style="display:flex;flex-direction:column;gap:14px"><div class="n-lin"><b style="font-size:18px">Onde tem</b>'+(loja || p.total === null ? '' : '<span class="muted">'+fmt(p.total)+' no total</span>')+'</div>' + p.lojas.map(function(l){
    var g = l.id === 'galpao', r = dur[l.id], inf = g ? 'Estoque Central' : '', cor = g ? '#12204A' : '#1F56C4', ci = '#5A6278';
    if (!g && l.qtd !== null) {
      if (l.qtd < 0) { inf = 'Negativo no Linx: conferir'; ci = '#A82A18'; } else if (l.qtd === 0) { inf = 'Zerado'; ci = '#A82A18'; }
      else if (r && r.dura !== null) { inf = r.dura < 1 ? 'Acaba hoje' : 'Dura uns ' + nPl(r.dura, 'dia', 'dias'); if (r.dura < 7) { ci = '#A82A18'; cor = '#D9442F'; } }
      else if (r) inf = r.v90 ? '' : 'Sem venda em 90 dias'; else if (l.qtd <= 5) { inf = 'Estoque baixo'; ci = '#A82A18'; }
    }
    return '<div class="n-onde"><div><b>'+esc(l.nome)+'</b>'+(inf?'<div style="font-size:14px;color:'+ci+'">'+inf+'</div>':'')+'<div id="proj_'+l.id+'" style="font-size:13px;font-weight:500;color:#1F56C4"></div></div><strong'+(l.qtd < 0 ? ' style="color:#A82A18"' : '')+'>'+(l.qtd === null ? '—' : fmt(l.qtd))+'</strong><div class="br" aria-hidden="true"><i style="width:'+(Math.max(0, l.qtd || 0) / max * 100).toFixed(1)+'%;background:'+cor+'"></i></div></div>'; }).join('') + '</div>';
  // sugestão de envio: desconta o que já está a caminho e o que o Galpão tem de verdade
  if (!loja && USER.so !== 'consulta' && p.repo && p.repo.pronto && !p.offline) {
    var pd = p.pend || {}, livre = p.lojas[0].qtd - LOJAS_DEST.reduce(function(s, l){ return s + (pd[l.aba] || 0); }, 0);
    p.lojas.forEach(function(l){ var r = dur[l.id]; if (!r || l.id === 'galpao') return; var q = Math.min(Math.max(0, (r.transferir || 0) - (pd[l.id] || 0)), Math.max(0, livre)); if (!(q > 0)) return; livre -= q;
      h += '<div style="background:#FFC52E;color:#12204A;border-radius:22px;padding:18px;display:flex;align-items:center;gap:12px"><div style="flex:1"><div style="font-size:18px;font-weight:600">Mande '+fmt(q)+' para a '+esc(l.nome)+'</div><div style="font-size:14px;margin-top:4px;line-height:1.4">Dá para uns '+p.repo.dias+' dias de venda</div></div><button class="btn" style="width:auto;height:48px;padding:0 18px" onclick="nTransferir(\''+esc(l.id)+'\','+q+')">Transferir</button></div>'; });
  }
  h += btImprimir();
  h += '<div id="reservaMsg"></div><div id="fotoGrade" class="card" style="padding:12px;display:none"></div><div id="fotoGrande"></div>';
  h += p.extraPend ? '<div id="extraPend" class="card muted" style="text-align:center">Carregando giro e última compra…</div>' : cardGiro() + (p.repo && p.repo.comprar > 0 ? '<div class="sug c" style="margin:0">Para '+p.repo.dias+' dias, falta comprar <b>'+fmt(p.repo.comprar)+'</b>'+(p.compra && p.compra.fornecedor ? ' de '+esc(p.compra.fornecedor) : '')+'.</div>' : '') + cardCompra();
  if (USER.admin && !p.offline) h += '<button class="btn sec" onclick="abrirGrupo(produto.codProduto,\'tProduto\')">Ver todas as cores</button>';
  if (USER.dono && !p.offline) h += '<button class="btn" id="cpBt" style="background:#0F766E" onclick="cpDoProduto()"'+(p.extraPend?' disabled':'')+'>'+(p.extraPend?'Buscando fornecedor…':'Pôr no pedido de compra')+'</button>';
  if (USER.so !== 'consulta' && !loja) h += '<button class="btn sec" onclick="modo=\'transferir\';mostrarProduto()">Transferir este produto</button>';
  var res = USER.so !== 'consulta' && USER.nome !== 'Galpão' && !p.offline && p.lojas[0] && p.lojas[0].qtd > 0;
  if (nGal()) res = false;
  h += '<div class="n-pe">' + (res ? '<button class="btn sec" style="flex:1" onclick="reservarProduto()">Reservar</button>' : '') + '<button class="btn" style="flex:1.500;display:flex;align-items:center;justify-content:center;gap:10px" onclick="abrirScan(\'consultar\')">'+nIc(NI.cam,'#FFC52E',22)+'Escanear outro</button></div>';
  var gCalc = calcPGuarda();
  document.getElementById('prodConteudo').innerHTML = h; calcPRepoe(gCalc);
  if (rm && rm.children.length) document.getElementById('reservaMsg').replaceWith(rm);
  if (im && im.children.length && document.getElementById('imprMsg')) document.getElementById('imprMsg').replaceWith(im);
  projetar(); tela('tProduto'); pintarFoto(); if (mesma) window.scrollTo(0, y);
};
function nTransferir(aba, q){ lojaSel = aba; guardar('lojaSel', aba); modo = 'transferir'; mostrarProduto(); var i = document.getElementById('qtd'); if (i) { i.value = q; digitou(); i.scrollIntoView({ block: 'center' }); } }

// ---------- Chegou no Galpão ----------
document.querySelector('#tVit .topo').insertAdjacentHTML('afterend', '<div id="nVitTopo"></div>');
function nVitTopo(){
  var el = document.getElementById('nVitTopo'), hoje = (VIT.dados && VIT.dados.hoje) || hojeIso(), fixa = vitLojaFixa();
  var seg = function(l){ return '<div class="n-seg" style="grid-template-columns:repeat('+l.length+',minmax(0,1fr))">' + l.map(function(b){ return '<button class="'+(b[1]?'sel':'')+'" aria-pressed="'+!!b[1]+'" onclick="'+b[2]+'">'+b[0]+'</button>'; }).join('') + '</div>'; };
  var h = fixa ? '<div class="n-vt">Reservando para a '+esc(pedNomeLoja(fixa))+'</div>' : '<div class="n-vt">'+(VIT.loja ? 'Reservando para' : 'Escolha a loja que vai receber')+'</div>' + seg(VIT_LOJAS.map(function(l){ return [l[1], VIT.loja === l[0], "nVitLoja('"+l[0]+"')"]; }));
  if (!VIT.nota) { var min = new Date(Date.parse(hoje + 'T12:00:00Z') - 29 * 86400000).toISOString().slice(0, 10);
    h += '<div class="n-vt">Data de entrada</div>' + seg([['Hoje', VIT.dia === hoje, "vitFiltro(7,'"+hoje+"')"]].concat([7,15,30].map(function(d){ return [d + ' dias', !VIT.dia && VIT.dias === d, 'vitFiltro('+d+",'')"]; }))) +
      '<label class="n-vd">Ou um dia<input type="date" id="vitData" min="'+min+'" max="'+hoje+'" value="'+esc(VIT.dia || '')+'"'+(VIT.dados ? '' : ' disabled')+' onchange="vitEscolherDia(this.value)"></label>'; }
  el.innerHTML = h;
}
function nVitLoja(l){ VIT.loja = l; guardar('vitLoja', l); if (VIT.dados) vitRender(); else nVitTopo(); }
var vitFiltroAntigo = vitFiltro; vitFiltro = function(a, b){ vitFiltroAntigo(a, b); nVitTopo(); };
var abrirVitrineAntigo = abrirVitrine; abrirVitrine = function(){ VIT.dados = null; abrirVitrineAntigo(); nVitTopo(); };
vitRender = function(){
  if (!VIT_TIMER) VIT_TIMER = setInterval(vitAtualizar, 40000);
  var el = document.getElementById('vitConteudo'), r = VIT.dados, h = '', aberta = null; VIT.aba = 'escolher';
  var notas = r.notas.filter(function(n){ return !VIT.dia || n.iso === VIT.dia; });
  if (VIT.nota) notas.forEach(function(n){ if (vitId(n) === VIT.nota) aberta = n; });
  if (!aberta) {
    VIT.nota = '';
    if (vitPodeSeparar() && VIT.pedidos.length) h += '<button class="n-am" style="padding:14px 16px" onclick="abrirPedidos()"><span style="flex:1"><b>Pedidos das lojas</b>'+nPl(VIT.pedidos.length, 'produto para separar', 'produtos para separar')+'</span><i>Ver</i></button>';
    h += notas.map(function(n){ var e = 0, d = 0; n.itens.forEach(function(it){ if (VIT.qtd[it.cod]) e++; if (vitDisp(it) > 0) d++; });
      return '<button class="n-nota" data-n="'+esc(vitId(n))+'"><span class="n-lin" style="align-items:baseline"><b>'+esc(n.forn)+'</b><span style="white-space:nowrap">entrada '+esc(String(n.data).slice(0, 5))+'</span></span><span>NF '+esc(n.nf)+', '+nPl(n.itens.length, 'produto', 'produtos')+', '+d+' com saldo</span>' + (n.loja ? '<span>Lançada na '+esc(n.loja)+'</span>' : '') + (e ? '<span style="font-weight:600;color:#1B6B37">'+nPl(e, 'escolhido', 'escolhidos')+'</span>' : '') + '</button>'; }).join('');
    if (!notas.length) h += '<p class="n-esp" style="margin:40px 20px;text-align:center">Nenhuma nota com entrada '+(VIT.dia ? 'nesta data' : 'nos últimos '+r.dias+' dias')+'.</p>';
  } else {
    h += '<div class="n-lin"><b style="font-size:16px;min-width:0;overflow-wrap:anywhere">'+esc(aberta.forn)+', NF '+esc(aberta.nf)+'</b><button class="btn sec" style="width:auto;height:44px;padding:0 14px;font-size:14px;flex-shrink:0" onclick="VIT.nota=\'\';vitRender();window.scrollTo(0,0)">Todas as notas</button></div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">' + aberta.itens.map(vitCard).join('') + '</div>';
  }
  el.innerHTML = h; nVitTopo(); vitBarra();
  el.querySelectorAll('[data-n]').forEach(function(c){ c.onclick = function(){ VIT.nota = c.dataset.n; vitRender(); window.scrollTo(0, 0); }; });
  if (aberta) vitCarregarFotos([aberta]);
};
vitCard = function(it){
  var disp = vitDisp(it), q = Math.min(VIT.qtd[it.cod] || 0, disp), c = esc(it.cod), ped = Object.keys(it.ped || {}).filter(function(l){ return it.ped[l]; }).map(function(l){ return pedNomeLoja(l) + ' pediu ' + fmt(it.ped[l]); });
  return '<article class="n-prod'+(q?' sel':'')+'"'+(disp > 0 ? '' : ' style="opacity:.65"')+'><div id="vf_'+c+'" class="n-pf">'+(VIT.fotos[it.cod] ? '<img src="data:image/jpeg;base64,'+VIT.fotos[it.cod]+'" alt="" style="max-width:100%;max-height:120px;object-fit:contain">' : it.foto ? '…' : nIc(NI.caixa,'#8A97B8',40)+'<span>Sem foto</span>')+'</div>' +
    '<div class="n-pt"><h2>'+esc(it.nome)+'</h2>'+(it.pv ? '<b>'+brl(it.pv)+'</b>' : '')+'<span>'+(it.chegou ? 'Chegou '+fmt(it.chegou)+', livres ' : 'Livres ')+fmt(disp)+'</span><span style="font-size:12px">'+esc(it.cb)+'</span>'+(ped.length ? '<span style="color:#8A4200">'+esc(ped.join(', '))+'</span>' : '')+'</div>' +
    (disp > 0 ? '<div class="n-st"><button aria-label="Tirar um" onclick="vitMuda(\''+c+'\',-1)">−</button><input type="number" inputmode="numeric" aria-label="Quantidade" value="'+q+'" onfocus="this.select()" onchange="vitDefine(\''+c+'\',this.value)"><button aria-label="Colocar mais" onclick="vitMuda(\''+c+'\',1)">+</button></div>' : '<div class="n-st" style="justify-content:center;background:#FFE4DF;color:#A82A18;font-weight:600;font-size:15px">Esgotado</div>') + '</article>';
};
vitBarra = function(){
  var b = document.getElementById('vitBarra'), k = Object.keys(VIT.qtd), un = k.reduce(function(s, c){ return s + VIT.qtd[c]; }, 0);
  if (!k.length) { b.style.display = 'none'; return; }
  b.style.display = 'flex'; b.style.alignItems = 'center'; b.style.gap = '14px';
  b.innerHTML = '<div aria-live="polite" style="flex:1"><b style="font-size:17px">'+nPl(un, 'peça', 'peças')+'</b><div style="font-size:14px;color:#5A6278">'+nPl(k.length, 'produto', 'produtos')+(VIT.loja ? ' para a '+esc(pedNomeLoja(VIT.loja)) : ', escolha a loja')+'</div></div><button class="btn" id="vitEnviar" style="width:auto;padding:0 22px;background:#FFC52E;color:#12204A">Enviar pedido</button>';
  document.getElementById('vitEnviar').onclick = vitEnviar;
};
// resolveu algo em qualquer tela: a pendência daquele assunto é conferida de novo ao voltar
var N_MUDA = { transfAutorizar:['pend'], adicionar:['pend'], adicionarVarios:['pend'], desfazer:['pend'], vitrineEnviar:['ped','pend'], vitrineSeparar:['ped','pend'], vitrineMarcar:['ped'], vitrineCancelar:['ped'], vitrinePedir:['ped'], marcarEnviada:['lista'], conferirFechamento:['caixa'], liberar:['blq'] };
var srvBase = srv;
srv = function(fn){ var p = srvBase.apply(null, arguments), k = N_MUDA[fn]; return k ? p.then(function(r){ k.forEach(function(x){ N.t[x] = 0; }); return r; }) : p; };
