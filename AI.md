# Uso de Inteligência Artificial — SentinelaSul

Este documento registra os pontos em que a equipe utilizou apoio de Inteligência
Artificial durante o desenvolvimento do projeto, conforme exigido pela disciplina
de Web Development.

A concepção da solução, a arquitetura do projeto, a identidade visual, a estrutura
de pastas, o sistema de temas e a maior parte do código foram desenvolvidos pela
própria equipe. A IA foi usada como ferramenta de apoio pontual nos casos descritos
abaixo.

---

## Interação 1 — Formatação e clareza dos textos

**O que foi solicitado à IA:**
Pedimos que revisasse e formatasse os textos das seções da landing page para deixá-los
mais curtos, objetivos e adequados à leitura do usuário, respeitando o limite de
poucas palavras por parágrafo.

**O que a IA retornou:**
Sugestões de reescrita das chamadas (títulos, subtítulos e parágrafos), com frases
mais diretas e linguagem mais acessível ao público geral.

**O que foi alterado ou rejeitado e o motivo:**
Aproveitamos parte das sugestões, mas reescrevemos vários trechos manualmente para
manter o tom do projeto e a precisão técnica sobre detritos espaciais. Termos que a
IA havia generalizado demais foram ajustados pela equipe para não perder a exatidão
das informações.

---

## Interação 2 — Formulação de perguntas do quiz

**O que foi solicitado à IA:**
Pedimos ajuda para formular algumas perguntas do quiz sobre o tema (detritos espaciais
e sustentabilidade orbital), com alternativas e a resposta correta.

**O que a IA retornou:**
Um conjunto de perguntas com quatro alternativas cada e uma breve explicação da
resposta correta.

**O que foi alterado ou rejeitado e o motivo:**
Revisamos todas as perguntas para conferir a veracidade dos dados (datas, números e
eventos reais, como os casos do foguete CZ-5B e a Síndrome de Kessler). Algumas
perguntas foram corrigidas ou descartadas por imprecisão, e outras foram criadas pela
própria equipe para refletir o conteúdo específico do projeto SentinelaSul.

---

## Interação 3 — Validação do formulário

**O que foi solicitado à IA:**
Pedimos apoio para implementar a validação do formulário de contato em JavaScript puro,
impedindo o envio de campos vazios e validando o formato de e-mail.

**O que a IA retornou:**
Uma estrutura de validação com verificação de campos obrigatórios, expressão regular
para e-mail e exibição de mensagens de erro por campo.

**O que foi alterado ou rejeitado e o motivo:**
Adaptamos a lógica ao nosso HTML e ao nosso padrão visual, ajustando as mensagens de
erro para português e integrando o feedback aos estilos já existentes. Mantivemos o
comportamento de validação apenas após a primeira interação do usuário, decisão de UX
tomada pela equipe.

---

## Interação 4 — Ajustes de acessibilidade e UX

**O que foi solicitado à IA:**
Pedimos sugestões de pequenos refinamentos de acessibilidade e usabilidade, como um
contador de caracteres para o campo de mensagem e a indicação correta da opção
selecionada no quiz para leitores de tela.

**O que a IA retornou:**
Sugestão de um contador "x / 500" atualizado a cada digitação e a atualização do
atributo `aria-checked` nas alternativas do quiz ao responder.

**O que foi alterado ou rejeitado e o motivo:**
Implementamos os ajustes seguindo o padrão do nosso código (o contador lê o limite do
próprio atributo `maxlength`, sem número fixo duplicado). Outras sugestões consideradas
opcionais foram avaliadas e mantidas apenas quando agregavam valor real à experiência.
