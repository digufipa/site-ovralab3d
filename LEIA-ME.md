# Site Ovralab3D — proposta de demonstração

Site de uma página (HTML, CSS e JavaScript puros, sem dependências) para a Ovralab3D,
feito como **proposta comercial**. Não foi publicado.

## Como abrir

Abra `index.html` no navegador, ou sirva a pasta com qualquer servidor estático.

## Estrutura

```
ovralab3d/
  index.html          página completa (Início, Sobre, Serviços, Projetos, Como funciona, Orçamento, Contato)
  css/style.css       estilos (paleta derivada do logo: laranja #F9604A + branco + grafite)
  js/main.js          menu, galeria com filtros e ampliação, cores, formulário -> WhatsApp
  js/cores.js         lista de cores de filamento (editada pelo painel)
  painel-cores.html   painel da equipe para atualizar as cores (não aparece no site)
  privacidade.html    política de privacidade (linkada no rodapé e no formulário)
  assets/favicon.svg  ícone (marca recriada em vetor a partir do logo enviado)
  assets/img/         fotos otimizadas em WebP (2 tamanhos cada), imagem de compartilhamento e ícone
  robots.txt
```

## WhatsApp

Todos os botões apontam para `https://wa.me/5519971245393`, com mensagens diferentes:
início, cada serviço, cada projeto da galeria, contato, botão flutuante e o formulário
(que monta a mensagem com nome, WhatsApp, descrição e informações adicionais).

## Cores de filamento disponíveis (a equipe atualiza sozinha)

O site mostra as cores de filamento disponíveis na seção Serviços. Ao tocar numa cor, ela já
fica marcada no formulário de orçamento, e a cor escolhida entra na mensagem do WhatsApp.

As cores ficam no arquivo `js/cores.js`. Para mudar sem mexer em código:

1. Abra `painel-cores.html` no navegador (no computador ou no celular).
2. Marque ou desmarque "Disponível", troque nomes e tons, adicione ou remova cores e mude a ordem.
3. Clique em **Baixar arquivo**. Vai baixar um `cores.js` novo.
4. Na hospedagem (ex.: Gerenciador de Arquivos da Hostinger), substitua `js/cores.js` pelo arquivo baixado.

- Cores desmarcadas ficam escondidas no site.
- Se nenhuma cor estiver disponível, a seção e o campo de cor somem sozinhos, sem quebrar nada.
- O painel não é linkado no site e está bloqueado para o Google (`robots.txt` e `noindex`).
  Ele não tem senha, mas também não altera nada sozinho: só gera o arquivo para a equipe enviar.
- A lista inicial (preto, branco, dourado, rosa, amarelo e cinza) veio das legendas e fotos do Instagram.
  **A equipe precisa confirmar quais cores tem hoje.**

## De onde veio cada informação

Tudo foi tirado do Instagram público @ovralab3d (27 posts e o destaque "Quem somos nós"):

- Bio: "Transformamos ideias em peças reais. Impressão 3D personalizada para o que você imaginar."
- Destaque "Quem somos nós": três sócios, uma Bambu Lab A1 mini, "nada sai de prateleira",
  "o detalhe é o trabalho", "horas na máquina", acabamento à mão.
- Legendas dos posts: tipos de peça, cores citadas (preto, branco, dourado, rosa),
  personalização com nome, produção sob encomenda.

O site **não** inventa preços, endereço, tempo de mercado, avaliações ou depoimentos.

## Fotos usadas (todas da Ovralab3D)

| Arquivo | Post de origem |
|---|---|
| porta-pinceis-hero, porta-pinceis | instagram.com/p/DcY6lD5EX0a |
| porta-medalhas | instagram.com/p/Db6pQr4xvxm |
| estatueta-obaluae | instagram.com/p/Db6itpCGC-G |
| marcador-biblia | instagram.com/p/Db6ndIEmNYk |
| organizador-joias | instagram.com/reel/Dc_g4eOR9oU (capa) |
| porta-relogio | instagram.com/reel/DcHreaZRYaB (capa) |
| porta-batom | instagram.com/reel/Dcgd4V6xuBQ (capa, recortada) |
| caixa-medicamentos | instagram.com/reel/DcXQrH6NsPv (capa, recortada) |
| porta-aneis | instagram.com/reel/DcU3KBytTMB (capa, recortada) |
| acessorio-pet | instagram.com/reel/Dek7EZPN9UX (capa) |
| marcadores-pagina | instagram.com/reel/Db_3BDoRnj7 (capa) |
| dinossauro | instagram.com/reel/DcHVKF8R405 (capa) |
| ovelha-trico | instagram.com/reel/DeadwmYxNhu (capa, recortada) |
| rena-trico | instagram.com/reel/DfxI-stRMgu (capa) |
| estatueta-exu | instagram.com/reel/DcGx8MlRDSi (capa) |

As capas de reels têm resolução máxima de 640 px. Os textos sobrepostos dos vídeos foram recortados.

## Pendências para confirmar com o cliente antes de publicar

1. **Autorização das fotos**: as imagens são do Instagram da empresa e só devem ir ao ar com autorização.
   Se o cliente enviar os arquivos originais, a qualidade melhora (principalmente as capas de reels).
2. **Peças de personagens licenciados ficaram de fora** (Gandalf, Batman, Snoopy, Baki, logo Monster, Darth Vader),
   por risco de direitos autorais num site comercial.
3. **Outro número de WhatsApp**: um post (Db6jtEYxHsP) cita (19) 98256-1326. O site usa só o (19) 97124-5393.
4. **Cidade**: um post está marcado em Campinas, mas o site não cita localização. Confirmar se o cliente quer incluir.
5. **Domínio**: ao publicar, trocar `og:image` por um endereço completo (ex.: `https://dominio.com.br/assets/img/og-ovralab3d.jpg`)
   e adicionar `<link rel="canonical">` e um `sitemap.xml`.
6. **Logo**: o logo foi recriado em vetor a partir da imagem enviada (150 px). Se existir o arquivo original (SVG/AI/PNG grande), substituir.
