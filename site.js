(() => {
  'use strict';
  const REPO = 'nytryl/lost-worlds-legends-versoes';
  const BAIXAR = `https://github.com/${REPO}/releases/latest/download/LostWorldsLegends_Launcher.exe`;
  const T = {
    pt: { mJogo: 'O jogo', mClasses: 'Classes', mNov: 'Novidades', mBaixar: 'Baixar', lema: 'Um MMO de fantasia em 2D, desenhado quadro a quadro.', sub: 'Atravesse o Vale do Despertar, troque de classe quando quiser e enfrente o que saiu da fenda. A pré-alpha é grátis.',
      bBaixar: 'Baixar grátis', bSub: 'Launcher para Windows 10 e 11', vAtual: 'Versão do jogo:', hJogo: 'O que já dá para jogar',
      t1: 'Jogue online', d1: 'Veja outros jogadores no mapa e converse no chat. Todos no mesmo servidor, com os mesmos monstros.', t2: 'Skills com peso', d2: 'O Berserker já tem as 5 skills, com a ultimate Ruptura do Céu.', t3: 'Inventário e pets', d3: 'Monstros podem largar boosts, ouro e até virar o seu pet.', t4: 'Um mundo enorme', d4: 'A primeira região é o Vale do Despertar. As outras vêm nas próximas atualizações.',
      hClasses: 'Três classes, um só herói', iClasses: 'A classe é um item: consiga outra e troque pelo inventário, sem criar outro personagem.', nL: 'Ladino', nM: 'Mago', cB: 'Espada enorme, fúria e golpes de sol. Quanto mais luta, mais forte fica.', cL: 'Rápido e silencioso, com adaga em punho invertido. Skills próprias em breve.', cM: 'Fogo, gelo e vento lançados de longe. Skills próprias em breve.',
      hNov: 'Novidades', hBaixar: 'Comece em 3 passos', p1: 'Baixe e abra o launcher.', p2: 'Clique em Instalar. Ele baixa o jogo e avisa quando estiver pronto.', p3: 'Clique em Jogar e crie a sua conta. As próximas atualizações chegam pelo próprio launcher, sem baixar tudo de novo.',
      smart: 'O Windows pode mostrar "O Windows protegeu o computador", porque o programa é novo e ainda não tem assinatura paga. Clique em "Mais informações" e em "Executar assim mesmo".', req: 'Windows 10 ou 11 de 64 bits · cerca de 3,5 GB livres para instalar · internet', idade: '14+ · Recomendado para maiores de 14 anos', pre: 'Pré-alpha: o jogo está em desenvolvimento e o progresso pode ser zerado.' },
    en: { mJogo: 'The game', mClasses: 'Classes', mNov: 'News', mBaixar: 'Download', lema: 'A 2D fantasy MMO, drawn frame by frame.', sub: 'Cross the Awakening Vale, switch classes whenever you want and face what came out of the rift. The pre-alpha is free.',
      bBaixar: 'Download free', bSub: 'Launcher for Windows 10 and 11', vAtual: 'Game version:', hJogo: 'What you can play today',
      t1: 'Play online', d1: 'See other players on the map and chat with them. Everyone on the same server, with the same monsters.', t2: 'Skills with weight', d2: 'The Berserker already has all 5 skills, with the Sky Rupture ultimate.', t3: 'Inventory and pets', d3: 'Monsters can drop boosts, gold and even become your pet.', t4: 'A huge world', d4: 'The first region is the Awakening Vale. The others come in future updates.',
      hClasses: 'Three classes, one hero', iClasses: 'A class is an item: get another one and switch in your inventory, no new character needed.', nL: 'Rogue', nM: 'Mage', cB: 'A huge sword, fury and strikes of sunlight. The longer the fight, the stronger you get.', cL: 'Fast and silent, dagger in reverse grip. Own skills coming soon.', cM: 'Fire, ice and wind cast from afar. Own skills coming soon.',
      hNov: 'News', hBaixar: 'Start in 3 steps', p1: 'Download and open the launcher.', p2: 'Click Install. It downloads the game and tells you when it is ready.', p3: 'Click Play and create your account. Future updates arrive through the launcher, without downloading everything again.',
      smart: 'Windows may show "Windows protected your PC" because the program is new and not signed with a paid certificate yet. Click "More info" and then "Run anyway".', req: 'Windows 10 or 11, 64-bit · about 3.5 GB free to install · internet', idade: '14+ · Recommended for ages 14 and up', pre: 'Pre-alpha: the game is in development and progress may be reset.' }
  };
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  let lang = (() => { try { return localStorage.getItem('lwl_lang'); } catch (e) { return null; } })() || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  let nov = { versao: '', pt: [], en: [] };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
  function desenha() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-t]').forEach((e) => { e.textContent = T[lang][e.dataset.t]; });
    $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    $('#nVersao').textContent = nov.versao; $('#versao').textContent = nov.versao || 'pré-alpha';
    $('#lista').innerHTML = (nov[lang] || []).map((x) => `<li>${esc(x)}</li>`).join('');
  }
  $$('[data-baixar]').forEach((a) => { a.href = BAIXAR; });
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('lwl_lang', lang); } catch (e) { /* ok */ } desenha(); }));
  const s = $('.slides'); s.innerHTML = [...'abcdef'].map((k) => `<i style="background-image:url(img/fundo_${k}.jpg)"></i>`).join('');
  let i = 0; s.children[0].classList.add('on');
  setInterval(() => { s.children[i].classList.remove('on'); i = (i + 1) % 6; s.children[i].classList.add('on'); }, 7000);
  desenha();
  fetch(`https://raw.githubusercontent.com/${REPO}/main/noticias.json`).then((r) => (r.ok ? r : fetch('noticias.json'))).then((r) => r.json()).then((n) => { nov = n; desenha(); }).catch(() => {});
})();
