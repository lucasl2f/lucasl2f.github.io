---
title: "Projeto de loja de mel"
description: "Um app dedicado à venda de mel caseiro."
imageAlt: "Pote de vidro espalhando mel por todo o chão."
---

## Criando do zero um app de loja de mel

Ultimamente tenho construído um pequeno projeto de loja de mel chamado Mel Vô Luis, e ele tem sido um daqueles projetos gostosos em que o escopo é simples, mas cada melhoria faz diferença. Desde o começo, o objetivo não era criar um marketplace enorme nem uma plataforma genérica de e-commerce. Era criar uma experiência de compra leve, pensada primeiro para o celular, para um produto real e com um fluxo de administração simples por trás.

O que tornou esse projeto interessante para mim é que ele é muito prático. Não é um app de demonstração feito só para testar um framework. É um fluxo de pedidos de verdade: clientes navegam pelos produtos, adicionam ao carrinho, preenchem os dados de entrega e enviam o pedido. Do outro lado, há um painel administrativo em que os pedidos podem ser acompanhados e atualizados.

<div>
<img loading="lazy" decoding="async" width="400" src="/images/blog/melvoluis_client_1.webp" alt="Vitrine da Mel Vô Luis listando potes de mel com seus tamanhos e preços" />
<br />
</div>

### Por que criei
Minha família tem um pequeno negócio de mel, em que tudo é caseiro. Sem catálogo, sem coleta de dados, sem registro do produto mais vendido. Minha inspiração foi criar este web app para ser a porta de entrada de novos clientes e uma ferramenta a mais para os antigos.

Eu queria que o MVP fosse o menor possível. Sem contas de usuário, sem checkout complicado e sem etapas desnecessárias. O cliente deve conseguir abrir o app, escolher o mel que quer, informar nome e endereço e concluir o pedido rapidamente. Essa simplicidade moldou quase todas as decisões técnicas e de produto.

Isso também significou resistir à tentação de complicar demais. Em vez de perseguir uma arquitetura “perfeita” desde o primeiro dia, me concentrei em fazer um fluxo completo funcionar de ponta a ponta: escolha de produtos, carrinho, envio do pedido, persistência no banco de dados e uma tela básica de administração. Depois que esse ciclo funcionou, ficou muito mais fácil melhorar a interface e a estrutura interna aos poucos.

<div>
<img loading="lazy" decoding="async" width="400" src="/images/blog/melvoluis_client_2.webp" alt="Página de produto de um pote de mel de 1 kg, com opções de tipo de mel e um botão de adicionar ao carrinho" />
<br />
</div>

### Stack e estrutura
O projeto fica em um monorepo e é dividido em aplicações separadas para o cliente, o painel administrativo e a API do backend. Essa separação ajudou a manter as responsabilidades claras e, ao mesmo tempo, facilitou evoluir tudo em conjunto.

No frontend, usei React com TypeScript e uma abordagem de interface mobile-first. O app do cliente é focado em um fluxo de compra limpo, enquanto o painel administrativo gira em torno da visibilidade dos pedidos e da gestão básica. No backend, os pedidos são armazenados em PostgreSQL, com a API cuidando da criação, da listagem e da atualização de status.

Para o deploy, os frontends são publicados na Vercel, que acabou sendo uma boa escolha para o projeto. O backend rodava originalmente em um Raspberry Pi e, mais tarde, migrei para uma API hospedada na Vercel para evitar os atritos de navegador e de rede que surgiam ao expor um serviço local publicamente.

<div>
<img loading="lazy" decoding="async" src="/images/blog/melvoluis_admin_1.webp" alt="Painel administrativo mostrando um pedido pendente com itens, total e ações de entrega" />
<p align="center">Painel administrativo</p>
<br />
</div>

<div>
<img loading="lazy" decoding="async" src="/images/blog/melvoluis_telegram_1.webp" alt="Mensagem no Telegram avisando de um novo pedido, com cliente, endereço, itens e total" />
<p align="center">Mensagem no Telegram</p>
<br />
</div>

### Decisões de arquitetura
A arquitetura é propositalmente simples. O cliente conversa com a API para criar pedidos. O painel consome a mesma API para listá-los e atualizá-los. Quando um novo pedido é criado, o backend salva os dados e pode disparar uma notificação no Telegram, para que eu saiba na hora que chegou uma nova compra.

Esse fluxo pode parecer pequeno, mas cobre as necessidades centrais de uma operação de comércio real: entrada de dados do cliente, persistência, visibilidade operacional e notificação. Nesta fase do projeto, isso tem sido muito mais valioso do que adicionar recursos que impressionam, mas não resolvem um problema de verdade.

Outra lição importante dessa construção foi sobre infraestrutura. Alguns dos primeiros experimentos de deploy funcionavam tecnicamente, mas criavam atrito na prática, especialmente quando um frontend público precisava se comunicar com um backend exposto a partir de um ambiente mais privado. Migrar para uma API hospedada, mais organizada, deixou o sistema inteiro mais confiável e mais fácil de entender.

### Evoluindo a experiência de uso
Com o fluxo de pedidos funcionando por completo, comecei a polir o app do cliente. Essa tem sido uma das partes mais divertidas do projeto. Refinei o cabeçalho da tela inicial, adicionei um retorno visual mais claro quando produtos vão para o carrinho, incluí um estado de carregamento durante o envio do pedido e melhorei a lista de produtos para que se veja de imediato quantas unidades de um produto já estão no carrinho.

Essas mudanças podem parecer pequenas, mas fazem uma grande diferença na sensação de uso do app. Um simples toast, um indicador mais claro ou um retorno melhor durante uma requisição lenta podem ser a diferença entre uma interface que parece frágil e uma que passa confiança. Em um app de compras, essa confiança pesa muito.

E, já que estamos na era da IA, usei o Claude para me ajudar a programar, o Nano Banana para manipulação de imagens e o Google Stitch para prototipagem.
