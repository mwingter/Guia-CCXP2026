const sources = {
  official: ["CCXP26 — experiências", "https://ccxp.com.br/experiencias/"],
  2024: ["CCXP24 — Estação Nerd", "https://estacaonerd.com/ccxp24-veja-aonde-e-quais-brindes-voce-pode-ganhar-no-evento-confira"],
  2025: ["CCXP25 — Suco de Mangá", "https://sucodemanga.com.br/brindes-da-ccxp25-uma-analise/"],
  press: ["CCXP25 — marcas participantes", "https://ccxp.com.br/imprensa/ccxp-25-bate-novo-recorde-com-numero-de-marcas-participantes/"],
  mentos26: ["CCXP26 — Mentos", "https://reportergeek.com.br/2026/11/30/ccxp26-mentos-reflex-como-jogar-ganhar-brindes/"],
  mentosOmelete: ["CCXP26 — Mentos no estande", "https://www.omelete.com.br/ccxp/mentos-ccxp-26"],
  prime26: ["CCXP26 — ativações Prime Video", "https://reportergeek.com.br/2026/11/28/ccxp26-ativacoes-prime-video-como-participar/"],
  guide26: ["CCXP26 — guia de ativações", "https://reportergeek.com.br/2026/11/28/ccxp26-guia-ativacoes-brindes-como-participar/"],
  crunch26: ["CCXP26 — ativações Crunchyroll", "https://br.ign.com/crunchyroll/157545/crunchyroll-retorna-a-ccxp-26-com-ativacoes-de-black-clover-kagurabachi-e-witch-hat-atelier-e-estudi"],
  naruto26: ["Naruto Card Game — CCXP 2026", "https://www.naruto-cardgame.com/en/news/ccxp-2026.php"],
  topps26: ["CCXP26 — Topps", "https://livemarketing.com.br/topps-ccxp26-estande-cards-colecionaveis"],
  jeep26: ["CCXP26 — Jeep / Vingadores", "https://reportergeek.com.br/2026/11/29/ccxp26-arena-vingadores-doutor-destino-ativacoes/"],
  paramount26: ["CCXP26 — fila virtual Paramount+", "https://reportergeek.com.br/2026/11/28/ccxp26-fila-virtual-paramount-ativacoes/"]
};

// Fields: title, brand, activity types, participation, activity, reward status, reward detail, restrictions, past gifts, source IDs.
const activations = [
  ["Mentos Fresh Dive | Se Joga","Mentos","Gincana interativa, Infantil","Ordem de chegada","Desafio em dupla: uma pessoa arremessa a bola para acertar o alvo e a outra fica no assento sobre a piscina de bolinhas. São três tentativas; quem estiver sozinho pode formar dupla com alguém da fila.","yes","Brinde Mentos para os dois participantes, independentemente do resultado.","Idade mínima 6 anos; altura mínima 1,20 m; peso máximo 100 kg. Há restrições para gestantes e pessoas com condições cardíacas, circulatórias, coluna/articulações, equilíbrio, mobilidade, epilepsia ou hipersensibilidade sensorial.","Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno e pacotes de Mentos na máquina de garra. Em outras edições, também houve distribuição de produtos da marca.",["2025","2024","mentos26","mentosOmelete"]],
  ["Mentos Reflex","Mentos","Gincana interativa","Ordem de chegada","Teste de agilidade e reflexos: tente agarrar o maior número possível de tubos de Mentos enquanto caem, dentro de um minuto.","yes","A quantidade capturada define o brinde; quanto melhor o desempenho, melhor a recompensa.","Restrições não informadas.","Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno e pacotes de Mentos na máquina de garra. Em outras edições, também houve distribuição de produtos da marca.",["2025","2024","mentos26","mentosOmelete"]],
  ["Mentos Potinho","Mentos","Gincana interativa","Ordem de chegada","Jogue uma bolinha em um painel de Plinko com pinos e some os pontos das três jogadas.","yes","A pontuação define o brinde; quanto maior o total, melhor a recompensa. A cobertura do estande também relata brindes para os participantes.","Restrições não informadas.","Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno e pacotes de Mentos na máquina de garra. Em outras edições, também houve distribuição de produtos da marca.",["2025","2024","mentos26","mentosOmelete"]],
  ["Do Trono ao Anel — Guilda Fantasia","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Tire 3 fotos ligadas a universos de fantasia, publique em rede social e mostre a publicação aos membros da Guilda na janela de validação. Hashtag #CCXP26 é opcional.","yes","Ribbon/fitinha colecionável da missão; estoque limitado.","Só pode ser validada em 03/12, das 18h às 19h, no ponto da Guilda no Magic Market. Entrega por ordem de chegada dentro da janela.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Evolukit by Chiaroscuro Studios","Chiaroscuro Studios","Exposição","Ordem de chegada","Conheça os móveis modulados Evolukit usados na ambientação do estande.","unknown","Não informado.","Sem restrição informada.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos, fotos e produtos à venda não significam necessariamente brinde gratuito.",["official"]],
  ["Trono do Cobra Commander","Hasbro","Foto épica","Ordem de chegada","Sente no trono do Comandante Cobra e registre a foto.","unknown","Não informado — oportunidade de foto.","Sem restrições informadas.","Não localizei confirmação confiável de brinde gratuito da Hasbro/G.I. Joe em edições anteriores que possa ser associada a esta ativação.",["official"]],
  ["Ciberland","Fundación Mapfre","Imersão, Gincana interativa","Ordem de chegada","Experiência educativa em formato de escape room sobre segurança e responsabilidade no ambiente digital.","unknown","Não informado.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes de ativações anteriores da Fundación Mapfre na CCXP.",["official"]],
  ["Harry Potter — Quadros interativos","3 Corações","Gincana interativa, Foto","Ordem de chegada","Interaja com quadros mágicos que se movimentam e tire fotos para aparecer como um dos quadros do estande.","unknown","Foto digital / participação; prêmio físico não informado.","Sem restrições informadas.","Na CCXP24 houve amostras de café e itens temáticos de Star Wars. Na CCXP25, copos colecionáveis para quem atingia a pontuação mínima, além de degustações de café, cappuccino, chá e gelato de cappuccino.",["2024","2025"]],
  ["Esteira Virtual","Red Bull","Imersão","Ordem de chegada","Na CCXPlay by Red Bull, desvie de obstáculos virtuais usando uma bola real na esteira interativa.","unknown","Prêmio não informado para esta atividade específica.","Não recomendado para pessoas com mobilidade reduzida.","Na CCXP24 foram relatadas latas de Red Bull e cordão para crachá em um quiz. Na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","2025","guide26"]],
  ["Artistas no estande — Quarta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","Encontro com artistas: Abel, Bruno Büll, Cris Bolson, Edu Souza, Ivan Reis, Jonas Trindade, Magenta, Manny Clark, Marcio Abreu, Mauro Fodra, Rafael Loureiro, Rapha Lobosco, Rodrigo Ovelha e Wilton Santos.","unknown","Autógrafo/foto dependem da dinâmica no local; brinde não informado.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Você é o Seu TCG","Seara","Foto, Customização digital","Ordem de chegada","Use o totem interativo para criar uma carta colecionável com sua imagem.","yes","Carta colecionável digital personalizada.","Sem restrições informadas.","Não localizei relato público suficientemente claro de brindes de uma ativação Seara em edições anteriores.",["press"]],
  ["Kawaii Mission — Missão: Futuro","Sanrio","Imersão","Retirada de senha","Jogo controlado pelos movimentos das mãos: escolha personagem, desvie de obstáculos, colete itens e coopere para cumprir desafios.","unknown","Prêmio não informado.","Retirada de senhas na abertura para sessões até 14h30; a partir das 15h para sessões posteriores.","Na CCXP25, foram relatados cordão e adesivos na ativação da Sanrio/Hello Kitty.",["2025"]],
  ["Harry Potter — Chapéu Seletor","3 Corações","Gincana interativa","Ordem de chegada","Interaja com o Chapéu Seletor e seja designado à Grifinória, Sonserina, Corvinal ou Lufa-Lufa.","yes","Bebida temática personalizada conforme a casa escolhida.","Sem restrições informadas.","Na CCXP24 houve amostras de café e itens temáticos de Star Wars. Na CCXP25, copos colecionáveis para quem atingia pontuação mínima, além de degustações e gelato de cappuccino.",["2024","2025"]],
  ["Naruto Card Game — Aprenda a Jogar","Bandai","Card games","Retirada de senha","Aprenda a jogar com monitores em uma sessão de tutorial; as senhas para o dia são distribuídas por ordem de chegada na abertura do estande.","yes","Card promocional CP-001 Chakra Card para participantes que cumprirem os requisitos, incluindo inscrição no canal NARUTO TCG UPDATES no TCG+ e pesquisa após a sessão.","Uma sessão por pessoa; material e tutorial em inglês. Senhas limitadas, distribuídas diariamente no estande.","Não localizei registro confiável de brindes anteriores da Bandai em ativações da CCXP.",["naruto26"]],
  ["Voltron — De Estranhos a Voltron","Prime Video","Imersão, Foto","Ordem de chegada","Grupo de cinco participantes pilota os Leões e precisa sincronizar ações. A experiência dura cerca de seis minutos, inclui um percurso pela história da franquia e cenário para fotos.","yes","Brinde ao sair; possível recompensa adicional se o time tiver bom desempenho.","Sem restrições informadas.","Amazon/Prime Video já distribuiu pins e broches de The Boys, capa do Capitão Pátria, mochilas de Fallout, garrafa de Reacher, cubo mágico de Nível Secreto, estatueta Vault-Boy e bottons. Na CCXP25 foram relatados pôster de dedo de The Boys, foto impressa de Spider-Noir e ações-surpresa com sacochila/cordão.",["2024","2025","prime26"]],
  ["Faça parte dessa mudança","SOS Mata Atlântica","Exposição, Participação colaborativa","Retirada de senha","Adicione seu nome à bandeira da SOS Mata Atlântica e acompanhe a participação no telão.","unknown","Não informado.","Senhas distribuídas em horários pré-determinados.","Não localizei registro público confiável de brindes de ativações anteriores da SOS Mata Atlântica na CCXP.",["official"]],
  ["Pac-Man do Shopito","Shopee","Gincana interativa","Ordem de chegada","Competição entre duas pessoas em jogo inspirado em Pac-Man; vence quem fizer a maior pontuação.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP25, visitantes relataram pins, chaveiros, pelúcias, pendrives, fones e outros itens obtidos na máquina de garra; disponibilidade variava conforme sorte e estoque.",["2025"]],
  ["Smile Cam","BB Visa","Gincana interativa","Presença no horário da ação","Participe da câmera de sorrisos durante a ação no Palco Omelete by BB Visa.","unknown","Prêmio não informado.","É preciso estar no Palco Omelete by BB Visa durante a ação.","Na CCXP24 foram relatados mochilas, óculos, canetas e copos. Na CCXP25 houve pin, pelúcia do Caramelo da Silva, cartão espelho e prêmios na máquina de garras; algumas mecânicas envolviam compras/investimento.",["2024","2025"]],
  ["T-Zombii — Zona de Descanso Pós-Apocalíptica","Audible","Imersão, Descanso","Ordem de chegada","Área de descanso temática com carregadores de celular e estações para ouvir audiosséries e audiolivros.","unknown","Não informado.","Sem restrições informadas.","Não localizei registro público confiável de brindes de ativações anteriores da Audible na CCXP.",["official"]],
  ["Seara — Missão Air Fryer Lendária","Seara","Imersão, Gincana, Realidade virtual","QR Code no local","Escaneie o QR Code, acesse o webapp e use óculos de realidade virtual. Escolha quatro produtos/poderes para derrotar monstros; cada inimigo gera pontos para o ranking.","unknown","Há ranking de pontos; prêmio não especificado no trecho consultado.","Não recomendada para menores de 7 anos. Fila por ordem de chegada.","Não localizei relato público suficientemente claro de brindes de uma ativação Seara em edições anteriores.",["press"]],
  ["Vire um Card de Futebol","Topps","Foto épica","Ordem de chegada","Faça uma foto para gerar uma cartinha personalizada.","yes","Card personalizado impresso durante a visita. A Topps também anunciou a distribuição de mais de 30 mil cards promocionais no estande.","Sem restrições informadas.","A Topps estreia na CCXP26; não há histórico de brindes de edições anteriores da marca na CCXP.",["topps26"]],
  ["Esquadrão 626","Disney","Gincana interativa","Abordagem de promotores","Promotores vestidos de azul/Stitch abordam visitantes; também é possível procurar a roleta para tentar a brincadeira.","yes","Roleta de brindes.","Sem restrições informadas.","Não localizei registro confiável de brindes da Disney em ativações anteriores da CCXP que possa ser associado a esta ação.",["guide26"]],
  ["Um Herói por um Dia — Vought Rising","Prime Video","Gincana, Imersão, Foto","Ordem de chegada","Na recepção, tire foto, responda cinco perguntas e receba uma missão. Depois, participe de um cenário de propaganda com ator e fotógrafo. Duração aproximada de seis minutos.","yes","Pin, pôster e retrato digital como Supe.","Idade mínima 12 anos.","Amazon/Prime Video já distribuiu pins e broches de The Boys, capa do Capitão Pátria, mochilas de Fallout, garrafa de Reacher, cubo mágico de Nível Secreto, estatueta Vault-Boy e bottons. Na CCXP25 foram relatados pôster de dedo de The Boys, foto impressa de Spider-Noir e ações-surpresa com sacochila/cordão.",["2024","2025","prime26"]],
  ["Avengers: Doomsday — Balde KFC Doutor Destino","KFC","Exposição","Ordem de chegada","Visite a exposição do balde promocional da parceria KFC/Disney.","unknown","Não informado — exposição do balde promocional.","Sem restrições informadas.","Não localizei registro confiável de brindes gratuitos de uma ativação KFC/Disney em edições anteriores. Baldes vendidos ou embalagens promocionais não são tratados como brinde.",["official"]],
  ["Witch Hat Atelier","Crunchyroll","Imersão, Customização","Agendamento","Torne-se aprendiz no ateliê de Qifrey, desenhe um feitiço e veja-o ganhar vida com tecnologia.","yes","Chapéus temáticos disponíveis por meio de tokens acumulados nas experiências; a descrição oficial da atividade informa que o participante leva seu desenho/círculo mágico para casa.","Assinantes Crunchyroll podem reservar horários pelo web app acessado via QR Code no estande. Pode causar tontura, vertigem ou náusea por estímulos visuais/sonoros.","Não localizei registro público confiável de brindes de ativações anteriores da Crunchyroll na CCXP.",["crunch26"]],
  ["MPEG by Chiaroscuro Studios","Chiaroscuro Studios","Exposição, Loja","Ordem de chegada","Visite o espaço da Editora MPEG no estande da Chiaroscuro para conhecer mangás e edições especiais.","unknown","Não informado — foco em lançamentos e edições especiais à venda.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Produtos à venda não significam necessariamente brinde gratuito.",["official"]],
  ["Trilha do Herói — Herói Guerreiro (03/12)","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Cumpra pelo menos 3 de 5 tarefas: foto com cosplay de lutador; recomendar 3 séries/animes de luta; fotografar uma arma do evento; fotografar 3 versões do mesmo personagem lutador; fazer pose de herói em dupla.","yes","Ribbon/insígnia do Herói Guerreiro; estoque limitado.","Validação no ponto da Guilda no Magic Market em 03/12, das 19h30 às 20h30. Entrega por ordem de chegada.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Artistas no estande — Quinta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","11h–13h: Bruno Büll, Edu Souza, Marcio Abreu, Cris Bolson. 13h–15h: Camilo Solano, Jonas Trindade, Priscilla Petraites, Rapha Lobosco. 15h–17h: Abel, Mauro Fodra, Wilton Santos, Magenta King. 17h–19h: Rafael Loureiro, Manny Clark, Ovelha, Ronan Cliquet.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Artistas no estande — Sexta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","11h–13h: Magenta King, Jonas Trindade, Mauro Fodra, Rapha Lobosco. 13h–15h: Bruno Büll, Marcio Abreu, Edu Souza, Cris Bolson. 15h–17h: Eduardo Pansica, Abel, Rafael Loureiro, Ovelha. 17h–19h: Priscilla Petraites, Manny Clark, Wilton Santos, Ronan Cliquet.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Artistas no estande — Sábado","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","10h–12h: Rafael Loureiro, Manny Clark, Ovelha, Jonas Trindade. 12h–14h: Greg Tocchini, Felipe Watanabe, Ig Guara, PJ Kaiowá. 14h–16h: Abel, Mauro Fodra, Lucas Meyer, Magenta King. 16h–18h: Camilo Solano, Priscilla Petraites, Wilton Santos, Eduardo Pansica. 18h–20h: Bruno Büll, Marcio Abreu, Edu Souza, Cris Bolson.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Black Clover","Crunchyroll","Imersão, Gincana","Agendamento","Entre em um castelo e lute utilizando grimórios e magia elemental inspirados em Black Clover.","unknown","A Crunchyroll anuncia pins da série entre os brindes disponíveis por tokens nas experiências; não há confirmação de qual atividade concede cada item.","Assinantes Crunchyroll podem reservar horários pelo web app acessado via QR Code no estande. Estímulos visuais e sonoros podem causar tontura, vertigem ou náusea.","Não localizei registro público confiável de brindes de ativações anteriores da Crunchyroll na CCXP.",["crunch26"]],
  ["Dimensão Projeto — Crie seu Paper Toy","Sebrae","Customização","Ordem de chegada","Crie um personagem próprio escolhendo características, roupas e acessórios; atividade também apresenta a trilha Games Starter do Sebrae.","yes","Paper toy personalizado para levar, conforme a descrição da atividade.","Sem restrições informadas.","Não localizei registro público confiável de brindes específicos do Sebrae nas ativações anteriores da CCXP.",["official"]],
  ["Ivan Reis & Ghost Machine","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","O artista Ivan Reis estará no estande durante todo o dia.","unknown","Autógrafo/foto; brinde não informado.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Sessão de autógrafos — Robert Coelho","Grok Games","Sessão de autógrafos","Ordem de chegada","06/12 (domingo), das 16h às 17h. Converse com o game designer e conheça os bastidores de Stonks, Shakespeare — Sonhos de um Bardo e Stitch 626.","unknown","Possibilidade de autografar sua cópia de jogo; brinde adicional não informado.","Sujeita à lotação.","Não localizei registro público confiável de brindes da Grok Games em ativações anteriores da CCXP.",["official"]],
  ["XPPen by Chiaroscuro Studios","XPPen","Imersão, Demonstração","Ordem de chegada","Teste mesas digitalizadoras e displays interativos para arte digital.","unknown","Não informado.","Sem restrições informadas.","Não localizei registro público confiável de brindes gratuitos da XPPen em ativações anteriores da CCXP.",["official"]],
  ["Red Bull Motorsports","Red Bull","Imersão, Simuladores","Ordem de chegada","Simuladores de corrida com F1 25 e simuladores de moto.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP24 foram relatadas latas de Red Bull e cordão para crachá em um quiz. Na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","2025"]],
  ["Red Bull Kumite — Gameplay","Red Bull","Gincana, Gameplay","Ordem de chegada","Estações de gameplay de Street Fighter 6.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP24 foram relatadas latas de Red Bull e cordão para crachá em um quiz. Na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","2025"]],
  ["Dimensão Talento — Desafio Liga Jovem","Sebrae","Gincana interativa","Ordem de chegada","Jogo inspirado em games para combinar elementos e avançar na criação de uma ideia inovadora.","unknown","Prêmio não informado.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes específicos do Sebrae nas ativações anteriores da CCXP.",["official"]],
  ["DAN DA DAN — Máquina de soco","DAN DA DAN","Imersão, Desafio","Ordem de chegada","Teste sua força na máquina de soco inspirada no Peeny Weeny.","yes","Brinde exclusivo ao final, conforme a descrição da ativação.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes de uma ativação DAN DA DAN em edições anteriores da CCXP.",["official"]],
  ["Estúdio de Dublagem","Crunchyroll","Imersão, Gravação","Agendamento","Escolha uma cena de anime — como Attack on Titan, Solo Leveling ou Frieren — e grave-a em cabine com orientação ao vivo de um dublador; receba o QR Code do vídeo.","yes","QR Code para acessar o vídeo da própria participação.","Sem restrição de idade; é necessário ouvir instruções e gravar a própria voz. QR Code no estande direciona ao agendamento pelo app.","Não localizei registro público confiável de brindes de ativações anteriores da Crunchyroll na CCXP.",["crunch26"]],
  ["Rolou! Uma Aventura Caótica — Adult Animation Prime Video","Prime Video","Gincana interativa","Ordem de chegada","Quatro duplas disputam simultaneamente em um tabuleiro de LED com cem casas. Cada partida dura cerca de quatro minutos.","yes","Todos recebem botton e adesivo; a dupla vencedora também ganha um baralho exclusivo.","Idade mínima 12 anos.","Amazon/Prime Video já distribuiu pins, bottons, pôsteres, itens de séries e outros brindes em edições anteriores; disponibilidade e mecânicas variam.",["2024","2025","prime26"]],
  ["Vingadores: Doutor Destino — Um Avenger a Mais","Jeep","Foto épica","Ordem de chegada","Tire uma foto e receba uma arte personalizada que coloca você e o Jeep Avenger como protagonistas no universo de Vingadores: Doutor Destino.","yes","Arte/banner personalizado para levar e compartilhar; a marca também anunciou brindes exclusivos.","Restrições não informadas.","A Jeep participa com esta ativação na CCXP26; não localizei registro confiável de brindes de ativações Jeep em edições anteriores da CCXP.",["jeep26"]],
  ["Tulsa King — Bred 2 Buck","Paramount+","Gincana interativa, Imersão","Fila presencial ou virtual","Explore a recriação do bar Bred 2 Buck, com desafio de deslizar copos, dardos, música e foto no trono.","unknown","Prêmio não especificado na descrição consultada.","Ordem de chegada ou fila virtual exclusiva para assinantes Paramount+, acessada pelo QR Code na entrada. Menores de 18 anos precisam de responsável legal e termo de responsabilidade.","Na CCXP24, a ativação Yellowjackets teve pin e pulseira. Na CCXP25 houve adesivos, bandana de Yellowstone, passaporte para carimbos e, em horários específicos, pin ou pelúcia de Tulsa King.",["2024","2025","paramount26"]],
  ["Pebolim da G3X","G3X","Gincana interativa","Detalhes de acesso não informados","A página oficial lista uma experiência de pebolim da G3X, mas a mecânica e os detalhes de participação precisam ser confirmados no estande.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe da G3X no evento.","Não localizei registro confiável de brindes da G3X em ativações anteriores da CCXP.",["official"]],
  ["Plutokê","Pluto TV","Gincana interativa, Karaokê","Detalhes de acesso não informados","A página oficial lista uma experiência de karaokê da Pluto TV; repertório e mecânica não detalhados nesta compilação.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe da Pluto TV no evento.","Não localizei registro confiável de brindes do Plutokê em edições anteriores da CCXP.",["official"]],
  ["Arte colaborativa: Vilões da DC","DC","Imersão","Detalhes de acesso não informados","A página oficial lista uma experiência de arte colaborativa inspirada nos vilões da DC; instruções de participação não detalhadas nesta compilação.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe da DC no evento.","Não localizei registro confiável de brindes desta ativação específica em edições anteriores da CCXP.",["official"]],
  ["Overpower by Chiaroscuro Studios","Chiaroscuro Studios","Exposição, Sessão de autógrafos, Meet & Greet","Detalhes de acesso não informados","A página oficial lista exposição e encontros/autógrafos no espaço Overpower by Chiaroscuro Studios.","unknown","Prêmio/brinde não informado.","Consulte a página oficial ou a equipe do estande para horários e regras de fila.","Não localizei uma lista confiável de brindes gratuitos distribuídos pelo estande da Chiaroscuro.",["official"]],
  ["Jet by Chiaroscuro Studios","Jet","Customização de itens","Detalhes de acesso não informados","A página oficial lista uma atividade de customização de itens da Jet by Chiaroscuro Studios; opções e mecânica não detalhadas nesta compilação.","unknown","Prêmio/brinde não informado.","Consulte a página oficial ou a equipe do estande para regras, disponibilidade e fila.","Não localizei registro confiável de brindes anteriores da Jet na CCXP.",["official"]],
  ["SESI 80 anos","SESI","Gincana interativa, Trivia","Detalhes de acesso não informados","A página oficial lista uma gincana com trivia comemorativa dos 80 anos do SESI; perguntas e mecânica não detalhadas nesta compilação.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe do SESI no evento.","Não localizei registro confiável de brindes de ativações anteriores do SESI na CCXP.",["official"]],
  ["Passaporte CCXPeiro","Guilda CCXP","Gincana interativa, Missão da Guilda","Horário / validação","Missão da Guilda CCXPeiros com validação em 06/12, das 17h15 às 18h15, no ponto indicado pela organização.","unknown","Premiação não informada nesta compilação.","Validação em horário específico; confirme local e requisitos na página oficial da Guilda.","As missões da Guilda são atividades da edição atual; não localizei uma relação estável de brindes de anos anteriores.",["official"]],
  ["Model Kit — Bandai Workshop","Bandai","Oficina, Customização","Detalhes de acesso não informados","Oficina prática para aprender a montar um model kit da Bandai.","unknown","Brinde não informado; a atividade é uma oficina de montagem.","Consulte a página oficial ou a equipe da Bandai para horários e necessidade de inscrição/senha.","Não localizei registro confiável de brindes anteriores da Bandai em ativações da CCXP.",["guide26"]],
  ["Kagurabachi — Katana gigante","Crunchyroll","Foto épica","Ordem de chegada","Tire uma foto com a katana de quatro metros inspirada em Kagurabachi.","unknown","Brinde não informado para esta atividade específica.","Consulte a equipe do estande para fila e disponibilidade.","Não localizei registro público confiável de brindes de ativações anteriores da Crunchyroll na CCXP.",["crunch26"]],
  ["Cápsula Imersiva de Experimentos — Free Fire: Daybreak","Free Fire","Imersão, Foto","Ordem de chegada","Tire uma foto na experiência imersiva de Free Fire: Daybreak e retire seu photocard impresso.","yes","Photocard impresso e um token para trocar por brinde na máquina do estande.","Consulte a equipe do estande para fila e disponibilidade dos tokens/brindes.","Não localizei registro público confiável de brindes desta ativação Free Fire em edições anteriores da CCXP.",["guide26"]],
  ["Harry Potter e a Pedra Filosofal — Experiência","HBO Max","Imersão, Foto","Detalhes de acesso não informados","Explore ambientes inspirados em Hogwarts e referências à série de Harry Potter e a Pedra Filosofal.","unknown","Prêmio/brinde não informado nesta compilação.","Consulte a página oficial ou a equipe do estande para mecânica, fila e regras.","Não localizei registro confiável de brindes desta ativação específica em edições anteriores da CCXP.",["guide26"]],
  ["Descendo a Montanha","Paramount+","Gincana, Imersão, Ranking","Fila virtual","Jogo de esqui atravessando universos de Yellowjackets, Tartarugas Ninja, Dexter, Avatar, Bob Esponja e Rancho Dutton; desvie de obstáculos e colete estrelas.","yes","Brindes especiais para quem alcançar as primeiras posições do ranking.","Fila presencial e fila virtual exclusiva para assinantes Paramount+. QR Code na entrada; vagas liberadas na abertura e possivelmente ao longo do dia.","Na CCXP24, a ativação Yellowjackets teve pin e pulseira. Na CCXP25 houve adesivos, bandana de Yellowstone, passaporte para carimbos e, em horários específicos, pin ou pelúcia de Tulsa King.",["2024","2025"]],
  ["Qual é o seu favorito? Experience","The Pokémon Company International","Imersão, Foto, Meet & Greet, Quiz","Ordem de chegada","Conheça Pikachu ou Eevee, tire fotos com pelúcias, participe de quiz, cole adesivos no mural e procure Ditto em painel inspirado em Pokémon Pokopia.","yes","Adesivos para o mural; outros brindes não especificados.","Sem restrições informadas.","Não localizei registro público confiável de brindes específicos da The Pokémon Company International em ativações anteriores da CCXP que possa ser associado a esta experiência.",["official"]],
  ["Caça às Artes: Multiverso dos Quadrinhos (05/12)","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Encontre no Artists’ Valley três artes: uma de Senhor dos Anéis, uma do Universo Absoluto da DC e uma obra autoral. Fotografe cada uma e apresente as três fotos na validação.","yes","Ribbon/fitinha; estoque limitado.","Validação em 05/12, das 16h às 17h, no ponto da Guilda no Magic Market. Entrega por ordem de chegada.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]]
];

const cardsElement = document.querySelector("#cards");
const searchInput = document.querySelector("#search");
const brandFilter = document.querySelector("#brand-filter");
const activityFilter = document.querySelector("#activity-filter");
const joinFilter = document.querySelector("#join-filter");
const rewardFilter = document.querySelector("#reward-filter");
const sortFilter = document.querySelector("#sort-filter");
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
  const rewardText = reward.toLocaleLowerCase("pt-BR");
  card.dataset.rewardPriority = rewardStatus !== "yes"
    ? "0"
    : /ranking|primeiras posições|vencedor|vencedora|desempenho|pontuação|pontos/.test(rewardText)
      ? "3"
      : /brinde|prêmio|premiação|card|cartão|pin|pôster|baralho|pelúcia|kit/.test(rewardText)
        ? "2"
        : "1";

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
activations.forEach((activation, index) => {
  const card = renderActivation(activation);
  card.dataset.originalOrder = String(index);
  cardsElement.append(card);
});
document.querySelector("#total-summary").textContent = `${activations.length} experiências compiladas`;

function applyFilters() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const cards = [...cardsElement.querySelectorAll(".card")];
  if (sortFilter.value === "name") {
    cards.sort((a, b) => a.querySelector("h2").textContent.localeCompare(b.querySelector("h2").textContent, "pt-BR"));
  } else if (sortFilter.value === "best-rewards") {
    cards.sort((a, b) => Number(b.dataset.rewardPriority) - Number(a.dataset.rewardPriority)
      || a.querySelector("h2").textContent.localeCompare(b.querySelector("h2").textContent, "pt-BR"));
  } else {
    cards.sort((a, b) => Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder));
  }
  cards.forEach((card) => cardsElement.append(card));

  let visible = 0;
  cards.forEach((card) => {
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
[brandFilter, activityFilter, joinFilter, rewardFilter, sortFilter].forEach((control) => {
  control.addEventListener("change", applyFilters);
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  brandFilter.value = "";
  activityFilter.value = "";
  joinFilter.value = "";
  rewardFilter.value = "";
  sortFilter.value = "catalog";
  applyFilters();
  searchInput.focus();
});
document.querySelector("#print-page").addEventListener("click", () => window.print());
applyFilters();
