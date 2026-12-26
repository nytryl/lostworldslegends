(() => {
  'use strict';
  const REPO = 'nytryl/lost-worlds-legends-versoes';
  const BAIXAR = `https://github.com/${REPO}/releases/latest/download/LostWorldsLegends_Launcher.exe`;
  const T = {
    pt: { mJogo: 'O jogo', mClasses: 'Classes', mNov: 'Novidades', mBaixar: 'Baixar', lema: 'Um MMO de fantasia em 2D, desenhado quadro a quadro.', sub: 'Atravesse o Vale do Despertar, troque de classe quando quiser e enfrente o que saiu da fenda. A pré-alpha é grátis.',
      bBaixar: 'Baixar grátis', bSub: 'Launcher para Windows 10 e 11', vAtual: 'Versão do jogo:', hJogo: 'O que já dá para jogar',
      t1: 'Jogue online', d1: 'Veja outros jogadores no mapa e converse no chat. Todos no mesmo servidor, com os mesmos monstros.', t2: 'Skills com peso', d2: 'Cada classe tem 5 skills próprias, e a quinta é a ultimate.', t3: 'Inventário e pets', d3: 'Monstros podem largar boosts, ouro e até virar o seu pet.', t4: 'Um mundo enorme', d4: 'A primeira região é o Vale do Despertar. As outras vêm nas próximas atualizações.',
      hClasses: 'Quatro classes, um só herói', iClasses: 'A classe é um item: consiga outra e troque pelo inventário, sem criar outro personagem.', nL: 'Ladino', nM: 'Mago', nH: 'Curandeiro', cH: 'Suporte. O Cajado do Sol fecha feridas, protege o grupo e castiga com luz quem chega perto demais. É a classe que estamos criando agora.', cB: 'Linha de frente. Espada enorme, golpes pesados e uma Fúria que cresce a cada pancada dada e recebida. Avança em cima do inimigo, atordoa, quebra a armadura dele e aguenta mais do que qualquer um.', cL: 'Assassino. Adaga em punho invertido, venenos que se acumulam e muita esquiva. Some nas sombras, aparece atrás do alvo e marca quem vai cair primeiro.', cM: 'Controle à distância. O fogo queima, o gelo prende e o vento afasta. Combina os elementos, se fecha numa barreira e termina a luta com uma tempestade.',
      mSobre: 'Sobre', hObra: 'Em desenvolvimento agora', tObra: 'Jogo completo', hSobre: 'Um mundo que ressurge das cinzas',
      s1: 'Lost Worlds Legends é um MMO de fantasia em 2D para PC. Ele nasce da saudade dos mundos online em que a gente entrava depois da aula, fazia amigos e perdia a noção da hora, com o visual e o cuidado de um jogo de hoje.',
      s2: 'Uma fenda se abriu no céu do Vale do Despertar. Ruínas acordaram, monstros saíram do mato e mundos que todos davam por perdidos começaram a voltar. Você acorda numa clareira, com uma arma na mão, no meio de tudo isso.',
      s3: 'Aqui você não fica preso a uma escolha: o mesmo herói pode ser Berserker, Ladino, Mago e, em breve, Curandeiro. E o jogo cresce na frente de quem joga, mapa por mapa, desde a pré-alpha.',
      hFut: 'O que espera por você', iFut: 'A grande aventura que estamos construindo. Cada parte chega ao jogo quando estiver pronta.',
      f1: 'Treze regiões', g1: 'Do Vale do Despertar aos Picos Gélidos, ao Deserto de Cristal, às Terras de Brasa e ao Domínio Sombrio. Cada uma com a sua gente, os seus monstros e os seus segredos.',
      f2: 'Sagas em cada região', g2: 'Histórias longas, contadas em missões variadas, que mudam de tom de um lugar para outro e levam até o que existe do outro lado da fenda.',
      f3: 'Chefes que dão trabalho', g3: 'Chefes com fases e golpes próprios. É deles que caem os equipamentos mais raros.',
      f4: 'Facções e fortalezas', g4: 'Escolha a quem ajudar, suba de rank com esforço de verdade e abra as portas e a loja da fortaleza de cada facção.',
      f5: 'Novas classes', g5: 'Mais formas de lutar para o mesmo herói. Conquiste outra classe e troque sem começar do zero.',
      f6: 'Melhor em grupo', g6: 'Um servidor só, com todo mundo no mesmo mundo: para caçar, conversar e enfrentar juntos o que ninguém vence sozinho.',
      hNov: 'Novidades', hBaixar: 'Comece em 3 passos', p1: 'Baixe e abra o launcher.', p2: 'Clique em Instalar. Ele baixa o jogo e avisa quando estiver pronto.', p3: 'Clique em Jogar e crie a sua conta. As próximas atualizações chegam pelo próprio launcher, sem baixar tudo de novo.',
      smart: 'O Windows pode mostrar "O Windows protegeu o computador", porque o programa é novo e ainda não tem assinatura paga. Clique em "Mais informações" e em "Executar assim mesmo".', hOutros: 'Mac e Android', aOutros: 'O jogo já roda nos dois: foi testado em um Mac e em um celular Android. Por enquanto essas versões estão pausadas, porque todo o trabalho está na versão de Windows. Quando abrirmos testes nelas, o aviso sai aqui e no Discord.', req: 'Windows 10 ou 11 de 64 bits · cerca de 4,5 GB livres para instalar · internet', idade: '14+ · Recomendado para maiores de 14 anos', pre: 'Pré-alpha: o jogo está em desenvolvimento e o progresso pode ser zerado.' },
    en: { mJogo: 'The game', mClasses: 'Classes', mNov: 'News', mBaixar: 'Download', lema: 'A 2D fantasy MMO, drawn frame by frame.', sub: 'Cross the Awakening Vale, switch classes whenever you want and face what came out of the rift. The pre-alpha is free.',
      bBaixar: 'Download free', bSub: 'Launcher for Windows 10 and 11', vAtual: 'Game version:', hJogo: 'What you can play today',
      t1: 'Play online', d1: 'See other players on the map and chat with them. Everyone on the same server, with the same monsters.', t2: 'Skills with weight', d2: 'Each class has 5 skills of its own, and the fifth is the ultimate.', t3: 'Inventory and pets', d3: 'Monsters can drop boosts, gold and even become your pet.', t4: 'A huge world', d4: 'The first region is the Awakening Vale. The others come in future updates.',
      hClasses: 'Four classes, one hero', iClasses: 'A class is an item: get another one and switch in your inventory, no new character needed.', nL: 'Rogue', nM: 'Mage', nH: 'Healer', cH: 'Support. The Sun Staff closes wounds, shields the party and burns with light whoever gets too close. This is the class we are building right now.', cB: 'Front line. A huge sword, heavy blows and a Fury that grows with every hit dealt and taken. Charges in, stuns, shatters armor and outlasts everyone else.', cL: 'Assassin. Reverse-grip dagger, stacking poisons and plenty of dodging. Slips into the shadows, reappears behind the target and marks who falls first.', cM: 'Ranged control. Fire burns, ice holds and wind pushes back. Combines the elements, closes up in a barrier and ends the fight with a storm.',
      mSobre: 'About', hObra: 'In development now', tObra: 'Full game', hSobre: 'A world rising from the ashes',
      s1: 'Lost Worlds Legends is a 2D fantasy MMO for PC. It comes from missing the online worlds we used to log into after school, where we made friends and lost track of time, with the look and care of a game made today.',
      s2: 'A rift opened in the sky above the Awakening Vale. Ruins woke up, monsters came out of the woods, and worlds everyone thought lost began to return. You wake up in a clearing, weapon in hand, in the middle of it all.',
      s3: 'Here you are not locked into one choice: the same hero can be a Berserker, a Rogue, a Mage and, soon, a Healer. And the game grows in front of its players, map by map, starting with the pre-alpha.',
      hFut: 'What awaits you', iFut: 'The great adventure we are building. Each part joins the game when it is ready.',
      f1: 'Thirteen regions', g1: 'From the Awakening Vale to the Frozen Peaks, the Crystal Desert, the Ember Lands and the Shadow Dominion. Each with its own people, monsters and secrets.',
      f2: 'A saga in every region', g2: 'Long stories told through varied quests, changing tone from place to place and leading to what lies on the other side of the rift.',
      f3: 'Bosses that fight back', g3: 'Bosses with phases and moves of their own. The rarest gear drops from them.',
      f4: 'Factions and fortresses', g4: 'Choose who to help, earn your rank with real effort and open the gates and the shop of each faction fortress.',
      f5: 'New classes', g5: 'More ways to fight with the same hero. Earn another class and switch without starting over.',
      f6: 'Better together', g6: 'A single server with everyone in the same world: to hunt, chat and face together what no one beats alone.',
      hNov: 'News', hBaixar: 'Start in 3 steps', p1: 'Download and open the launcher.', p2: 'Click Install. It downloads the game and tells you when it is ready.', p3: 'Click Play and create your account. Future updates arrive through the launcher, without downloading everything again.',
      smart: 'Windows may show "Windows protected your PC" because the program is new and not signed with a paid certificate yet. Click "More info" and then "Run anyway".', hOutros: 'Mac and Android', aOutros: 'The game already runs on both: it was tested on a Mac and on an Android phone. Those versions are on hold for now, because all the work is going into the Windows version. When we open tests for them, we will announce it here and on Discord.', req: 'Windows 10 or 11, 64-bit · about 4.5 GB free to install · internet', idade: '14+ · Recommended for ages 14 and up', pre: 'Pre-alpha: the game is in development and progress may be reset.' }
  };
  const $ = (s) => document.querySelector(s), $$ = (s) => document.querySelectorAll(s);
  let lang = (() => { try { return localStorage.getItem('lwl_lang'); } catch (e) { return null; } })() || ((navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en');
  let nov = { versao: '', pt: [], en: [] }, obra = null;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
  function desenha() {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    $$('[data-t]').forEach((e) => { e.textContent = T[lang][e.dataset.t]; });
    $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    $('#nVersao').textContent = nov.versao; $('#versao').textContent = nov.versao || 'pré-alpha';
    if (obra) { $('#pct').textContent = obra.pct + '%'; $('.barra i').style.width = obra.pct + '%'; $('.barra').setAttribute('aria-valuenow', obra.pct); $('#agora').innerHTML = obra.agora[lang].map((x) => `<li>${esc(x)}</li>`).join(''); $('#resumo').textContent = obra.resumo[lang]; }
    $('#lista').innerHTML = (nov[lang] || []).map((x) => `<li>${esc(x)}</li>`).join('');
  }
  $$('[data-baixar]').forEach((a) => { a.href = BAIXAR; });
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('lwl_lang', lang); } catch (e) { /* ok */ } desenha(); }));
  const s = $('.slides'); s.innerHTML = [...'abcdef'].map((k) => `<i style="background-image:url(img/fundo_${k}.jpg)"></i>`).join('');
  let i = 0; s.children[0].classList.add('on');
  setInterval(() => { s.children[i].classList.remove('on'); i = (i + 1) % 6; s.children[i].classList.add('on'); }, 7000);
  desenha();
  fetch('progresso.json').then((r) => r.json()).then((o) => { obra = o; $('.obra').classList.add('on'); desenha(); }).catch(() => {});      // Tools/progresso.py
  fetch(`https://raw.githubusercontent.com/${REPO}/main/noticias.json`).then((r) => (r.ok ? r : fetch('noticias.json'))).then((r) => r.json()).then((n) => { nov = n; desenha(); }).catch(() => {});
})();
