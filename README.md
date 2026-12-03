# Guia de Ativações da CCXP26

Guia de bolso para consultar as ativações da CCXP26, comparar atividades e encontrar rapidamente como participar, quais recompensas foram indicadas e o que marcas ofereceram em edições anteriores.

## Publicar no GitHub Pages

O site é estático e não precisa de dependências. Para publicar:

1. Em **Settings → Pages**, selecione **GitHub Actions** como origem de publicação.
2. Envie as alterações para a branch `main`; o workflow `.github/workflows/pages.yml` publica o site estático e os arquivos do mapa automaticamente.
3. Consulte o endereço publicado em **Settings → Pages**.

O Pages precisa estar disponível e habilitado para o repositório. Este repositório está privado; a publicação de páginas de repositórios privados depende do plano e das configurações da conta. Não altere a visibilidade sem decidir explicitamente tornar o código público.

## Atualização do guia

As ativações e o histórico são mantidos em `experiencias.js`. Confira a [página oficial da CCXP](https://ccxp.com.br/experiencias/) antes do evento: ela pode ser atualizada, e horários, estoques, filas e regras podem mudar. Os relatos de brindes antigos são apenas referência e não garantem distribuição na CCXP26. Os itens atribuídos ao [Caçadores de Brindes](https://cacadoresdebrindes.marcosjunior.dev/) são relatos comunitários, não confirmação oficial; confirme disponibilidade e condições no estande.

Relatos de visitantes sobre a CCXP26 são identificados como tal. Links de cadastro enviados por visitantes não são considerados oficiais sem confirmação independente; mantenha o aviso correspondente no site e recomende validar o domínio nos canais da marca antes de inserir dados pessoais.

## Mapa interativo

O mapa usa `assets/mapa-ccxp26.png` como imagem de fundo e mantém o PDF para download em `assets/mapa-ccxp26.pdf`. Os estandes e coordenadas aproximadas estão em `mapa-dados.js`; os botões “Ver no mapa” aparecem apenas em ativações cuja marca tenha uma localização identificada nesse arquivo. Atualize as coordenadas com base na planta quando houver mudanças.
