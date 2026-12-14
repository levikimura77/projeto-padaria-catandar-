# Padaria Catandarã

Site institucional de uma padaria, confeitaria e mercado de bairro em Candeias, Jaboatão dos Guararapes, Pernambuco. A página apresenta o estabelecimento e ajuda o visitante a consultar os horários, conhecer os produtos, ver fotos e traçar uma rota.

**Padaria Catandarã** é o nome usado no site. A ficha consultada para os dados, as avaliações e as fotos aparece como **Padaria Catamarã** no Google Maps. A identidade usa vermelho como cor principal, fundos claros, tipografia editorial e uma capa ilustrativa de pão francês.

## Como abrir

**Direto no navegador.** Abra o arquivo [index.html](index.html). Mantenha o HTML, o CSS, o JavaScript e a pasta `assets/` na mesma estrutura.

**Com servidor local.** Com o Python 3 instalado, abra o terminal na pasta do projeto e execute o comando abaixo.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Abra [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Use **Ctrl+C** no terminal para encerrar o servidor.

O site usa HTML, CSS e JavaScript estáticos. As fotos, a fonte Manrope e as bibliotecas de animação já estão no projeto. Os links para o Google Maps e o Loja Local abrem os respectivos serviços, e os links de telefone acionam o aplicativo compatível do dispositivo.

## O que há na página

| Seção | Conteúdo |
| --- | --- |
| Abertura | Identidade da Catandarã, apresentação da padaria e atalho para planejar a visita. |
| A padaria | Introdução ao estabelecimento e sua localização em Candeias. |
| O que você encontra | Padaria, confeitaria e mercado, com fotos e descrições das categorias. |
| Da calçada pra dentro | Percurso da fachada ao interior com registros do estabelecimento. |
| Galeria | Dez fotos ampliáveis, com navegação por arraste, toque ou botões. |
| Avaliações | Nota registrada de 4,4 em 435 avaliações, distribuição por estrelas e acesso à fonte. |
| Dúvidas sobre a visita | Horários, acessibilidade, consulta de produtos por telefone e a diferença entre os nomes. |
| Visite a Catandarã | Endereço, horário, telefone, acessibilidade e rotas no Google Maps. |

## Como as interações funcionam

- **Abertura e rolagem.** O GSAP anima a entrada da capa e dos títulos. O ScrollTrigger aciona a revelação de textos, cartões e fotos conforme a página avança. Trechos destacados de alguns títulos aparecem letra por letra.
- **Da fachada ao interior.** Em telas a partir de 841 px e com animações habilitadas, a imagem permanece fixa dentro da seção enquanto o texto passa. A transição entre as fotos acompanha a rolagem nos dois sentidos. No celular e com movimento reduzido, as fotos ficam ao lado ou abaixo dos textos, conforme o espaço disponível.
- **Faixa deslizante.** Pode ser pausada pelo botão da própria faixa. O navegador também pausa a animação quando a faixa sai da área visível.
- **Reação ao ponteiro.** Botões, links, fotos e letras de títulos respondem quando o visitante passa o cursor. As ações podem ser usadas por teclado, com indicação visual de foco.
- **Galeria e ampliação.** Arraste com o mouse, deslize no celular ou use os botões para percorrer as fotos. Clique em uma imagem para abrir o visualizador. Use as setas do teclado para trocar de foto e **Esc** para fechar e voltar ao item selecionado.
- **Menu e perguntas frequentes.** O menu compacto fecha depois da navegação, com **Esc** ou ao clicar fora do cabeçalho. As perguntas usam o elemento HTML `<details>`, que pode ser aberto com o teclado.
- **Movimento reduzido.** O site respeita `prefers-reduced-motion`, apresenta o texto completo e mantém a navegação e os controles disponíveis.

## Estrutura dos arquivos

```text
.
├── index.html                    Estrutura, textos, links e dados de visita
├── styles.css                    Paleta, tipografia, layout e transições
├── app.js                        Menu, galeria, faixa e animações GSAP
├── README.md                     Documentação do projeto
└── assets/
    ├── capa.jpg                  Capa ilustrativa
    ├── photos/                   Dez imagens da ficha do Google Maps
    ├── manrope.woff2              Fonte Manrope
    ├── manrope-OFL.txt            Licença da fonte
    └── vendor/                   GSAP e ScrollTrigger 3.15.1
```

## Como manter o site

- **Textos e navegação.** Edite [index.html](index.html). Os links do menu usam os identificadores das seções, como `#produtos`, `#galeria` e `#visite`. Se mudar um identificador, atualize os links que apontam para ele. Nos títulos que usam `aria-label`, atualize também o texto lido por tecnologias assistivas.
- **Endereço, horários e telefone.** Atualize a seção `#visite` e confira as referências na abertura, na apresentação e nas perguntas frequentes. Se o telefone mudar, ajuste o número visível e todos os links `tel:`. Se o endereço mudar, atualize os dois links de rota e o destino no Google Maps.
- **Cores e layout.** As variáveis de identidade estão no bloco `:root` de [styles.css](styles.css). Os pontos de quebra para navegação móvel e transição das fotos usam o mesmo limite em CSS e JavaScript.
- **Fotos e capa.** Os arquivos ficam em [assets/photos/](assets/photos/). Na galeria, atualize o destino do link, a origem da imagem, o texto alternativo e o título do visualizador em `data-title`. Algumas fotos também aparecem na apresentação, nos cartões de produtos e no percurso da fachada ao interior. Ao substituir a capa, atualize as dimensões no HTML e a indicação de imagem ilustrativa, conforme necessário.
- **Avaliações.** Os valores ficam em `#avaliacoes`. Ao atualizar o retrato da ficha, confira a nota, o total, a contagem de cada faixa e as larguras das barras. Cada largura corresponde à contagem daquela faixa dividida pelo total, em porcentagem.
- **Animações.** Em [app.js](app.js), o atributo `data-reveal` marca entradas na rolagem, `data-react` habilita a reação das letras e `data-typewriter` ativa o efeito de digitação em trechos de título. As camadas `.story-layer` seguem a mesma ordem dos elementos `.story-chapter` no HTML.

## Publicação e conferência

Para publicar, envie `index.html`, `styles.css`, `app.js` e a pasta `assets/` a uma hospedagem de sites estáticos, preservando os caminhos relativos. O HTML já é o arquivo de entrada.

Depois de uma alteração, confira a página em uma tela larga e no celular. Teste o menu, as rotas de navegação interna, o visualizador da galeria com teclado, as perguntas frequentes e a preferência de movimento reduzido.

## Fontes e créditos

- Endereço, telefone, horários, acessibilidade, avaliações e fotos foram consultados na ficha em dezembro de 2026. A nota e a distribuição de estrelas são exibidas como valores registrados na consulta. [Ficha original da Padaria Catamarã no Google Maps](https://www.google.com/maps/place/Padaria+Catamar%C3%A3/@-8.2013837,-34.9267651,17z/data=!4m6!3m5!1s0x7aae11542fc5481:0x1e94ba8b0cd8d54b!8m2!3d-8.1995358!4d-34.9273964!16s%2Fg%2F11b6htsl0w?entry=ttu)
- O Google Maps anunciava 20 fotos, e dez estavam acessíveis na visualização consultada. A galeria reúne essas dez imagens. A capa de pão francês foi gerada para o site e é identificada como ilustrativa.
- A fonte Manrope é distribuída com a licença incluída no projeto. [Licença SIL Open Font License](assets/manrope-OFL.txt)
