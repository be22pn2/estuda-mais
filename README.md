# Estuda+

Um site de estudos em página única, em português, com timer Pomodoro, flashcards com revisão espaçada, quizzes e resumos. Tudo fica salvo no próprio navegador — não precisa de conta, servidor nem internet (depois de aberto).

## Site online

**https://be22pn2.github.io/estuda-mais/**

O código está em https://github.com/be22pn2/estuda-mais e é publicado com GitHub Pages a partir da branch `main`.

## Como abrir localmente

Dê um duplo clique em `index.html`.

Se preferir usar um servidor local:

```powershell
# dentro da pasta do projeto
npx serve .
```

> Os dados ficam no `localStorage` do navegador e estão vinculados ao endereço usado. Abrir por `file://` e por `http://localhost` são "lugares" diferentes — escolha um e mantenha o mesmo. Para usar em dois aparelhos, configure tudo na área do professor(a) e leve um backup para a área do aluno(a).

> A senha da sua área não é criptografada nem serve como segurança de sistema: só evita que alguém clique por acidente nos controles de edição no mesmo navegador.

## O que tem

- **Início** — visão geral do dia: tempo de foco, sequência de dias, cartões revisados, quizzes feitos, meta diária com anel de progresso e gráfico dos últimos 7 dias.
- **Timer** — Pomodoro com foco, pausa curta e pausa longa. Conta o tempo focado por dia, registra ciclos concluídos, toca um aviso sonoro e mostra a contagem no título da aba.
- **Flashcards** — baralhos e cartões (frente/verso), sessão de estudo com virada do cartão e avaliação "Errei/Acertei". A revisão espaçada agenda cada cartão para o melhor momento (caixas de 0 a 6: hoje, amanhã, 3, 7, 14, 30 e 60 dias).
- **Quiz** — crie quizzes com 4 alternativas por pergunta, faça tentativas, veja o resultado com revisão das respostas e o melhor aproveitamento.
- **Resumos** — lista com busca, título, matéria e editor com salvamento automático e contador de palavras.
- **Duas áreas separadas** — na **área do professor(a)** você configura baralhos, quizzes, resumos, timer, meta e backup; na **área do aluno(a)** só aparece o que é para estudar (os botões de edição ficam escondidos e os resumos ficam em modo leitura). A troca fica no rodapé da barra lateral ou no selo do topo (no celular). Em **Início → Seus dados → Criar senha**, você protege a área do professor(a) com uma senha de 4 a 8 dígitos. A senha **só pode ser criada uma vez** e fica salva apenas neste navegador; depois de criada, o botão desaparece.
- **Extras** — tema claro/escuro, layout responsivo (barra inferior no celular), atalhos de teclado no estudo (`Espaço`, `←`, `→`), backup/restauração em JSON e opção de zerar tudo.

## Atalhos nos flashcards

| Tecla | Ação |
| --- | --- |
| `Espaço` | vira o cartão |
| `←` ou `1` | errei |
| `→` ou `2` | acertei |

## Backup

Na tela **Início → Seus dados**:

- **Backup** baixa um arquivo `.json` com tudo.
- **Restaurar** carrega um backup exportado daqui (substitui os dados atuais).
- **Zerar** apaga todos os dados deste navegador.

## Estrutura

```
index.html   estrutura e conteúdo das telas
styles.css   design system, temas e responsividade
app.js       estado, persistência e toda a lógica
```

Sem frameworks, sem etapa de build: é só abrir e estudar.
