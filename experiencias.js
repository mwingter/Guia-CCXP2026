const sources = {
  official: ["CCXP26 — experiências", "https://ccxp.com.br/experiencias/"],
  2024: ["CCXP24 — Estação Nerd", "https://estacaonerd.com/ccxp24-veja-aonde-e-quais-brindes-voce-pode-ganhar-no-evento-confira"],
  2025: ["CCXP25 — Suco de Mangá", "https://sucodemanga.com.br/brindes-da-ccxp25-uma-analise/"],
  press: ["CCXP25 — marcas participantes", "https://ccxp.com.br/imprensa/ccxp-25-bate-novo-recorde-com-numero-de-marcas-participantes/"]
};

// Fields: title, brand, activity types, participation, activity, reward status, reward detail, restrictions, past gifts, source IDs.
const activations = [
  ["Mentos Fresh Dive | Se Joga","Mentos","Gincana interativa, Infantil","Ordem de chegada","Desafio em dupla: uma pessoa arremessa a bola para acertar o alvo e a outra fica no assento sobre a piscina de bolinhas. São três tentativas; quem estiver sozinho pode formar dupla com alguém da fila.","yes","Brinde Mentos para os dois participantes, independentemente do resultado.","Idade mínima 6 anos; altura mínima 1,20 m; peso máximo 100 kg. Há restrições para gestantes e pessoas com condições cardíacas, circulatórias, coluna/articulações, equilíbrio, mobilidade, epilepsia ou hipersensibilidade sensorial.","Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno e pacotes de Mentos na máquina de garra. Em outras edições, também houve distribuição de produtos da marca.",["2025","2024"]],
  ["Do Trono ao Anel — Guilda Fantasia","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Tire 3 fotos ligadas a universos de fantasia, publique em rede social e mostre a publicação aos membros da Guilda na janela de validação. Hashtag #CCXP26 é opcional.","yes","Ribbon/fitinha colecionável da missão; estoque limitado.","Só pode ser validada em 03/12, das 18h às 19h, no ponto da Guilda no Magic Market. Entrega por ordem de chegada dentro da janela.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Evolukit by Chiaroscuro Studios","Chiaroscuro Studios","Exposição","Ordem de chegada","Conheça os móveis modulados Evolukit usados na ambientação do estande.","unknown","Não informado.","Sem restrição informada.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos, fotos e produtos à venda não significam necessariamente brinde gratuito.",["official"]],
  ["Trono do Cobra Commander","Hasbro / G.I. Joe","Foto épica","Ordem de chegada","Sente no trono do Comandante Cobra e registre a foto.","unknown","Não informado — oportunidade de foto.","Sem restrições informadas.","Não localizei confirmação confiável de brinde gratuito da Hasbro/G.I. Joe em edições anteriores que possa ser associada a esta ativação.",["official"]],
  ["Ciberland","Fundación Mapfre","Imersão, Gincana interativa","Ordem de chegada","Experiência educativa em formato de escape room sobre segurança e responsabilidade no ambiente digital.","unknown","Não informado.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes de ativações anteriores da Fundación Mapfre na CCXP.",["official"]],
  ["Harry Potter — Quadros interativos","Harry Potter · 3 Corações","Gincana interativa, Foto","Ordem de chegada","Interaja com quadros mágicos que se movimentam e tire fotos para aparecer como um dos quadros do estande.","unknown","Foto digital / participação; prêmio físico não informado.","Sem restrições informadas.","Na CCXP24 houve amostras de café e itens temáticos de Star Wars. Na CCXP25, copos colecionáveis para quem atingia a pontuação mínima, além de degustações de café, cappuccino, chá e gelato de cappuccino.",["2024","2025"]],
  ["Esteira Virtual","Marca não identificada","Imersão","Ordem de chegada","Desvie de obstáculos virtuais usando uma bola real.","unknown","Não informado.","Não recomendado para pessoas com mobilidade reduzida.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Artistas no estande — Quarta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","Encontro com artistas: Abel, Bruno Büll, Cris Bolson, Edu Souza, Ivan Reis, Jonas Trindade, Magenta, Manny Clark, Marcio Abreu, Mauro Fodra, Rafael Loureiro, Rapha Lobosco, Rodrigo Ovelha e Wilton Santos.","unknown","Autógrafo/foto dependem da dinâmica no local; brinde não informado.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Você é o Seu TCG","Seara","Foto, Customização digital","Ordem de chegada","Use o totem interativo para criar uma carta colecionável com sua imagem.","yes","Carta colecionável digital personalizada.","Sem restrições informadas.","Não localizei relato público suficientemente claro de brindes de uma ativação Seara em edições anteriores.",["press"]],
  ["Kawaii Mission — Missão: Futuro","Hello Kitty and Friends / Sanrio","Imersão","Retirada de senha","Jogo controlado pelos movimentos das mãos: escolha personagem, desvie de obstáculos, colete itens e coopere para cumprir desafios.","unknown","Prêmio não informado.","Retirada de senhas na abertura para sessões até 14h30; a partir das 15h para sessões posteriores.","Na CCXP25, foram relatados cordão e adesivos na ativação da Sanrio/Hello Kitty.",["2025"]],
  ["Harry Potter — Chapéu Seletor","Harry Potter · 3 Corações","Gincana interativa","Ordem de chegada","Interaja com o Chapéu Seletor e seja designado à Grifinória, Sonserina, Corvinal ou Lufa-Lufa.","yes","Bebida temática personalizada conforme a casa escolhida.","Sem restrições informadas.","Na CCXP24 houve amostras de café e itens temáticos de Star Wars. Na CCXP25, copos colecionáveis para quem atingia pontuação mínima, além de degustações e gelato de cappuccino.",["2024","2025"]],
  ["Naruto Card Game — Aprenda a Jogar","Marca não identificada","Card games","Retirada de senha","Aprenda a jogar com monitores e conclua a atividade.","yes","Card promocional exclusivo ao final do tutorial/partida.","Material apenas em inglês. Senhas distribuídas em horários pré-determinados.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Voltron — De Estranhos a Voltron","Marca não identificada","Imersão, Foto","Ordem de chegada","Grupo de cinco participantes pilota Leões e precisa sincronizar ações. Experiência de cerca de seis minutos, com corredor expositivo e foto ao final.","yes","Brinde ao sair; possível recompensa adicional se o time tiver bom desempenho.","Sem restrições informadas.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Faça parte dessa mudança","SOS Mata Atlântica","Exposição, Participação colaborativa","Retirada de senha","Adicione seu nome à bandeira da SOS Mata Atlântica e acompanhe a participação no telão.","unknown","Não informado.","Senhas distribuídas em horários pré-determinados.","Não localizei registro público confiável de brindes de ativações anteriores da SOS Mata Atlântica na CCXP.",["official"]],
  ["Pac-Man do Shopito","Shopee","Gincana interativa","Ordem de chegada","Competição entre duas pessoas em jogo inspirado em Pac-Man; vence quem fizer a maior pontuação.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP25, visitantes relataram pins, chaveiros, pelúcias, pendrives, fones e outros itens obtidos na máquina de garra; disponibilidade variava conforme sorte e estoque.",["2025"]],
  ["Smile Cam","BB Visa · Palco Omelete","Gincana interativa","Presença no horário da ação","Participe da câmera de sorrisos durante a ação no Palco Omelete by BB Visa.","unknown","Prêmio não informado.","É preciso estar no Palco Omelete by BB Visa durante a ação.","Na CCXP24 foram relatados mochilas, óculos, canetas e copos. Na CCXP25 houve pin, pelúcia do Caramelo da Silva, cartão espelho e prêmios na máquina de garras; algumas mecânicas envolviam compras/investimento.",["2024","2025"]],
  ["T-Zombii — Zona de Descanso Pós-Apocalíptica","Audible","Imersão, Descanso","Ordem de chegada","Área de descanso temática com carregadores de celular e estações para ouvir audiosséries e audiolivros.","unknown","Não informado.","Sem restrições informadas.","Não localizei registro público confiável de brindes de ativações anteriores da Audible na CCXP.",["official"]],
  ["Seara — Missão Air Fryer Lendária","Seara","Imersão, Gincana, Realidade virtual","QR Code no local","Escaneie o QR Code, acesse o webapp e use óculos de realidade virtual. Escolha quatro produtos/poderes para derrotar monstros; cada inimigo gera pontos para o ranking.","unknown","Há ranking de pontos; prêmio não especificado no trecho consultado.","Não recomendada para menores de 7 anos. Fila por ordem de chegada.","Não localizei relato público suficientemente claro de brindes de uma ativação Seara em edições anteriores.",["press"]],
  ["Vire um Card de Futebol","Marca não identificada","Foto épica","Ordem de chegada","Faça uma foto para gerar uma cartinha personalizada.","yes","Card digital/personalizado inspirado no EA FC 27.","Sem restrições informadas.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Esquadrão 626","Marca não identificada","Gincana interativa","Abordagem de promotores","Promotores vestidos de azul/Stitch abordam visitantes; também é possível procurar a roleta para tentar a brincadeira.","yes","Roleta de brindes.","Sem restrições informadas.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Um Herói por um Dia — Vought Rising","Amazon Prime / Vought Rising","Gincana, Imersão, Foto","Ordem de chegada","Na recepção, tire foto, responda cinco perguntas e receba uma missão. Depois, participe de um cenário de propaganda com ator e fotógrafo. Duração aproximada de seis minutos.","yes","Pin, pôster e retrato digital como Supe.","Idade mínima 12 anos.","Amazon/Prime Video já distribuiu pins e broches de The Boys, capa do Capitão Pátria, mochilas de Fallout, garrafa de Reacher, cubo mágico de Nível Secreto, estatueta Vault-Boy e bottons. Na CCXP25 foram relatados pôster de dedo de The Boys, foto impressa de Spider-Noir e ações-surpresa com sacochila/cordão.",["2024","2025"]],
  ["Avengers: Doomsday — Balde KFC Doutor Destino","KFC · Disney","Exposição","Ordem de chegada","Visite a exposição do balde promocional da parceria KFC/Disney.","unknown","Não informado — exposição do balde promocional.","Sem restrições informadas.","Não localizei registro confiável de brindes gratuitos de uma ativação KFC/Disney em edições anteriores. Baldes vendidos ou embalagens promocionais não são tratados como brinde.",["official"]],
  ["Witch Hat Atelier","Marca não identificada","Imersão, Customização","Agendamento","Cinco participantes atuam como aprendizes, completam um círculo mágico guiado por desenho iluminado e lançam um feitiço coletivo.","yes","Cada participante leva seu desenho/círculo mágico para casa.","Pode causar tontura, vertigem ou náusea por estímulos visuais/sonoros; atenção às restrições de saúde do expositor. QR Code direciona ao agendamento pelo app.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["MPEG by Chiaroscuro Studios","Chiaroscuro Studios","Exposição, Loja","Ordem de chegada","Visite o espaço da Editora MPEG no estande da Chiaroscuro para conhecer mangás e edições especiais.","unknown","Não informado — foco em lançamentos e edições especiais à venda.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Produtos à venda não significam necessariamente brinde gratuito.",["official"]],
  ["Trilha do Herói — Herói Guerreiro (03/12)","Guilda CCXP RPG & Board","Missão da Guilda, Gincana","Horário / validação","Cumpra pelo menos 3 de 5 tarefas: foto com cosplay de lutador; recomendar 3 séries/animes de luta; fotografar uma arma do evento; fotografar 3 versões do mesmo personagem lutador; fazer pose de herói em dupla.","yes","Ribbon/insígnia do Herói Guerreiro; estoque limitado.","Validação no ponto da Guilda no Magic Market em 03/12, das 19h30 às 20h30. Entrega por ordem de chegada.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Artistas no estande — Quinta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","11h–13h: Bruno Büll, Edu Souza, Marcio Abreu, Cris Bolson. 13h–15h: Camilo Solano, Jonas Trindade, Priscilla Petraites, Rapha Lobosco. 15h–17h: Abel, Mauro Fodra, Wilton Santos, Magenta King. 17h–19h: Rafael Loureiro, Manny Clark, Ovelha, Ronan Cliquet.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Artistas no estande — Sexta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","11h–13h: Magenta King, Jonas Trindade, Mauro Fodra, Rapha Lobosco. 13h–15h: Bruno Büll, Marcio Abreu, Edu Souza, Cris Bolson. 15h–17h: Eduardo Pansica, Abel, Rafael Loureiro, Ovelha. 17h–19h: Priscilla Petraites, Manny Clark, Wilton Santos, Ronan Cliquet.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Artistas no estande — Sábado","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","10h–12h: Rafael Loureiro, Manny Clark, Ovelha, Jonas Trindade. 12h–14h: Greg Tocchini, Felipe Watanabe, Ig Guara, PJ Kaiowá. 14h–16h: Abel, Mauro Fodra, Lucas Meyer, Magenta King. 16h–18h: Camilo Solano, Priscilla Petraites, Wilton Santos, Eduardo Pansica. 18h–20h: Bruno Büll, Marcio Abreu, Edu Souza, Cris Bolson.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Black Clover","Marca não identificada","Imersão, Gincana","Agendamento","Equipes de três recebem grimórios com atributos mágicos aleatórios e escolhem a ordem dos poderes para uma batalha melhor de três.","unknown","Prêmio não informado.","QR Code no estande direciona ao agendamento pelo app. Estímulos visuais e sonoros podem causar tontura, vertigem ou náusea.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Dimensão Projeto — Crie seu Paper Toy","Sebrae","Customização","Ordem de chegada","Crie um personagem próprio escolhendo características, roupas e acessórios; atividade também apresenta a trilha Games Starter do Sebrae.","yes","Paper toy personalizado para levar, conforme a descrição da atividade.","Sem restrições informadas.","Não localizei registro público confiável de brindes específicos do Sebrae nas ativações anteriores da CCXP.",["official"]],
  ["Ivan Reis & Ghost Machine","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","O artista Ivan Reis estará no estande durante todo o dia.","unknown","Autógrafo/foto; brinde não informado.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Sessão de autógrafos — Robert Coelho","Grok Games","Sessão de autógrafos","Ordem de chegada","06/12 (domingo), das 16h às 17h. Converse com o game designer e conheça os bastidores de Stonks, Shakespeare — Sonhos de um Bardo e Stitch 626.","unknown","Possibilidade de autografar sua cópia de jogo; brinde adicional não informado.","Sujeita à lotação.","Não localizei registro público confiável de brindes da Grok Games em ativações anteriores da CCXP.",["official"]],
  ["XPPen by Chiaroscuro Studios","XPPen","Imersão, Demonstração","Ordem de chegada","Teste mesas digitalizadoras e displays interativos para arte digital.","unknown","Não informado.","Sem restrições informadas.","Não localizei registro público confiável de brindes gratuitos da XPPen em ativações anteriores da CCXP.",["official"]],
  ["Red Bull Motorsports","Red Bull","Imersão, Simuladores","Ordem de chegada","Simuladores de corrida com F1 25 e simuladores de moto.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP24 foram relatadas latas de Red Bull e cordão para crachá em um quiz. Na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","2025"]],
  ["Red Bull Kumite — Gameplay","Red Bull","Gincana, Gameplay","Ordem de chegada","Estações de gameplay de Street Fighter 6.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP24 foram relatadas latas de Red Bull e cordão para crachá em um quiz. Na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","2025"]],
  ["Dimensão Talento — Desafio Liga Jovem","Sebrae","Gincana interativa","Ordem de chegada","Jogo inspirado em games para combinar elementos e avançar na criação de uma ideia inovadora.","unknown","Prêmio não informado.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes específicos do Sebrae nas ativações anteriores da CCXP.",["official"]],
  ["DAN DA DAN — Máquina de soco","DAN DA DAN","Imersão, Desafio","Ordem de chegada","Teste sua força na máquina de soco inspirada no Peeny Weeny.","yes","Brinde exclusivo ao final, conforme a descrição da ativação.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes de uma ativação DAN DA DAN em edições anteriores da CCXP.",["official"]],
  ["Estúdio de Dublagem","Marca não identificada","Imersão, Gravação","Agendamento","Escolha uma cena de anime, grave-a em cabine com orientação ao vivo de um dublador e receba o QR Code do vídeo.","yes","QR Code para acessar o vídeo da própria participação.","Sem restrição de idade; é necessário ouvir instruções e gravar a própria voz. QR Code no estande direciona ao agendamento pelo app.","A marca/expositor não está identificado de forma suficiente para atribuir brindes de edições anteriores.",["official"]],
  ["Descendo a Montanha","Paramount+","Gincana, Imersão, Ranking","Fila virtual","Jogo de esqui atravessando universos de Yellowjackets, Tartarugas Ninja, Dexter, Avatar, Bob Esponja e Rancho Dutton; desvie de obstáculos e colete estrelas.","yes","Brindes especiais para quem alcançar as primeiras posições do ranking.","Fila presencial e fila virtual exclusiva para assinantes Paramount+. QR Code na entrada; vagas liberadas na abertura e possivelmente ao longo do dia.","Na CCXP24, a ativação Yellowjackets teve pin e pulseira. Na CCXP25 houve adesivos, bandana de Yellowstone, passaporte para carimbos e, em horários específicos, pin ou pelúcia de Tulsa King.",["2024","2025"]],
  ["Qual é o seu favorito? Experience","The Pokémon Company International","Imersão, Foto, Meet & Greet, Quiz","Ordem de chegada","Conheça Pikachu ou Eevee, tire fotos com pelúcias, participe de quiz, cole adesivos no mural e procure Ditto em painel inspirado em Pokémon Pokopia.","yes","Adesivos para o mural; outros brindes não especificados.","Sem restrições informadas.","Não localizei registro público confiável de brindes específicos da The Pokémon Company International em ativações anteriores da CCXP que possa ser associado a esta experiência.",["official"]],
  ["Caça às Artes: Multiverso dos Quadrinhos (05/12)","Guilda CCXP Quadrinhos","Missão da Guilda, Gincana","Horário / validação","Encontre no Artists’ Valley três artes: uma de Senhor dos Anéis, uma do Universo Absoluto da DC e uma obra autoral. Fotografe cada uma e apresente as três fotos na validação.","yes","Ribbon/fitinha; estoque limitado.","Validação em 05/12, das 16h às 17h, no ponto da Guilda no Magic Market. Entrega por ordem de chegada.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]]
];

const cardsElement = document.querySelector("#cards");
const searchInput = document.querySelector("#search");
const brandFilter = document.querySelector("#brand-filter");
const activityFilter = document.querySelector("#activity-filter");
const joinFilter = document.querySelector("#join-filter");
const rewardFilter = document.querySelector("#reward-filter");
const resultCount = document.querySelector("#result-count");
const emptyState = document.querySelector("#empty-state");

function makeSection(title, content) {
  const section = document.createElement("section");
  const heading = document.createElement("h3");
  const paragraph = document.createElement("p");
  heading.textContent = title;
  paragraph.textContent = content;
  section.append(heading, paragraph);
  return section;
}

function populateFilter(select, values) {
  [...new Set(values)].sort((a, b) => a.localeCompare(b, "pt-BR")).forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function renderActivation(activation) {
  const [title, brand, types, how, activity, rewardStatus, reward, notes, history, sourceIds] = activation;
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.search = [title, brand, types, how, activity, reward, notes, history].join(" ").toLocaleLowerCase("pt-BR");
  card.dataset.brand = brand;
  card.dataset.types = types;
  card.dataset.how = how;
  card.dataset.reward = rewardStatus;

  const header = document.createElement("div");
  header.className = "card-head";
  const titleBlock = document.createElement("div");
  const heading = document.createElement("h2");
  const brandName = document.createElement("div");
  heading.textContent = title;
  brandName.className = "brand";
  brandName.textContent = brand;
  titleBlock.append(heading, brandName);
  const status = document.createElement("span");
  status.className = `status ${rewardStatus}`;
  status.textContent = rewardStatus === "yes" ? "Recompensa indicada" : "Recompensa não confirmada";
  header.append(titleBlock, status);

  const tags = document.createElement("div");
  tags.className = "tags";
  types.split(", ").forEach((type) => {
    const tag = document.createElement("span");
    tag.className = "chip";
    tag.textContent = type;
    tags.append(tag);
  });
  const howTag = document.createElement("span");
  howTag.className = "chip";
  howTag.textContent = `Como participar: ${how}`;
  tags.append(howTag);

  const details = document.createElement("div");
  details.className = "details";
  details.append(
    makeSection("O que é / atividades", activity),
    makeSection("Como participar", how),
    makeSection("Tem prêmio ou brinde?", reward),
    makeSection("Restrições e observações", notes)
  );
  const historyBlock = document.createElement("section");
  historyBlock.className = "history";
  const historyTitle = document.createElement("h3");
  const historyText = document.createElement("p");
  historyTitle.textContent = `O que já teve de brinde em ativações de ${brand}?`;
  historyText.textContent = history;
  historyBlock.append(historyTitle, historyText);
  const sourceLine = document.createElement("p");
  sourceLine.className = "sources";
  sourceLine.append(document.createTextNode("Fontes: "));
  sourceIds.forEach((sourceId, index) => {
    const [label, url] = sources[sourceId];
    if (index) sourceLine.append(document.createTextNode(" · "));
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    sourceLine.append(link);
  });
  historyBlock.append(sourceLine);
  card.append(header, tags, details, historyBlock);
  return card;
}

populateFilter(brandFilter, activations.map(([title, brand]) => brand));
populateFilter(activityFilter, activations.flatMap(([, , types]) => types.split(", ")));
populateFilter(joinFilter, activations.map(([, , , how]) => how));
activations.forEach((activation) => cardsElement.append(renderActivation(activation)));
document.querySelector("#total-summary").textContent = `${activations.length} experiências compiladas`;

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  let visible = 0;
  cardsElement.querySelectorAll(".card").forEach((card) => {
    const matches = (!query || card.dataset.search.includes(query))
      && (!brandFilter.value || card.dataset.brand === brandFilter.value)
      && (!activityFilter.value || card.dataset.types.split(", ").includes(activityFilter.value))
      && (!joinFilter.value || card.dataset.how === joinFilter.value)
      && (!rewardFilter.value || card.dataset.reward === rewardFilter.value);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  resultCount.textContent = `Exibindo ${visible} de ${activations.length} experiências`;
  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", applyFilters);
[brandFilter, activityFilter, joinFilter, rewardFilter].forEach((control) => {
  control.addEventListener("change", applyFilters);
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  brandFilter.value = "";
  activityFilter.value = "";
  joinFilter.value = "";
  rewardFilter.value = "";
  applyFilters();
  searchInput.focus();
});
document.querySelector("#print-page").addEventListener("click", () => window.print());
applyFilters();
