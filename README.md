# SentinelaSul

> **Soberania orbital e proteção civil contra detritos espaciais para o Hemisfério Sul.**

Plataforma open-source de monitoramento de detritos espaciais com camada de alerta civil para Defesa Civil municipal brasileira. Projeto desenvolvido para a **Global Solution 2026 — FIAP**, no eixo *Indústria Espacial & Engenharia de Software*.

## 🛰️ Sobre o projeto

Existem mais de 30 mil objetos de detritos espaciais rastreados em órbita baixa, viajando a 28.000 km/h. Reentradas atmosféricas descontroladas — como as do foguete chinês CZ-5B em 2020, 2021 e 2022 — já caíram próximas a áreas habitadas. O Brasil e o Sul Global dependem hoje de plataformas estrangeiras (Space-Track, LeoLabs) que são pagas, em inglês e centralizadas.

O **SentinelaSul** propõe uma solução end-to-end em três camadas:

1. **Plataforma Web** (este repositório) — visualização, conscientização e API
2. **Motor Computacional em Python** — propagação orbital e geração de alertas
3. **Rede de Estações Arduino** — endpoints físicos em centros de Defesa Civil municipal

## 🌐 Disciplinas

Este repositório atende às disciplinas:

- **Front-End Design** — Landing page completa (HTML + CSS)
- **Web Development** — Funcionalidades interativas em JavaScript puro

## 🛠️ Stack

- HTML5 semântico
- CSS3 (Flexbox, Grid, variáveis customizadas, reset CSS)
- JavaScript puro (sem frameworks)
- Google Fonts: Anton, DM Sans, JetBrains Mono

## 📁 Estrutura

```
sentinelasul/
├── index.html              # Página principal
├── css/
│   └── styles.css          # Estilos completos (com 3 temas)
├── js/
│   └── main.js             # Slideshow, quiz, validação, troca de tema
├── images/
│   ├── slide-1.jpg         # Detritos em órbita
│   ├── slide-2.jpg         # Reentrada de detrito
│   └── slide-3.jpg         # Estação Arduino de alerta
├── integrantes.txt         # (Front-End Design)
├── equipe.txt              # (Web Development)
├── link_github.txt
└── README.md
```

## ✨ Funcionalidades

### Front-End Design
- Menu de navegação com 6 seções
- 6 seções obrigatórias: Problema, Tecnologia, Objetivos, Público-alvo, Benefícios, Aplicação no dia a dia
- Rodapé padronizado com integrantes
- Variáveis CSS, reset CSS, Flexbox
- Google Fonts (Anton, DM Sans, JetBrains Mono)
- Imagens com atributo `alt` descritivo
- Layout responsivo
- Hovers e microinterações

### Web Development
- Slideshow com 3 imagens (autoplay + controles manuais + teclado)
- Formulário com validação (nome, e-mail, perfil)
- Quiz dinâmico com 10 perguntas e resultado pontuado
- 3 temas visuais alternáveis (Telemetria / Reentrada / Aurora)
- Scroll spy no menu de navegação
- Smooth scroll com offset para header sticky
- Menu mobile responsivo
- Persistência de tema via localStorage

## 🧑‍🚀 Equipe

| Nome | RM | Turma |
|---|---|---|
| Marcelo Antônio Scoleso Júnior | 571626 | 1ESPG |
| João Paulo Francisco de Oliveira | 571306 | 1ESPG |
| Gabriel Souza Alexandre Silva | 572607 | 1ESPG |

## 📜 Licença

Projeto acadêmico — FIAP 2026.
