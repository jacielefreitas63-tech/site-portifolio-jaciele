# Site Portfólio — Jacyelle

Site portfólio próprio da Jacyelle, desenvolvedora web freelancer, com foco em sites, landing pages e sistemas que transformam visitantes em clientes.

## Demonstração ao vivo

> O site ainda não foi publicado. Para publicar, crie um repositório vazio no GitHub (por exemplo, `site-portfolio-jacyelle`) e suba estes arquivos; depois ative o GitHub Pages (Settings → Pages → branch `main`, pasta `/`). A demo ficará em `https://jacielefreitas63-tech.github.io/site-portfolio-jacyelle/`.

## O que o site tem

- **Hero:** nome, título "Desenvolvedora web freelancer", botões para ver projetos, chamar no WhatsApp e pedir orçamento
- **Sobre:** foco em desenvolvimento web, com Ciência de Dados como formação complementar (sem menção a júnior)
- **Serviços:** landing pages, sites institucionais, lojas online e sistemas de agendamento
- **Projetos (13):** MediRoom (controle de equipamentos hospitalares, projeto em equipe do SoulCode 1000DEVs), Studio Bella (gestão para salão de beleza com painel de dados), AURORA (estúdio criativo fictício em React), ValidadeZero (anti-desperdício para mercadinhos), BanhoMarcado (agendamento de banho e tosa), MesaLivre (reservas para restaurante), Site Completo para Clínica, Loja Online Doce Viagem, Sistema de Agendamento Agenda Fácil, Landing Page para Advogado, Landing Page para Clínica Médica, Simulador Kora Sistemas e Calculadora de Precificação — cada um com capa, descrição e link para a demo ao vivo
- **Como funciona:** 4 passos, da conversa inicial à entrega
- **Contato:** WhatsApp, e-mail, GitHub e LinkedIn, mais formulário que abre o aplicativo de e-mail do visitante com a mensagem pronta

## Contato (já configurado)

- **WhatsApp:** (11) 93214-7867 — botão "Chamar no WhatsApp" no hero e link na seção de contato (`https://wa.me/5511932147867`)
- **E-mail:** jacielefreitas63@gmail.com — link `mailto:` na seção de contato e destino do formulário (constante `CONTACT_EMAIL` em `script.js`)
- **GitHub:** https://github.com/jacielefreitas63-tech
- **LinkedIn:** https://www.linkedin.com/in/jaciele-guillen

Para trocar o e-mail ou o número de WhatsApp, edite as constantes `CONTACT_EMAIL` e `WHATSAPP_NUMBER` em `script.js` e os links em `index.html`. Nenhum outro contato foi inventado.

## Tecnologias

HTML5 semântico, CSS3 sem frameworks e JavaScript puro. Responsivo e mobile-first, com SEO básico (meta description e Open Graph), favicon e `theme-color`.

## Como rodar

Abra o arquivo `index.html` no navegador, ou rode na pasta do projeto:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Arquivos

- `index.html` — estrutura e conteúdo do site
- `style.css` — estilos (mobile-first)
- `script.js` — menu mobile, ano do rodapé e formulário de contato (mailto)
- `favicon.svg` — favicon com a letra "J"
- `images/` — capas dos 13 projetos do portfólio

## Observação

Os projetos apresentados são fictícios ou de demonstração, exceto quando indicado no repositório de cada um. Os prints em `images/` são capturas reais das demos publicadas no GitHub Pages.

Última atualização: dezembro de 2026.
