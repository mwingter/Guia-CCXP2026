const sources = {
  official: ["CCXP26 — experiências", "https://ccxp.com.br/experiencias/"],
  2024: ["CCXP24 — Estação Nerd", "https://estacaonerd.com/ccxp24-veja-aonde-e-quais-brindes-voce-pode-ganhar-no-evento-confira"],
  cnn2024: ["CCXP24 — CNN Brasil", "https://www.cnnbrasil.com.br/entretenimento/brindes-da-ccxp24-bottons-camisetas-e-mais-entre-filas-quilometricas/"],
  cabana2024: ["CCXP24 — Cabana Geek", "https://cabanageek.com.br/aqui-estao-os-melhores-brindes-da-ccxp24-veja-a-lista/"],
  coracoes2024: ["CCXP24 — 3 Corações", "https://www.3coracoes.com.br/materias/3-coracoes-e-o-cafe-oficial-da-ccxp24-e-anuncia-duas-novas-cafeteiras-personalizadas-para-os-fas-de-star-wars/"],
  bb2024: ["CCXP24 — Banco do Brasil", "https://www.bb.com.br/pbb/pagina-inicial/imprensa/n/68330/Banco%20do%20Brasil%20lan%C3%A7a%20cart%C3%A3o%20tem%C3%A1tico%20da%20CCXP"],
  bbdetail2024: ["CCXP24 — Passageiro de Primeira", "https://passageirodeprimeira.com/banco-brasil-lanca-cartao-ourocard-visa-ccxp/"],
  2023: ["CCXP23 — Meio & Mensagem", "https://www.meioemensagem.com.br/midia/confira-as-ativacoes-de-marca-na-ccxp23"],
  uol2023: ["CCXP23 — UOL Splash", "https://www.uol.com.br/splash/noticias/2023/12/02/brindes-ccxp.htm"],
  estrelando2023: ["CCXP23 — Estrelando", "https://www.estrelando.com.br/nota/2023/11/30/o-que-fazer-nos-principais-estandes-da-ccxp23-onde-encontrar-brindes-veja-aqui-291308"],
  terra2023: ["CCXP23 — Terra", "https://www.terra.com.br/diversao/entre-telas/ccxp23-guia-definitivo-dos-brindes-distribuidos-no-evento,15067dc8329d7f06576a21af233a1c6aje35mekk.html"],
  2025: ["CCXP25 — Suco de Mangá", "https://sucodemanga.com.br/brindes-da-ccxp25-uma-analise/"],
  estadao2025: ["CCXP25 — Estadão / Minha Série", "https://www.estadao.com.br/minha-serie/cultura-geek/602636-melhores-brindes-da-ccxp-2025-confira-lista-e-onde-pegar/"],
  meugamer2025: ["CCXP25 — MeuGamer", "https://www.meugamer.com/noticias/guia-de-brindes-ccxp25/"],
  veja2025: ["CCXP25 — VEJA São Paulo", "https://vejasp.abril.com.br/coluna/melhores-filmes-series/ccxp25-estandes-brindes-guia/"],
  omelete2025: ["CCXP25 — Omelete", "https://www.omelete.com.br/series-tv/prime-video-estande-brindes-ccxp25"],
  ovicio2025: ["CCXP25 — O Vício", "https://ovicio.com.br/pennywise-yellowstone-transformers-e-mais-os-12-brindes-mais-incriveis-da-ccxp25/"],
  seara2025: ["CCXP25 — Diário do Grande ABC / Seara", "https://www.dgabc.com.br/Noticia/4273050/na-ccxp25-seara-tem-jogo-controlado-pela-mente-inspirado-em-stranger-things"],
  primePromoview2025: ["CCXP25 — Promoview / Spider-Noir", "https://www.promoview.com.br/nex-lab-tecnologia-ativacoes-ccxp25/"],
  bb2025: ["CCXP25 — Banco do Brasil", "https://www.bb.com.br/pbb/pagina-inicial/imprensa/n/68926/Banco%20do%20Brasil%20leva%20a%20Caramelol%C3%A2ndia%20para%20a%20CCXP%202025"],
  press: ["CCXP25 — marcas participantes", "https://ccxp.com.br/imprensa/ccxp-25-bate-novo-recorde-com-numero-de-marcas-participantes/"],
  mentos26: ["CCXP26 — Mentos", "https://reportergeek.com.br/2026/11/30/ccxp26-mentos-reflex-como-jogar-ganhar-brindes/"],
  mentosOmelete: ["CCXP26 — Mentos no estande", "https://www.omelete.com.br/ccxp/mentos-ccxp-26"],
  prime26: ["CCXP26 — ativações Prime Video", "https://reportergeek.com.br/2026/11/28/ccxp26-ativacoes-prime-video-como-participar/"],
  guide26: ["CCXP26 — guia de ativações", "https://reportergeek.com.br/2026/11/28/ccxp26-guia-ativacoes-brindes-como-participar/"],
  crunch26: ["CCXP26 — ativações Crunchyroll", "https://br.ign.com/crunchyroll/157545/crunchyroll-retorna-a-ccxp-26-com-ativacoes-de-black-clover-kagurabachi-e-witch-hat-atelier-e-estudi"],
  naruto26: ["Naruto Card Game — CCXP 2026", "https://www.naruto-cardgame.com/en/news/ccxp-2026.php"],
  topps26: ["CCXP26 — Topps", "https://livemarketing.com.br/topps-ccxp26-estande-cards-colecionaveis"],
  jeep26: ["CCXP26 — Jeep / Vingadores", "https://reportergeek.com.br/2026/11/29/ccxp26-arena-vingadores-doutor-destino-ativacoes/"],
  paramount26: ["CCXP26 — fila virtual Paramount+", "https://reportergeek.com.br/2026/11/28/ccxp26-fila-virtual-paramount-ativacoes/"],
  tmc26: ["CCXP26 — ativações e experiências", "https://tmc.com.br/entretenimento/ccxp26-ativacoes-marcas-experiencias-brindes/"],
  promoview26: ["CCXP26 — Promoview", "https://www.promoview.com.br/ccxp-2026-ativacoes-marcas/"],
  cupNoodles26: ["CCXP26 — Cup Noodles", "https://livemarketing.com.br/cup-noodles-ccxp26-escape-room-na-ousadia-do-japao"],
  nintendo26: ["CCXP26 — Nintendo", "https://epgrupo.com.br/the-legend-of-zelda-ocarina-of-time-e-destaque-do-estande-da-nintendo-na-ccxp26/"],
  fanta26: ["CCXP26 — Fanta", "https://conexaopop.com.br/fanta-transforma-estande-da-ccxp26-em-escape-game-de-terror/"],
  fantaGifts26: ["CCXP26 — brindes Fanta", "https://alternativanerd.com.br/variedades/fabrica-assombrada-de-fanta-na-ccxp-2026/"],
  lenovo26: ["CCXP26 — Lenovo e Iron Studios", "https://www.prnewswire.com/br/comunicados-para-a-imprensa/lenovo-e-iron-studios-levam-a-ccxp26-previa-de-residiuum-e-ativacoes-exclusivas-302951339.html"],
  meugamer26: ["CCXP26 — guia de brindes MeuGamer", "https://www.meugamer.com/cultura/guia-de-brindes-ccxp26/"],
  bbPress26: ["CCXP26 — experiências BB Visa", "https://www.publicitarioscriativos.com/fluxow7m-e-banco-do-brasil-levam-desafios-e-experiencias-imersivas-a-ccxp26/"],
  jeepPress26: ["CCXP26 — Jeep / ABRAJEEP", "https://abrajeep.org.br/jeep-avenger-serie-especial-marvel-e-destaque-da-marca-na-ccxp26/"],
  honda26: ["CCXP26 — Honda Kuromi", "https://adnews.com.br/post/honda-motos-leva-universo-da-kuromi-a-ccxp-26-em-parceria-com-a-sanrio"],
  piticas26: ["CCXP26 — lojas Piticas e BandUP", "https://arkade.com.br/piticas-e-bandup-levam-cinco-lojas-especiais-a-ccxp26-com-produtos-exclusivos-de-harry-potter-e-kagurabachi/"],
  spoilerReport: ["Relato de visitante — Spoiler Night (02/12/2026)", null],
  regWarner: ["Cadastro informado por visitante — não verificado", "https://warnernaccxp.com.br/auth/register"],
  regNintendo: ["Link de conta/QR informado por visitante — não verificado", "https://share.google/MhQM2WQxSxrVx8fuC"],
  regHbo: ["Agendamento informado por visitante — confira o domínio", "https://hbomaxnaccxp.com.br/"],
  regPrime: ["Cadastro informado por visitante — não verificado", "https://amazonprimenaccxp2026.com.br/tickets"],
  regCrunchyroll: ["Agendamento informado por visitante — não verificado", "https://www.crunchyrollnaccxp.com.br/agendamentos"],
  regSeara: ["Cadastro informado por visitante — não verificado", "https://mundo.seara.com.br/home"],
  regJeep: ["Cadastro informado por visitante — link no domínio Jeep", "https://www.jeep.com.br/form-eventos/jeep-avenger-ccxp.html?hubEvent=44"],
  regFanta: ["Cadastro informado por visitante — não verificado", "https://fantaccxp.picbrand.com.br/fanta-ccxp26/online"],
  regParamount: ["Cadastro informado por visitante — não verificado", "https://www.paramountplusnaccxp.com.br/home"],
  regHondaDance: ["Inscrição informada por visitante — domínio MyHonda", "https://cloud.motos.myhonda.com.br/ccxp26-honda?origem=stand"],
  regHondaPillows: ["Inscrição informada por visitante — domínio MyHonda", "https://cloud.motos.myhonda.com.br/ccxp26-estande?origem=stand"]
};

// Fields: title, brand, activity types, participation, activity, reward status, reward detail, restrictions, past gifts, source IDs.
const activations = [
  ["Mentos Fresh Dive | Se Joga","Mentos","Gincana interativa, Infantil","Ordem de chegada","Desafio em dupla: uma pessoa arremessa a bola para acertar o alvo e a outra fica no assento sobre a piscina de bolinhas. São três tentativas; quem estiver sozinho pode formar dupla com alguém da fila.","yes","Brinde Mentos para os dois participantes, independentemente do resultado.","Idade mínima 6 anos; altura mínima 1,20 m; peso máximo 100 kg. Há restrições para gestantes e pessoas com condições cardíacas, circulatórias, coluna/articulações, equilíbrio, mobilidade, epilepsia ou hipersensibilidade sensorial.","Na CCXP23, o simulador Jump to Refresh dava um kit Mentos; o ranking e as máquinas de garra também ofereciam prêmios como vale-compras de R$ 1 mil, itens LOUD, bucket hats, ecobags, pins e adesivos. Na CCXP24, relatos listaram shoulder bag, ecobag, mochila e cadeira gamer. Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno, pacotes de Mentos e itens de papelaria.",["2023","cabana2024","2025","meugamer2025","estadao2025","2024","mentos26","mentosOmelete"]],
  ["Mentos Reflex","Mentos","Gincana interativa","Ordem de chegada","Teste de agilidade e reflexos: tente agarrar o maior número possível de tubos de Mentos enquanto caem, dentro de um minuto.","yes","A quantidade capturada define o brinde; quanto melhor o desempenho, melhor a recompensa.","Restrições não informadas.","Na CCXP23, o simulador Jump to Refresh dava um kit Mentos; o ranking e as máquinas de garra também ofereciam prêmios como vale-compras de R$ 1 mil, itens LOUD, bucket hats, ecobags, pins e adesivos. Na CCXP24, relatos listaram shoulder bag, ecobag, mochila e cadeira gamer. Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno, pacotes de Mentos e itens de papelaria.",["2023","cabana2024","2025","meugamer2025","estadao2025","2024","mentos26","mentosOmelete"]],
  ["Mentos Potinho","Mentos","Gincana interativa","Ordem de chegada","Jogue uma bolinha em um painel de Plinko com pinos e some os pontos das três jogadas.","yes","A pontuação define o brinde; quanto maior o total, melhor a recompensa. A cobertura do estande também relata brindes para os participantes.","Restrições não informadas.","Na CCXP23, o simulador Jump to Refresh dava um kit Mentos; o ranking e as máquinas de garra também ofereciam prêmios como vale-compras de R$ 1 mil, itens LOUD, bucket hats, ecobags, pins e adesivos. Na CCXP24, relatos listaram shoulder bag, ecobag, mochila e cadeira gamer. Na CCXP25, foram relatados tubo porta-pôster, ecobag, caderno, pacotes de Mentos e itens de papelaria.",["2023","cabana2024","2025","meugamer2025","estadao2025","2024","mentos26","mentosOmelete"]],
  ["Do Trono ao Anel — Guilda Fantasia","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Tire 3 fotos ligadas a universos de fantasia, publique em rede social e mostre a publicação aos membros da Guilda na janela de validação. Hashtag #CCXP26 é opcional.","yes","Ribbon/fitinha colecionável da missão; estoque limitado.","Só pode ser validada em 03/12, das 18h às 19h, no ponto da Guilda no Magic Market. Entrega por ordem de chegada dentro da janela.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Evolukit by Chiaroscuro Studios","Chiaroscuro Studios","Exposição","Ordem de chegada","Conheça os móveis modulados Evolukit usados na ambientação do estande.","unknown","Não informado.","Sem restrição informada.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos, fotos e produtos à venda não significam necessariamente brinde gratuito.",["official"]],
  ["Trono do Cobra Commander","Hasbro","Foto épica","Ordem de chegada","Sente no trono do Comandante Cobra e registre a foto.","unknown","Não informado — oportunidade de foto.","Sem restrições informadas.","Não localizei confirmação confiável de brinde gratuito da Hasbro/G.I. Joe em edições anteriores que possa ser associada a esta ativação.",["official"]],
  ["Ciberland","Fundación Mapfre","Imersão, Gincana interativa","Ordem de chegada","Experiência educativa em formato de escape room sobre segurança e responsabilidade no ambiente digital.","unknown","Não informado.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes de ativações anteriores da Fundación Mapfre na CCXP.",["official"]],
  ["Harry Potter — Quadros interativos","3 Corações","Gincana interativa, Foto","Ordem de chegada","Interaja com quadros mágicos que se movimentam e tire fotos para aparecer como um dos quadros do estande.","unknown","Foto digital / participação; prêmio físico não informado.","Sem restrições informadas.","Na CCXP24, cosplayers e visitantes com acessórios de Star Wars podiam ganhar leite azul; o jogo do moedor premiava vencedores com copos colecionáveis que mudavam de cor e bebidas. Na CCXP25, jogos davam copos de R2-D2 ou C-3PO a quem alcançasse a pontuação exigida; também houve degustações e gelato de cappuccino.",["2024","coracoes2024","2025","estadao2025","meugamer2025"]],
  ["Esteira Virtual","Red Bull","Imersão","Ordem de chegada","Na CCXPlay by Red Bull, desvie de obstáculos virtuais usando uma bola real na esteira interativa.","unknown","Prêmio não informado para esta atividade específica.","Não recomendado para pessoas com mobilidade reduzida.","Na CCXP24, um quiz podia render lata de energético e cordão/tirante; na CCXP25, o Pit Stop Challenge dava uma lata ao final do desafio.",["2024","cnn2024","cabana2024","2025","guide26"]],
  ["Artistas no estande — Quarta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","Encontro com artistas: Abel, Bruno Büll, Cris Bolson, Edu Souza, Ivan Reis, Jonas Trindade, Magenta, Manny Clark, Marcio Abreu, Mauro Fodra, Rafael Loureiro, Rapha Lobosco, Rodrigo Ovelha e Wilton Santos.","unknown","Autógrafo/foto dependem da dinâmica no local; brinde não informado.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Você é o Seu TCG","Seara","Foto, Customização digital","Ordem de chegada","Use o totem interativo para criar uma carta colecionável com sua imagem.","yes","Carta colecionável digital personalizada.","Sem restrições informadas.","Na CCXP25, a Seara ofereceu chaveiros, meias, cadernos, bottoms, bastões infláveis e vouchers de alimentação como prêmios; na Máquina de Vento, fichas capturadas eram trocadas por brindes. O jogo inspirado em Stranger Things também incluía degustação de snacks.",["press","seara2025"]],
  ["Kawaii Mission — Missão: Futuro","Sanrio","Imersão","Retirada de senha","Jogo controlado pelos movimentos das mãos: escolha personagem, desvie de obstáculos, colete itens e coopere para cumprir desafios.","unknown","Prêmio não informado.","Retirada de senhas na abertura para sessões até 14h30; a partir das 15h para sessões posteriores.","Na CCXP25, relatos citam cordão, adesivos, coroas temáticas e suporte de crachá personalizado da Sanrio/Hello Kitty; itens dependiam da ativação e do estoque.",["2025","meugamer2025"]],
  ["Harry Potter — Chapéu Seletor","3 Corações","Gincana interativa","Ordem de chegada","Interaja com o Chapéu Seletor e seja designado à Grifinória, Sonserina, Corvinal ou Lufa-Lufa.","yes","Bebida temática personalizada conforme a casa escolhida.","Sem restrições informadas.","Na CCXP24, cosplayers e visitantes com acessórios de Star Wars podiam ganhar leite azul; o jogo do moedor premiava vencedores com copos colecionáveis que mudavam de cor e bebidas. Na CCXP25, jogos davam copos de R2-D2 ou C-3PO a quem alcançasse a pontuação exigida; também houve degustações e gelato de cappuccino.",["2024","coracoes2024","2025","estadao2025","meugamer2025"]],
  ["Naruto Card Game — Aprenda a Jogar","Bandai","Card games","Retirada de senha","Aprenda a jogar com monitores em uma sessão de tutorial; as senhas para o dia são distribuídas por ordem de chegada na abertura do estande.","yes","Card promocional CP-001 Chakra Card para participantes que cumprirem os requisitos, incluindo inscrição no canal NARUTO TCG UPDATES no TCG+ e pesquisa após a sessão.","Uma sessão por pessoa; material e tutorial em inglês. Senhas limitadas, distribuídas diariamente no estande.","Não localizei registro confiável de brindes anteriores da Bandai em ativações da CCXP.",["naruto26"]],
  ["Voltron — De Estranhos a Voltron","Prime Video","Imersão, Foto","Ordem de chegada","Grupo de cinco participantes pilota os Leões e precisa sincronizar ações. A experiência dura cerca de seis minutos, inclui um percurso pela história da franquia e cenário para fotos.","yes","Brinde ao sair; possível recompensa adicional se o time tiver bom desempenho.","Sem restrições informadas.","Na CCXP23, houve mochila de Fallout, capa do Capitão Pátria e pins/broches de The Boys. Na CCXP24, um desafio de cesta dava pin de The Boys e um jogo de associação de Fallout podia render garrafa de água de 2 L. Na CCXP25, houve bottons por seguir o Prime Video, mochila em desafio, luvas/cartaz de dedo de The Boys, botton e fichas de pôquer de Fallout, foto impressa de Spider-Noir e rodada extra na máquina para assinantes Prime.",["uol2023","cnn2024","2025","estadao2025","omelete2025","primePromoview2025","prime26"]],
  ["Faça parte dessa mudança","SOS Mata Atlântica","Exposição, Participação colaborativa","Retirada de senha","Adicione seu nome à bandeira da SOS Mata Atlântica e acompanhe a participação no telão.","unknown","Não informado.","Senhas distribuídas em horários pré-determinados.","Não localizei registro público confiável de brindes de ativações anteriores da SOS Mata Atlântica na CCXP.",["official"]],
  ["Pac-Man do Shopito","Shopee","Gincana interativa","Ordem de chegada","Competição entre duas pessoas em jogo inspirado em Pac-Man; vence quem fizer a maior pontuação.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP25, visitantes relataram pins, chaveiros, pelúcias, pendrives, fones e outros itens obtidos na máquina de garra; disponibilidade variava conforme sorte e estoque.",["2025"]],
  ["Smile Cam","BB Visa","Gincana interativa","Presença no horário da ação","Participe da câmera de sorrisos durante a ação no Palco Omelete by BB Visa.","unknown","Prêmio não informado.","É preciso estar no Palco Omelete by BB Visa durante a ação.","Na CCXP24, o Caramelo da Silva apareceu em pelúcias, pins e paper toys; a máquina também tinha óculos, shoulder bags e viseiras, e clientes Ourocard recebiam ecocopo a cada R$ 50 em compras. Na CCXP25, a pelúcia Caramelo exigia compras de R$ 400 com cartão BB e era limitada a uma por CPF; também houve acessórios, cartão temático, pin e prêmios na máquina.",["2024","bb2024","bbdetail2024","2025","bb2025"]],
  ["T-Zombii — Zona de Descanso Pós-Apocalíptica","Audible","Imersão, Descanso","Ordem de chegada","Área de descanso temática com carregadores de celular e estações para ouvir audiosséries e audiolivros.","unknown","Não informado.","Sem restrições informadas.","Não localizei registro público confiável de brindes de ativações anteriores da Audible na CCXP.",["official"]],
  ["Seara — Missão Air Fryer Lendária","Seara","Imersão, Gincana, Realidade virtual","QR Code no local","Escaneie o QR Code, acesse o webapp e use óculos de realidade virtual. Escolha quatro produtos/poderes para derrotar monstros; cada inimigo gera pontos para o ranking.","unknown","Há ranking de pontos; prêmio não especificado no trecho consultado.","Não recomendada para menores de 7 anos. Fila por ordem de chegada.","Não localizei relato público suficientemente claro de brindes de uma ativação Seara em edições anteriores.",["press"]],
  ["Vire um Card de Futebol","Topps","Foto épica","Ordem de chegada","Faça uma foto para gerar uma cartinha personalizada.","yes","Card personalizado impresso durante a visita. A Topps também anunciou a distribuição de mais de 30 mil cards promocionais no estande.","Sem restrições informadas.","A Topps estreia na CCXP26; não há histórico de brindes de edições anteriores da marca na CCXP.",["topps26"]],
  ["Esquadrão 626","Disney","Gincana interativa","Abordagem de promotores","Promotores vestidos de azul/Stitch abordam visitantes; também é possível procurar a roleta para tentar a brincadeira.","yes","Roleta de brindes.","Sem restrições informadas.","Na CCXP25, brindes do painel Disney+ incluíram sacola e tridente inflável de Percy Jackson, boné de Paradise e pôster da série. Eram brindes do painel, não necessariamente da roleta ou de cada ativação.",["guide26","2025","ovicio2025"]],
  ["Um Herói por um Dia — Vought Rising","Prime Video","Gincana, Imersão, Foto","Ordem de chegada","Na recepção, tire foto, responda cinco perguntas e receba uma missão. Depois, participe de um cenário de propaganda com ator e fotógrafo. Duração aproximada de seis minutos.","yes","Pin, pôster e retrato digital como Supe.","Idade mínima 12 anos.","Na CCXP23, houve mochila de Fallout, capa do Capitão Pátria e pins/broches de The Boys. Na CCXP24, um desafio de cesta dava pin de The Boys e um jogo de associação de Fallout podia render garrafa de água de 2 L. Na CCXP25, houve bottons por seguir o Prime Video, mochila em desafio, luvas/cartaz de dedo de The Boys, botton e fichas de pôquer de Fallout, foto impressa de Spider-Noir e rodada extra na máquina para assinantes Prime.",["uol2023","cnn2024","2025","estadao2025","omelete2025","primePromoview2025","prime26"]],
  ["Avengers: Doomsday — Balde KFC Doutor Destino","KFC","Exposição","Ordem de chegada","Visite a exposição do balde promocional da parceria KFC/Disney.","unknown","Não informado — exposição do balde promocional.","Sem restrições informadas.","Não localizei registro confiável de brindes gratuitos de uma ativação KFC/Disney em edições anteriores. Baldes vendidos ou embalagens promocionais não são tratados como brinde.",["official"]],
  ["Witch Hat Atelier","Crunchyroll","Imersão, Customização","Agendamento","Torne-se aprendiz no ateliê de Qifrey, desenhe um feitiço e veja-o ganhar vida com tecnologia.","yes","Chapéus temáticos disponíveis por meio de tokens acumulados nas experiências; a descrição oficial da atividade informa que o participante leva seu desenho/círculo mágico para casa.","Assinantes Crunchyroll podem reservar horários pelo web app acessado via QR Code no estande. Pode causar tontura, vertigem ou náusea por estímulos visuais/sonoros.","Na CCXP25, foram relatadas sacochila laranja, bastão luminoso e prêmios de gacha após participar das ativações, como leque, óculos e bowls; a obtenção dependia da mecânica e do estoque.",["2025","crunch26"]],
  ["MPEG by Chiaroscuro Studios","Chiaroscuro Studios","Exposição, Loja","Ordem de chegada","Visite o espaço da Editora MPEG no estande da Chiaroscuro para conhecer mangás e edições especiais.","unknown","Não informado — foco em lançamentos e edições especiais à venda.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Produtos à venda não significam necessariamente brinde gratuito.",["official"]],
  ["Trilha do Herói — Herói Guerreiro (03/12)","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Cumpra pelo menos 3 de 5 tarefas: foto com cosplay de lutador; recomendar 3 séries/animes de luta; fotografar uma arma do evento; fotografar 3 versões do mesmo personagem lutador; fazer pose de herói em dupla.","yes","Ribbon/insígnia do Herói Guerreiro; estoque limitado.","Validação no ponto da Guilda no Magic Market em 03/12, das 19h30 às 20h30. Entrega por ordem de chegada.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Artistas no estande — Quinta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","11h–13h: Bruno Büll, Edu Souza, Marcio Abreu, Cris Bolson. 13h–15h: Camilo Solano, Jonas Trindade, Priscilla Petraites, Rapha Lobosco. 15h–17h: Abel, Mauro Fodra, Wilton Santos, Magenta King. 17h–19h: Rafael Loureiro, Manny Clark, Ovelha, Ronan Cliquet.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Artistas no estande — Sexta-feira","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","11h–13h: Magenta King, Jonas Trindade, Mauro Fodra, Rapha Lobosco. 13h–15h: Bruno Büll, Marcio Abreu, Edu Souza, Cris Bolson. 15h–17h: Eduardo Pansica, Abel, Rafael Loureiro, Ovelha. 17h–19h: Priscilla Petraites, Manny Clark, Wilton Santos, Ronan Cliquet.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Artistas no estande — Sábado","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","10h–12h: Rafael Loureiro, Manny Clark, Ovelha, Jonas Trindade. 12h–14h: Greg Tocchini, Felipe Watanabe, Ig Guara, PJ Kaiowá. 14h–16h: Abel, Mauro Fodra, Lucas Meyer, Magenta King. 16h–18h: Camilo Solano, Priscilla Petraites, Wilton Santos, Eduardo Pansica. 18h–20h: Bruno Büll, Marcio Abreu, Edu Souza, Cris Bolson.","unknown","Autógrafo/foto; brinde não informado.","Fila por ordem de chegada; horários por artista.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Black Clover","Crunchyroll","Imersão, Gincana","Agendamento","Entre em um castelo e lute utilizando grimórios e magia elemental inspirados em Black Clover.","unknown","A Crunchyroll anuncia pins da série entre os brindes disponíveis por tokens nas experiências; não há confirmação de qual atividade concede cada item.","Assinantes Crunchyroll podem reservar horários pelo web app acessado via QR Code no estande. Estímulos visuais e sonoros podem causar tontura, vertigem ou náusea.","Na CCXP25, foram relatadas sacochila laranja, bastão luminoso e prêmios de gacha após participar das ativações, como leque, óculos e bowls; a obtenção dependia da mecânica e do estoque.",["2025","crunch26"]],
  ["Dimensão Projeto — Crie seu Paper Toy","Sebrae","Customização","Ordem de chegada","Crie um personagem próprio escolhendo características, roupas e acessórios; atividade também apresenta a trilha Games Starter do Sebrae.","yes","Paper toy personalizado para levar, conforme a descrição da atividade.","Sem restrições informadas.","Não localizei registro público confiável de brindes específicos do Sebrae nas ativações anteriores da CCXP.",["official"]],
  ["Ivan Reis & Ghost Machine","Chiaroscuro Studios","Meet & Greet, Autógrafos, Foto","Ordem de chegada","O artista Ivan Reis estará no estande durante todo o dia.","unknown","Autógrafo/foto; brinde não informado.","Sem restrições informadas.","Não localizei uma lista confiável de brindes distribuídos pelo estande da Chiaroscuro. Autógrafos e fotos não significam necessariamente brinde gratuito.",["official"]],
  ["Sessão de autógrafos — Robert Coelho","Grok Games","Sessão de autógrafos","Ordem de chegada","06/12 (domingo), das 16h às 17h. Converse com o game designer e conheça os bastidores de Stonks, Shakespeare — Sonhos de um Bardo e Stitch 626.","unknown","Possibilidade de autografar sua cópia de jogo; brinde adicional não informado.","Sujeita à lotação.","Não localizei registro público confiável de brindes da Grok Games em ativações anteriores da CCXP.",["official"]],
  ["XPPen by Chiaroscuro Studios","XPPen","Imersão, Demonstração","Ordem de chegada","Teste mesas digitalizadoras e displays interativos para arte digital.","unknown","Não informado.","Sem restrições informadas.","Não localizei registro público confiável de brindes gratuitos da XPPen em ativações anteriores da CCXP.",["official"]],
  ["Red Bull Motorsports","Red Bull","Imersão, Simuladores","Ordem de chegada","Simuladores de corrida com F1 25 e simuladores de moto.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP24, quiz e ativações davam lata de energético e cordão/tirante; na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","cnn2024","cabana2024","2025"]],
  ["Red Bull Kumite — Gameplay","Red Bull","Gincana, Gameplay","Ordem de chegada","Estações de gameplay de Street Fighter 6.","unknown","Prêmio não informado.","Sem restrições informadas.","Na CCXP24, quiz e ativações davam lata de energético e cordão/tirante; na CCXP25, a ativação Pit Stop Challenge dava uma lata ao final do desafio.",["2024","cnn2024","cabana2024","2025"]],
  ["Dimensão Talento — Desafio Liga Jovem","Sebrae","Gincana interativa","Ordem de chegada","Jogo inspirado em games para combinar elementos e avançar na criação de uma ideia inovadora.","unknown","Prêmio não informado.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes específicos do Sebrae nas ativações anteriores da CCXP.",["official"]],
  ["DAN DA DAN — Máquina de soco","DAN DA DAN","Imersão, Desafio","Ordem de chegada","Teste sua força na máquina de soco inspirada no Peeny Weeny.","yes","Brinde exclusivo ao final, conforme a descrição da ativação.","Não recomendado para pessoas com deficiência visual.","Não localizei registro público confiável de brindes de uma ativação DAN DA DAN em edições anteriores da CCXP.",["official"]],
  ["Estúdio de Dublagem","Crunchyroll","Imersão, Gravação","Agendamento","Escolha uma cena de anime — como Attack on Titan, Solo Leveling ou Frieren — e grave-a em cabine com orientação ao vivo de um dublador; receba o QR Code do vídeo.","yes","QR Code para acessar o vídeo da própria participação.","Sem restrição de idade; é necessário ouvir instruções e gravar a própria voz. QR Code no estande direciona ao agendamento pelo app.","Na CCXP25, foram relatadas sacochila laranja, bastão luminoso e prêmios de gacha após participar das ativações, como leque, óculos e bowls; a obtenção dependia da mecânica e do estoque.",["2025","crunch26"]],
  ["Rolou! Uma Aventura Caótica — Adult Animation Prime Video","Prime Video","Gincana interativa","Inscrição no painel de controle do estande","Quatro duplas disputam em um tabuleiro de LED com cem casas; consulte no painel as regras e a forma de entrar na partida, que dura cerca de quatro minutos.","yes","Informações publicadas: todos recebem botton e adesivo; a dupla vencedora ganha um baralho exclusivo. Relato da Spoiler Night: a equipe perdedora recebeu um pin de uma série não identificada.","Idade mínima 12 anos. O pin relatado por visitante pode variar conforme estoque ou partida; confirme no estande.","Na CCXP23, houve mochila de Fallout, capa do Capitão Pátria e pins/broches de The Boys. Na CCXP24, um desafio de cesta dava pin de The Boys e um jogo de associação de Fallout podia render garrafa de água de 2 L. Na CCXP25, houve bottons por seguir o Prime Video, mochila em desafio, luvas/cartaz de dedo de The Boys, botton e fichas de pôquer de Fallout, foto impressa de Spider-Noir e rodada extra na máquina para assinantes Prime.",["uol2023","cnn2024","2025","estadao2025","omelete2025","primePromoview2025","prime26","spoilerReport","regPrime"]],
  ["Vingadores: Doutor Destino — Um Avenger a Mais","Jeep","Foto épica, Questionário, Publicação em rede social","Ordem de chegada","Tire uma foto na ativação. Segundo relato da Spoiler Night, responder ao questionário dá acesso ao chaveiro de plástico; publicar uma foto do estande com #jeepavenger dá acesso ao chaveiro de metal.","yes","Relato de visitante: 1 chaveiro de plástico após responder ao questionário e 1 chaveiro de metal após publicar a foto com #jeepavenger. A arte/banner personalizado da foto também foi anunciada para a ativação.","Condições dos chaveiros relatadas por visitante e sujeitas a alteração/estoque; confirme no estande as regras para publicação.","A Jeep participa com esta ativação na CCXP26; não localizei registro confiável de brindes de ativações Jeep em edições anteriores da CCXP.",["jeep26","jeepPress26","spoilerReport","regJeep"]],
  ["Tulsa King — Bred 2 Buck","Paramount+","Gincana interativa, Imersão","Fila presencial ou virtual","Explore a recriação do bar Bred 2 Buck, com desafio de deslizar copos, dardos, música e foto no trono.","unknown","Prêmio não especificado na descrição consultada.","Ordem de chegada ou fila virtual exclusiva para assinantes Paramount+, acessada pelo QR Code na entrada. Menores de 18 anos precisam de responsável legal e termo de responsabilidade.","Na CCXP24, Yellowjackets oferecia pulseira e a ativação de Dexter dava pôster com chaveiro. Na CCXP25, houve adesivos e passaporte de carimbos; o quiz de Star Trek dava pin e adesivo, e uma sessão premiada de Tulsa King podia render mini cabra de pelúcia. A VEJA também relatou óculos, leque, Funko Pop, vales-compras e um Golden Ticket de R$ 3 mil por dia na máquina de prêmios.",["2024","cnn2024","cabana2024","2025","estadao2025","veja2025","meugamer2025","paramount26"]],
  ["Pebolim da G3X","G3X","Gincana interativa","Detalhes de acesso não informados","A página oficial lista uma experiência de pebolim da G3X, mas a mecânica e os detalhes de participação precisam ser confirmados no estande.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe da G3X no evento.","Não localizei registro confiável de brindes da G3X em ativações anteriores da CCXP.",["official"]],
  ["Plutokê","Pluto TV","Gincana interativa, Karaokê","Detalhes de acesso não informados","A página oficial lista uma experiência de karaokê da Pluto TV; repertório e mecânica não detalhados nesta compilação.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe da Pluto TV no evento.","Não localizei registro confiável de brindes do Plutokê em edições anteriores da CCXP.",["official"]],
  ["Arte colaborativa: Vilões da DC","DC","Imersão","Detalhes de acesso não informados","A página oficial lista uma experiência de arte colaborativa inspirada nos vilões da DC; instruções de participação não detalhadas nesta compilação.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe da DC no evento.","Na CCXP23, a Warner informou ecobags em ativações de Aquaman 2 (DC) e Duna 2; o relato não separa os brindes por franquia. Na CCXP25, a área Supergirl (Warner/DC) teve desafios e acesso a uma máquina de prêmios; a VEJA relatou óculos temáticos, leque, Funko Pop, vales-compras e um Golden Ticket diário de R$ 3 mil, sujeito à sorte.",["official","estrelando2023","veja2025"]],
  ["Overpower by Chiaroscuro Studios","Chiaroscuro Studios","Exposição, Sessão de autógrafos, Meet & Greet","Detalhes de acesso não informados","A página oficial lista exposição e encontros/autógrafos no espaço Overpower by Chiaroscuro Studios.","unknown","Prêmio/brinde não informado.","Consulte a página oficial ou a equipe do estande para horários e regras de fila.","Não localizei uma lista confiável de brindes gratuitos distribuídos pelo estande da Chiaroscuro.",["official"]],
  ["Jet by Chiaroscuro Studios","Jet","Customização de itens","Detalhes de acesso não informados","A página oficial lista uma atividade de customização de itens da Jet by Chiaroscuro Studios; opções e mecânica não detalhadas nesta compilação.","unknown","Prêmio/brinde não informado.","Consulte a página oficial ou a equipe do estande para regras, disponibilidade e fila.","Não localizei registro confiável de brindes anteriores da Jet na CCXP.",["official"]],
  ["SESI 80 anos","SESI","Gincana interativa, Trivia","Detalhes de acesso não informados","A página oficial lista uma gincana com trivia comemorativa dos 80 anos do SESI; perguntas e mecânica não detalhadas nesta compilação.","unknown","Prêmio não informado.","Consulte a página oficial ou a equipe do SESI no evento.","Não localizei registro confiável de brindes de ativações anteriores do SESI na CCXP.",["official"]],
  ["Passaporte CCXPeiro","Guilda CCXP","Gincana interativa, Missão da Guilda","Horário / validação","Missão da Guilda CCXPeiros com validação em 06/12, das 17h15 às 18h15, no ponto indicado pela organização.","unknown","Premiação não informada nesta compilação.","Validação em horário específico; confirme local e requisitos na página oficial da Guilda.","As missões da Guilda são atividades da edição atual; não localizei uma relação estável de brindes de anos anteriores.",["official"]],
  ["Model Kit — Bandai Workshop","Bandai","Oficina, Customização","Detalhes de acesso não informados","Oficina prática para aprender a montar um model kit da Bandai.","unknown","Brinde não informado; a atividade é uma oficina de montagem.","Consulte a página oficial ou a equipe da Bandai para horários e necessidade de inscrição/senha.","Não localizei registro confiável de brindes anteriores da Bandai em ativações da CCXP.",["guide26"]],
  ["Kagurabachi — Katana gigante","Crunchyroll","Foto épica","Ordem de chegada","Tire uma foto com a katana de quatro metros inspirada em Kagurabachi.","unknown","Brinde não informado para esta atividade específica.","Consulte a equipe do estande para fila e disponibilidade.","Na CCXP25, foram relatadas sacochila laranja, bastão luminoso e prêmios de gacha após participar das ativações, como leque, óculos e bowls; a obtenção dependia da mecânica e do estoque.",["2025","crunch26"]],
  ["Cápsula Imersiva de Experimentos — Free Fire: Daybreak","Free Fire","Imersão, Foto","Ordem de chegada","Tire uma foto na experiência imersiva de Free Fire: Daybreak e retire seu photocard impresso.","yes","Photocard impresso e um token para trocar por brinde na máquina do estande.","Consulte a equipe do estande para fila e disponibilidade dos tokens/brindes.","Não localizei registro público confiável de brindes desta ativação Free Fire em edições anteriores da CCXP.",["guide26"]],
  ["Harry Potter e a Pedra Filosofal — Experiência","HBO Max","Imersão, Foto","Detalhes de acesso não informados","Explore ambientes inspirados em Hogwarts e referências à série de Harry Potter e a Pedra Filosofal.","unknown","Prêmio/brinde não informado nesta compilação.","Consulte a página oficial ou a equipe do estande para mecânica, fila e regras.","Na CCXP23, o estande compartilhado da Warner Bros. Discovery reuniu HBO Max, Warner Bros. Pictures e Games; relatos citam pôsteres de A Casa do Dragão, sem atribuir todos os itens a uma divisão específica. Na CCXP25, o painel de Primal distribuiu kit com sacola, boné, adesivos e pôster; A Knight of the Seven Kingdoms também teve ecobag temática e espadas infláveis. São brindes de painéis/estande, não garantidos nesta experiência.",["guide26","2023","terra2023","2025","ovicio2025"]],
  ["Descendo a Montanha","Paramount+","Gincana, Imersão, Ranking","Fila virtual","Jogo de esqui atravessando universos de Yellowjackets, Tartarugas Ninja, Dexter, Avatar, Bob Esponja e Rancho Dutton; desvie de obstáculos e colete estrelas.","yes","Brindes especiais para quem alcançar as primeiras posições do ranking.","Fila presencial e fila virtual exclusiva para assinantes Paramount+. QR Code na entrada; vagas liberadas na abertura e possivelmente ao longo do dia.","Na CCXP24, Yellowjackets oferecia pulseira e a ativação de Dexter dava pôster com chaveiro. Na CCXP25, houve adesivos e passaporte de carimbos; o quiz de Star Trek dava pin e adesivo, e uma sessão premiada de Tulsa King podia render mini cabra de pelúcia. A VEJA também relatou óculos, leque, Funko Pop, vales-compras e um Golden Ticket de R$ 3 mil por dia na máquina de prêmios.",["2024","cnn2024","cabana2024","2025","estadao2025","veja2025","meugamer2025"]],
  ["Qual é o seu favorito? Experience","The Pokémon Company International","Imersão, Foto, Meet & Greet, Quiz","Ordem de chegada","Conheça Pikachu ou Eevee, tire fotos com pelúcias, participe de quiz, cole adesivos no mural e procure Ditto em painel inspirado em Pokémon Pokopia.","yes","Adesivos para o mural; outros brindes não especificados.","Sem restrições informadas.","Não localizei registro público confiável de brindes específicos da The Pokémon Company International em ativações anteriores da CCXP que possa ser associado a esta experiência.",["official"]],
  ["Caça às Artes: Multiverso dos Quadrinhos (05/12)","Guilda CCXP","Missão da Guilda, Gincana","Horário / validação","Encontre no Artists’ Valley três artes: uma de Senhor dos Anéis, uma do Universo Absoluto da DC e uma obra autoral. Fotografe cada uma e apresente as três fotos na validação.","yes","Ribbon/fitinha; estoque limitado.","Validação em 05/12, das 16h às 17h, no ponto da Guilda no Magic Market. Entrega por ordem de chegada.","As missões da Guilda são atividades da edição atual. Não localizei uma relação estável de brindes de anos anteriores que confirme recompensas futuras.",["official"]],
  ["Escape Room Na Ousadia do Japão","Cup Noodles","Imersão, Gincana","Grupos de quatro pessoas","Resolva em equipe três desafios sobre a nova linha: decifre uma mensagem em um quebra-cabeça, identifique sabores pelos emojis dos ingredientes e associe os tipos de massa aos produtos. A missão é divulgada como uma experiência de até um minuto.","yes","Uma unidade de Cup Noodles para degustação ao concluir o percurso.","Acesso em grupos; fila, inscrição e restrições não detalhadas nas fontes consultadas.","Não localizei registros públicos confiáveis de brindes de ativações anteriores da Cup Noodles na CCXP.",["cupNoodles26","promoview26","tmc26"]],
  ["Fábrica Assombrada — Escape Game","Fanta","Imersão, Gincana","Detalhes de acesso não informados","Percorra uma fábrica assombrada em grupo, atravesse um labirinto de feixes de luz, revele pistas com luz ultravioleta, resolva enigmas e religue circuitos para recuperar bebidas desaparecidas.","yes","Reportagens citam tirantes e um copo exclusivo com LED; a mecânica e os critérios de distribuição não foram detalhados.","A experiência acontece de 03 a 06/12; regras de fila, idade e acesso não informadas.","Não localizei registros públicos confiáveis de brindes de ativações anteriores da Fanta na CCXP.",["fanta26","fantaGifts26","tmc26"]],
  ["Jogos e fotos no estande Nintendo","Nintendo","Gameplay, Foto, Meet & Greet","Detalhes de acesso não informados","Teste jogos para Nintendo Switch 2, incluindo The Legend of Zelda: Ocarina of Time, e participe de fotos com a réplica da Espada Mestra e de encontros com Mario e Luigi.","unknown","Brinde não informado para esta atividade.","Fila, agendamento e restrições não detalhados na divulgação consultada.","Não localizei registro público confiável de brindes distribuídos pela Nintendo em ativações anteriores da CCXP.",["nintendo26","tmc26"]],
  ["Sacochila Nintendo Switch Sports Resort","Nintendo","Retirada de brinde","QR Code no local","Apresente no balcão de check-in o QR Code da sua conta My Nintendo para retirar a sacochila temática.","yes","Sacochila de Nintendo Switch Sports Resort, enquanto durarem os estoques.","Exige conta My Nintendo e apresentação do QR Code; disponibilidade limitada.","Não localizei registro público confiável de brindes distribuídos pela Nintendo em ativações anteriores da CCXP.",["nintendo26","meugamer26"]],
  ["Boogie Bears Survival — competição Lenovo Legion","Lenovo","Gameplay, Ranking","Gameplay no estande","Dispute o minigame de tiro no mapa Boogie Bears Survival, no Fortnite. A maior pontuação diária vence; o registro presencial no estande é necessário para concorrer às impressoras 3D.","yes","1º lugar diário: notebook Lenovo Legion. 2º e 3º lugares: impressora 3D Bambu Lab e kit Residiuum.","Competição diária de 03 a 06/12; condições completas de inscrição e desempate não informadas.","Não localizei registro confiável de brindes da Lenovo em ativações anteriores da CCXP.",["lenovo26","tmc26"]],
  ["Boogie Bears Escape Room — Fortnite","Lenovo","Gameplay, Imersão","Detalhes de acesso não informados","Experiência de Fortnite ambientada no universo Boogie Bears, disponível em estações de jogo Lenovo Legion. A divulgação não detalha as etapas do desafio.","unknown","Prêmio não informado para esta experiência.","Regras de fila e participação não detalhadas na divulgação consultada.","Não localizei registro confiável de brindes da Lenovo em ativações anteriores da CCXP.",["lenovo26"]],
  ["Escolha o nome do dragão mascote Lenovo","Lenovo","Votação, Gincana","Votação presencial","Vote no estande para escolher entre Legron, Legionix e Legrax.","yes","Participantes da votação concorrem diariamente a um notebook Lenovo Legion; os vencedores são anunciados no encerramento do evento.","Regras de votação, elegibilidade e sorteio não detalhadas na divulgação consultada.","Não localizei registro confiável de brindes da Lenovo em ativações anteriores da CCXP.",["lenovo26"]],
  ["Fandom Quest — BB Visa","BB Visa","Gincana, Trabalho em equipe","Participação em equipes de quatro pessoas","Relato da Spoiler Night: passe por desafios de charadas e adivinhação. A divulgação da ativação descreve quatro tabuleiros e quatro etapas rápidas, com desafios de universos da cultura pop.","yes","Relato de visitante: adesivo para quem participa; haveria um brinde adicional ao concluir a última etapa, mas o item e a entrega não foram confirmados pelo informante. A divulgação prévia diz que, ao completar o percurso, a equipe escolhe um brinde.","A mecânica e o brinde adicional relatados podem variar; confirme regras e estoque no estande.","Na CCXP24, o Caramelo da Silva apareceu em pelúcias, pins e paper toys; clientes Ourocard também recebiam ecocopo em compras. Na CCXP25, a pelúcia Caramelo exigia compras com cartão BB e houve acessórios, cartão temático, pin e prêmios na máquina.",["bbPress26","promoview26","spoilerReport","bb2024","bb2025"]],
  ["Pelúcia Caramelo da Silva — compras BB Visa","BB Visa","Retirada de brinde","Compra + comprovante","Faça compras a partir de R$ 800 na CCXP26 usando cartão Banco do Brasil Visa e apresente o comprovante no estande.","yes","Pelúcia do Caramelo da Silva, sujeita à quantidade disponível.","Valor mínimo de R$ 800 em compras elegíveis; distribuição limitada.","Na CCXP24, o Caramelo da Silva apareceu em pelúcias, pins e paper toys; clientes Ourocard também recebiam ecocopo em compras. Na CCXP25, a pelúcia Caramelo exigia compras com cartão BB e houve acessórios, cartão temático, pin e prêmios na máquina.",["meugamer26","promoview26","bb2024","bb2025"]],
  ["Caça aos pins Caramelo — BB Visa","BB Visa","Gincana, Caça ao tesouro","Procure pelo personagem no pavilhão","Encontre o personagem Caramelo espalhado pelo pavilhão durante a ação de caça ao tesouro.","yes","A organização da ativação prevê 2.500 pins; disponibilidade e distribuição por participante não informadas.","Locais, horários e limite por pessoa não detalhados.","Na CCXP24, o Caramelo da Silva apareceu em pelúcias, pins e paper toys; clientes Ourocard também recebiam ecocopo em compras. Na CCXP25, houve acessórios, cartão temático, pin e prêmios na máquina.",["promoview26","bb2024","bb2025"]],
  ["ONE PIECE Grand Showcase","ONE PIECE","Exposição, Imersão","Detalhes de acesso não informados","Espaço imersivo de 500 m² com grandes esculturas infláveis de Luffy em diferentes transformações, incluindo Gear 2, Gear 4 e Gear 5.","unknown","Prêmio ou brinde não informado.","Mecânica de visitação e restrições não detalhadas na reportagem.","Não localizei registro público confiável de brindes de ativações anteriores de ONE PIECE na CCXP.",["tmc26"]],
  ["Universos de Duna: Parte Três e Godzilla e Kong: Supernova","Warner Bros.","Imersão","Detalhes de acesso não informados","Atividades de estande inspiradas nos filmes Duna: Parte Três e Godzilla e Kong: Supernova, divulgadas para o espaço da Warner Bros.","unknown","Prêmio ou brinde não informado para essas atividades.","Mecânica, fila e restrições não detalhadas na reportagem.","Na CCXP23, a Warner informou ecobags em ativações de Aquaman 2 e Duna 2. Na CCXP25, a área Supergirl/DC teve desafios e acesso a uma máquina de prêmios; os itens variavam conforme a mecânica.",["tmc26","promoview26","estrelando2023","veja2025"]],
  ["Crunchyroll Station — máquina de brindes","Crunchyroll","Gincana, Retirada de brinde","Troca de fichas","Junte duas fichas válidas recebidas nas ativações da Crunchyroll para tentar a máquina de brindes; a bolinha retirada determina o item.","yes","Itens possíveis incluem tote bags, adesivos, pins, pôsteres e mangás; depende do resultado e do estoque.","É necessário obter duas fichas válidas nas experiências; quantidade de tentativas e estoque não informados.","Na CCXP25, foram relatadas sacochila laranja, bastão luminoso e prêmios de gacha após participar das ativações, como leque, óculos e bowls; a obtenção dependia da mecânica e do estoque.",["guide26","crunch26","regCrunchyroll"]],
  ["Kuromi — Dança Honda","Honda","Dança, Gincana","Inscrição online informada por visitante","Participe da ativação de dança inspirada em Kuromi; regras, horários e disponibilidade devem ser confirmados no estande.","unknown","Prêmio/brinde não confirmado para esta ativação.","Link de inscrição foi enviado por visitante e não foi verificado independentemente. Confira o endereço com a Honda antes de informar dados.","A Honda anunciou experiências e brindes no estande CCXP26; não localizei histórico confiável de brindes desta ativação específica.",["honda26","regHondaDance"]],
  ["Kuromi — Piscina de almofadas Honda","Honda","Gincana, Caça ao tesouro","Inscrição online informada por visitante","Participe da piscina de almofadas e tente localizar a almofada com a chave.","yes","Relato de visitante: quem encontra a almofada com a chave ganha um espelho; quem não encontra recebe um cordão de pescoço Kuromi.","Brindes e critérios baseados em relato da Spoiler Night; sujeitos a estoque e alterações. Confirme no estande. O link de inscrição não foi verificado independentemente.","A Honda anunciou experiências e distribuição de brindes no estande CCXP26; não localizei histórico confiável desta ativação específica.",["honda26","spoilerReport","regHondaPillows"]],
  ["Caixa surpresa — Fandom Box","Fandom Box","Caixa surpresa, Produto à venda","Compra no estande (R$ 80, segundo relato)","Caixa surpresa vendida no evento; o preço e a composição abaixo são de um relato de compra da Spoiler Night.","unknown","Relato de uma unidade comprada por R$ 80: 1 colecionável, 1 botom, 1 bola, 1 lancheira e 1 balde de pipoca. Produto pago, não brinde gratuito; conteúdo pode variar.","Preço, conteúdo e disponibilidade não confirmados oficialmente e podem variar por caixa/estoque.","",["spoilerReport"]],
  ["Caixa surpresa — Piticas","Piticas","Caixa surpresa, Produto à venda","Compra no estande (R$ 60, segundo relato)","Caixa surpresa vendida no evento; o preço e a composição abaixo correspondem a uma unidade relatada na Spoiler Night.","unknown","Relato de uma unidade comprada por R$ 60: camiseta e dois itens (caneca e botom). Produto pago, não brinde gratuito; conteúdo pode variar.","Preço, conteúdo e disponibilidade não confirmados oficialmente e podem variar por caixa/estoque.","Produtos da Piticas/BandUP anunciados para venda na CCXP26; compra de produtos não é brinde gratuito.",["spoilerReport","piticas26"]],
  ["Links de inscrição — Warner Bros.","Warner Bros.","Inscrição, Link externo","Cadastro online informado por visitante","Link de cadastro enviado por visitante. As regras e experiências vinculadas devem ser confirmadas no estande e nos canais oficiais da marca.","unknown","Não se aplica — link de inscrição.","O endereço não foi verificado independentemente; confirme o domínio com a Warner/CCXP antes de informar dados pessoais.","",["regWarner"]],
  ["Links de inscrição — Nintendo","Nintendo","Inscrição, Link externo","Conta My Nintendo / QR Code","Relato enviado por visitante: crie uma conta My Nintendo e apresente o QR Code da conta. O link fornecido é um compartilhamento Google e não foi confirmado como página oficial de inscrição.","unknown","Não se aplica — link de orientação/conta.","Não insira dados de conta em páginas que não sejam da Nintendo; confirme a orientação no estande.","",["regNintendo","nintendo26"]],
  ["Links de agendamento — HBO Max","HBO Max","Agendamento, Link externo","Agendamento online ou fila presencial","O link de agendamento foi enviado por visitante; reportagens sobre a experiência também indicam agendamento pelo site dedicado e fila presencial.","unknown","Não se aplica — link de agendamento.","O endereço exato foi citado em reportagem, mas confirme o domínio antes de informar dados. A fila presencial pode depender de disponibilidade.","",["regHbo","guide26"]],
  ["Links de inscrição — Seara","Seara","Inscrição, Link externo","Cadastro online informado por visitante","Link de cadastro enviado por visitante para as ativações Seara; confirme no estande qual experiência exige cadastro.","unknown","Não se aplica — link de inscrição.","O link não foi verificado independentemente; confira o domínio e a necessidade de cadastro com a Seara antes de informar dados.","",["regSeara"]],
  ["Links de inscrição — Fanta","Fanta","Inscrição, Link externo","Cadastro online informado por visitante","Link de cadastro enviado por visitante para a Fábrica Assombrada.","unknown","Não se aplica — link de inscrição.","O link não foi verificado independentemente; confirme o domínio com a Fanta/CCXP antes de informar dados.","",["regFanta","fanta26"]],
  ["Links de inscrição — Paramount+","Paramount+","Inscrição, Link externo","Cadastro online informado por visitante","Link de cadastro enviado por visitante; a página oficial da ativação também pode oferecer fila virtual pelo QR Code no estande.","unknown","Não se aplica — link de inscrição.","O link não foi verificado independentemente. Para a fila virtual, confirme a instrução e o endereço do QR Code no local.","",["regParamount","paramount26"]],
  ["Links de inscrição — Prime Video","Prime Video","Inscrição, Link externo","Cadastro online informado por visitante","Link de cadastro enviado por visitante para ativações Prime Video; confirme no estande se é necessário agendamento ou se a entrada é por ordem de chegada.","unknown","Não se aplica — link de inscrição.","O link não foi verificado independentemente; confirme o domínio com a Prime Video/CCXP antes de informar dados.","",["regPrime","prime26"]],
  ["Links de agendamento — Crunchyroll","Crunchyroll","Agendamento, Link externo","Agendamento online / QR Code","Link de agendamento enviado por visitante. A divulgação das experiências informa que assinantes Crunchyroll podem reservar horários pelo web app acessado via QR Code do estande.","unknown","Não se aplica — link de agendamento.","O endereço não foi verificado independentemente; confirme o QR Code e o domínio oficial no estande antes de informar dados.","",["regCrunchyroll","crunch26"]],
  ["Links de inscrição — Jeep","Jeep","Inscrição, Link externo","Cadastro online informado por visitante","Link de cadastro enviado por visitante para a ativação Jeep Avenger.","unknown","Não se aplica — link de inscrição.","O link fornecido usa domínio da Jeep; confirme no estande o formulário e os dados solicitados.","",["regJeep","jeepPress26"]],
  ["Links de inscrição — Honda Kuromi","Honda","Inscrição, Link externo","Cadastro online informado por visitante","Links enviados por visitante para as ativações de dança e piscina de almofadas Kuromi.","unknown","Não se aplica — link de inscrição.","Os endereços usam subdomínio MyHonda, mas não foram verificados independentemente. Confirme com a Honda antes de informar dados pessoais.","",["regHondaDance","regHondaPillows","honda26"]]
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
  const titleRow = document.createElement("div");
  titleRow.className = "title-row";
  const heading = document.createElement("h2");
  const copyButton = document.createElement("button");
  const brandName = document.createElement("div");
  heading.textContent = title;
  copyButton.type = "button";
  copyButton.className = "copy-title";
  copyButton.textContent = "Copiar";
  copyButton.setAttribute("aria-label", `Copiar nome da experiência: ${title}`);
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(title);
      copyButton.textContent = "Copiado";
      copyButton.setAttribute("aria-label", `Nome copiado: ${title}`);
    } catch (error) {
      copyButton.textContent = "Falhou";
      copyButton.setAttribute("aria-label", `Não foi possível copiar o nome: ${title}`);
      console.error("Could not copy experience title.", error);
    }
    window.setTimeout(() => {
      copyButton.textContent = "Copiar";
      copyButton.setAttribute("aria-label", `Copiar nome da experiência: ${title}`);
    }, 1600);
  });
  brandName.className = "brand";
  brandName.textContent = brand;
  titleRow.append(heading, copyButton);
  titleBlock.append(titleRow, brandName);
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
  historyTitle.textContent = history.trim() ? `O que já teve de brinde em ativações de ${brand}?` : "Histórico de brindes";
  historyText.textContent = history || "Não há histórico de brindes confirmado para esta ficha.";
  historyBlock.append(historyTitle, historyText);
  const sourceLine = document.createElement("p");
  sourceLine.className = "sources";
  sourceLine.append(document.createTextNode("Fontes: "));
  sourceIds.forEach((sourceId, index) => {
    const [label, url] = sources[sourceId];
    if (index) sourceLine.append(document.createTextNode(" · "));
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = label;
      sourceLine.append(link);
    } else {
      sourceLine.append(document.createTextNode(label));
    }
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
