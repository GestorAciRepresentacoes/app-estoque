// ===================== VISUAL 2.0 (gerado por tools/novo.py; as funções são as mesmas do app antigo) =====================
var N = { d: {}, t: {}, erro: {} };
function nIc(d, c, s){ return '<svg aria-hidden="true" width="'+(s||26)+'" height="'+(s||26)+'" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="'+d+'"/></svg>'; }
var NI = { casa:'m4 11 8-7 8 7v9h-5v-6H9v6H4z', graf:'M4 20h16M7 16v-5M12 16V5M17 16V9', cam:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9v6M12 9v6M16 9v6', lista:'M9 6h11M9 12h11M9 18h11M4 6l1 1 1.500-2M4 12l1 1 1.500-2M4 18l1 1 1.500-2', mais:'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
  troca:'M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4', carro:'M3 4h2.500l2.200 11h10.600L20.500 7.500H6.300M9 19a1 1 0 1 0 .1 0M17 19a1 1 0 1 0 .1 0', bal:'M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.500 3.500 0 0 0 6 0L5 7ZM19 7l-3 7a3.500 3.500 0 0 0 6 0l-3-7Z', doc:'M6 3h9l4 4v14H6zM14 3v5h5M9 14l2 2 4-4', caixa:'m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3ZM4 7.500l8 4.500 8-4.500M12 12v9',
  gente:'M9 5a3 3 0 1 0 .1 0M3.500 19c0-3.500 2.500-5.500 5.500-5.500s5.500 2 5.500 5.500M16 6a2.500 2.500 0 1 1 0 5M17 14c2 .5 3.500 2.200 3.500 5', alvo:'M12 4a8 8 0 1 0 .1 0M12 8.500a3.500 3.500 0 1 0 .1 0M12 12l7-7M16.500 5H19v2.500' };
function nAntigo(){ guardar('visual', 'antigo'); guardar('visualNovo', null); location.replace('../'); }

// barra de baixo
var nNav = document.createElement('nav'); nNav.className = 'n-nav'; nNav.setAttribute('aria-label', 'Principal');
nNav.innerHTML = [['tPainel','Início','casa','irPainel()'],['tVendas','Vendas','graf','abrirVendasDia()'],['','Escanear','cam',"abrirScan('consultar')"],['tPendN','Pendências','lista','nPendencias()'],['tMais','Mais','mais','nMais()']]
  .map(function(b){ return '<button data-t="'+b[0]+'" class="'+(b[0]?'':'n-cam')+'" onclick="'+b[3]+'">'+(b[0]?nIc(NI[b[2]],'',24):'<span>'+nIc(NI[b[2]],'',28)+'</span>')+b[1]+'</button>'; }).join('');
document.body.appendChild(nNav);
var telaBase = tela;
tela = function(id){ telaBase(id); nNav.classList.toggle('on', !!USER && ['tPainel','tVendas','tPendN','tMais'].indexOf(id) >= 0); nNav.querySelectorAll('button').forEach(function(b){ var on = b.dataset.t === id; b.classList.toggle('sel', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); };
Object.assign(NI, { taca:'M7 3h10l-1 8a4 4 0 0 1-8 0L7 3ZM12 15v5M8 21h8M12 3l-1.500 3.500L13 8l-1 3', nota:'M3 7h18v10H3zM12 9.500a2.500 2.500 0 1 0 .1 0M6 10v4M18 10v4', estrela:'M12 3.500l2.600 5.300 5.900.8-4.300 4.100 1 5.800-5.200-2.700-5.200 2.700 1-5.800L3.500 9.600l5.900-.8z', relogio:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2', cadeado:'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3' });
// [grupo, [nome, ícone, cor, função, botão antigo que diz se este acesso vê (ou uma função), aviso]]
var N_MENU = [
  ['Estoque', [['Consultar','cam','#1F56C4',"abrirScan('consultar')"], ['Transferir','troca','#1F56C4',"abrirScan('transferir')",'tileTransf'], ['Repor hoje','troca','#1E7B3E','abrirRh()','tileRh'], ['Contagem rápida','lista','#1E7B3E','abrirCr()','tileCr'], ['Balanço','bal','#B54B0B','abrirBalancos()','tileBal'], ['Quebra','taca','#C4321F',"abrirScan('quebra')",'tileQuebra']]],
  ['Galpão e compras', [['Chegou no Galpão','caixa','#1E7B3E','abrirVitrine()','tileVit'], ['Pedidos das lojas','lista','#1F56C4','abrirPedidos()',function(){ return vitPodeSeparar(); }], ['Conferir nota','doc','#1E7B3E','abrirConferencia()','tileConf'], ['Compras','carro','#0F766E','abrirCp()','tileCp','Só você']]],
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
  var s = srv, b = mostrarOfertaBio; srv = function(){ return new Promise(function(){}); }; mostrarOfertaBio = function(){};
  try { irPainelAntigo(); } finally { srv = s; mostrarOfertaBio = b; }
  ['cardAdmin','cardPed','cardPend','linkQuebra'].forEach(function(id){ document.getElementById(id).style.display = 'none'; });
  document.getElementById('tileAdmin').style.display = USER.dono || USER.libera ? '' : 'none';
  document.getElementById('nQuem').textContent = USER.admin || USER.dono ? 'Gerência, todas as lojas' : (vitLojaFixa() ? pedNomeLoja(vitLojaFixa()) : 'Top Mix');
  mostrarOfertaBio(); nDesenha(); nCarrega(false);
};
function nBusca(){
  var v = document.getElementById('nQ').value.trim(); if (!v) return;
  modo = 'consultar'; document.getElementById('scanTitulo').textContent = 'Consultar estoque'; document.getElementById('resultados').innerHTML = ''; document.getElementById('scanErro').innerHTML = '';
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
  if (vitPodeSeparar()) nPega('ped', 1, f, ['vitrinePedidos', PIN]);
  if (USER.dono || USER.libera) nPega('blq', 1, f, ['bloqueios', PIN]);
  if (!perfilLoja()) nPega('pend', 1, f, ['pendentes', PIN]);
  if (USER.admin) nPega('lista', 3, f, ['listaAssoc', PIN]);
  if (podeFech()) nPega('pres', 5, f, ['presencaEquipe', PIN]);
  if (USER.metas) nPega('metas', 5, f, ['metas', PIN, 'dia', '']);
}
function nPl(n, um, varios){ return n + ' ' + (n === 1 ? um : varios); }
function nItens(){
  var l = [], d = N.d, p;
  if (d.lista && d.lista.novas) l.push([d.lista.novas, 'Lista de pai para responder', 'Enviada pela página ou pelo WhatsApp', 'abrirEnviadas()', '#FFE4DF', '#A82A18']);
  if (d.ped && d.ped.length) l.push([d.ped.length, 'Pedidos das lojas', nPl(d.ped.length, 'produto para separar', 'produtos para separar') + ' no Galpão', 'abrirPedidos()', '#FFEFC4', '#6E4E00']);
  if (d.pend && (p = d.pend.top1 + d.pend.top2 + d.pend.rio)) l.push([p, 'Transferências para autorizar', [['top1','Top Mix 1'],['top2','Top Mix 02'],['rio','Top Disco']].filter(function(x){ return d.pend[x[0]]; }).map(function(x){ return x[1] + ': ' + d.pend[x[0]]; }).join(', '), 'abrirTransfAut()', '#DFE9FF', '#1A479F']);
  if (d.blq && (p = d.blq.lista.length + d.blq.pendentes.length + (d.blq.travado ? 1 : 0))) l.push([p, 'Celular ou acesso para liberar', d.blq.travado ? 'Novos acessos estão travados' : nPl(d.blq.pendentes.length, 'esperando', 'esperando') + ', ' + nPl(d.blq.lista.length, 'bloqueado', 'bloqueados'), 'abrirAdmin()', '#E4EAF8', '#12204A']);
  return l;
}
function nLista(l){ return '<div class="n-lista">' + l.map(function(i){ return '<button class="n-it" onclick="'+i[3]+'"><b style="background:'+i[4]+';color:'+i[5]+'">'+fmt(i[0])+'</b><span>'+esc(i[1])+'<small>'+esc(i[2])+'</small></span></button>'; }).join('') + '</div>'; }
function nFaltaPend(){ return ['lista','ped','pend','blq'].filter(function(k){ return N.t[k] && !N.d[k] && !N.erro[k]; }).length; }
function nErroPend(){ return ['lista','ped','pend','blq'].some(function(k){ return N.erro[k]; }); }
function nPendTexto(l){ return l.length ? '' : nFaltaPend() ? 'Conferindo o que espera você…' : nErroPend() ? 'Não consegui conferir tudo. Toque em atualizar.' : 'Tudo resolvido por aqui.'; }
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
  var l = nItens(), x = nPendTexto(l), h = nVendas(), vis = function(id){ var e = document.getElementById(id); return e && e.style.display !== 'none'; };
  h += '<div class="n-sec" style="gap:4px"><div class="n-lin" style="min-height:44px"><h2>Esperando você</h2><button class="n-link" onclick="nPendencias()">Ver todas</button></div>' + (l.length ? nLista(l) : '<div class="n-cx n-esp">'+esc(x)+'</div>') + '</div>';
  h += nEquipe();
  var a = [['tileTransf','troca','#1F56C4','Transferir',"abrirScan('transferir')"],['tileCp','carro','#0F766E','Compras','abrirCp()'],['tileBal','bal','#B54B0B','Balanço','abrirBalancos()'],['tileConf','doc','#1E7B3E','Conferir','abrirConferencia()']].filter(function(b){ return vis(b[0]); });
  if (a.length) h += '<div class="n-sec"><h2>Fazer agora</h2><div class="n-4">' + a.map(function(b){ return '<button onclick="'+b[4]+'">'+nIc(NI[b[1]],b[2])+b[3]+'</button>'; }).join('') + '</div></div>';
  if (vis('tileVit')) h += '<button class="n-am" onclick="abrirVitrine()">'+nIc(NI.caixa,'',34)+'<span style="flex:1"><b>Chegou no Galpão</b>Notas dos últimos 7 dias</span><i>Ver</i></button>';
  document.getElementById('nInicio').innerHTML = h;
  document.getElementById('nPendTxt').textContent = l.length ? nPl(l.length, 'assunto espera você', 'assuntos esperam você') : x;
  document.getElementById('nPend').innerHTML = (l.length ? nLista(l) : '') + (podeFech() ? '<button class="n-cx" onclick="abrirFechamento()"><b style="font-size:16px">Fechamento de caixa</b><span class="n-esp">Conferir os caixas das lojas</span></button>' : '') + '<button class="btn sec" onclick="nCarrega(true)">Atualizar</button>';
}
function nPendencias(){ tela('tPendN'); nDesenha(); nCarrega(false); }

// ---------- produto ----------
var mostrarProdutoAntigo = mostrarProduto;
mostrarProduto = function(){
  // o giro chega depois e redesenha a tela: não pode apagar a quantidade digitada nem a reserva aberta
  var mesma = produto === N.prod && modo === N.modo && document.getElementById('tProduto').classList.contains('on'), y = window.scrollY, rm = mesma ? document.getElementById('reservaMsg') : null;
  N.prod = produto; N.modo = modo;
  if (modo !== 'consultar') { if (!mesma) mostrarProdutoAntigo(); return; }
  var p = produto, loja = perfilLoja(), max = 1, h = '', dur = {};
  document.getElementById('horaCons').textContent = 'às ' + p.hora;
  p.lojas.forEach(function(l){ max = Math.max(max, l.qtd || 0); });
  if (p.repo && p.repo.pronto && p.repo.lojas) p.repo.lojas.forEach(function(r){ dur[r.id] = r; });
  if (p.offline) h += '<div class="sug c" style="margin:0"><b>Linx fora do ar.</b> Nome do catálogo guardado; estoque e preço indisponíveis agora.</div>';
  h += '<div class="card" style="padding:0;overflow:hidden"><button id="fotoBox" class="n-foto"></button><div style="padding:16px 18px 18px;display:flex;flex-direction:column;gap:12px"><div><div style="font-size:20px;font-weight:600;line-height:1.25;overflow-wrap:anywhere">'+esc(p.nome)+'</div><div class="muted" style="margin-top:4px">'+esc(p.ref)+(p.ref?' · ':'')+esc(p.codBarra)+'</div></div>' +
    '<div class="n-lin" style="align-items:flex-end"><div class="n-preco">'+(p.offline?'—':brl(p.precoVenda))+'</div><button id="fotoTroca" style="display:none;border:0;background:none;color:#1F56C4;font-size:14px;font-weight:500;padding:12px 0">Trocar foto</button></div>' +
    (p.custo !== null ? '<div class="muted">Custo total '+brl(p.custo)+markupHtml(p.precoVenda, p.custo)+'</div>' : '') + '</div></div>';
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
  h += '<div id="reservaMsg"></div><div id="fotoGrade" class="card" style="padding:12px;display:none"></div><div id="fotoGrande"></div>';
  h += p.extraPend ? '<div id="extraPend" class="card muted" style="text-align:center">Carregando giro e última compra…</div>' : cardGiro() + (p.repo && p.repo.comprar > 0 ? '<div class="sug c" style="margin:0">Para '+p.repo.dias+' dias, falta comprar <b>'+fmt(p.repo.comprar)+'</b>'+(p.compra && p.compra.fornecedor ? ' de '+esc(p.compra.fornecedor) : '')+'.</div>' : '') + cardCompra();
  if (USER.dono && !p.offline) h += '<button class="btn" id="cpBt" style="background:#0F766E" onclick="cpDoProduto()"'+(p.extraPend?' disabled':'')+'>'+(p.extraPend?'Buscando fornecedor…':'Pôr no pedido de compra')+'</button>';
  if (USER.so !== 'consulta' && !loja) h += '<button class="btn sec" onclick="modo=\'transferir\';mostrarProduto()">Transferir este produto</button>';
  var res = USER.so !== 'consulta' && USER.nome !== 'Galpão' && !p.offline && p.lojas[0] && p.lojas[0].qtd > 0;
  h += '<div class="n-pe">' + (res ? '<button class="btn sec" style="flex:1" onclick="reservarProduto()">Reservar</button>' : '') + '<button class="btn" style="flex:1.500;display:flex;align-items:center;justify-content:center;gap:10px" onclick="abrirScan(\'consultar\')">'+nIc(NI.cam,'#FFC52E',22)+'Escanear outro</button></div>';
  document.getElementById('prodConteudo').innerHTML = h;
  if (rm && rm.children.length) document.getElementById('reservaMsg').replaceWith(rm);
  projetar(); tela('tProduto'); pintarFoto(); if (mesma) window.scrollTo(0, y);
};
function nTransferir(aba, q){ lojaSel = aba; guardar('lojaSel', aba); modo = 'transferir'; mostrarProduto(); var i = document.getElementById('qtd'); if (i) { i.value = q; digitou(); i.scrollIntoView({ block: 'center' }); } }
