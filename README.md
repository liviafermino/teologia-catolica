# Teologia Católica — Conhecer, Amar e Viver

Site educacional interativo baseado no documento "Deus, a criação, o pecado e a salvação".

## Tecnologias
React 18, TypeScript, Vite, Framer Motion, CSS3.

## Executar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção
```

## Estrutura
- `src/data/concepts.ts` — TODO o conteúdo teológico (conceitos, sacramentos, pensadores).
- `src/components/ConceptCard.tsx` — cartão do diagrama.
- `src/components/DetailPanel.tsx` — painel lateral de aprofundamento.
- `src/App.tsx` — páginas/seções. `src/styles.css` — visual.

## Como adicionar um conceito
Acrescente um objeto à lista `concepts` em `src/data/concepts.ts`, com `related` apontando para ids existentes. O cartão e o painel aparecem automaticamente.

## Imagens
Coloque arquivos em `public/images/` (arte de domínio público) e referencie-os nos cartões.

## Diagrama
A ordem dos cartões segue a ordem do array `concepts`.

## Páginas e navegação
- **Menu superior** (`pageLinks` em `src/App.tsx`): leva só a outras páginas (Início, Dons, Pecado, Cristologia, Mariologia, Angelologia e Demonologia, Escatologia).
- **Barra "Nesta página"** (`src/components/SubNav.tsx`): tópicos da página atual; destaca o tópico visível ao rolar.
- **Tratados** (`src/pages/TreatisePages.tsx`): o texto vem de `src/data/treatises/*.json` (capítulos → seções → parágrafos), extraído dos PDFs. Para corrigir um texto, edite o JSON. Para nova página de tratado, crie um JSON no mesmo formato e uma linha em `TreatisePages.tsx` e em `ROUTES`.

## Teste dos Santos (`#/teste`)
Arquitetura separada em dados, motor e interface (Especificação Técnica v1.0):
- `src/data/test/dimensions.ts`: 8 eixos bipolares, 9 dimensões independentes e 8 indicadores de "pontos de atenção" (universais, definidos independentemente dos santos).
- `src/data/test/questions.ts`: banco de 67 perguntas (42 do núcleo comum + 25 de reserva adaptativa) com pesos explícitos; itens invertidos têm peso negativo.
- `src/data/test/saints.ts`: perfis dos santos (evidências, estimativas por dimensão com confiança, limites e pergunta de reflexão). Dimensão ausente = não avaliada (nunca zero).
- `src/utils/affinity.ts`: motor determinístico (pontuação, cobertura, seleção adaptativa, correspondência e papéis principal/complementar/crescimento). Sem IA e sem aleatoriedade nos números.
- `src/pages/SaintTestPage.tsx` e `src/components/test/SaintResult.tsx`: interface.

**Adicionar um santo:** copie um objeto em `SAINTS`, preencha apenas o que as fontes sustentam em `est` (valores de -1 a +1 e confiança h/m/l) e coloque a imagem em `public/images/santos/<id>.jpg`. Nenhuma pergunta precisa mudar.
**Auditoria:** a distribuição dos resultados deve ser reavaliada a cada novo santo (a base atual de 10 tem viés para religiosos e escritores).

## Chatbot (caixa de conversa)
`src/components/ChatWidget/ChatWidget.tsx` é a interface (canto inferior direito). A integração fica toda em `src/services/chatService.ts` (função `askCatholicBot`), hoje com resposta provisória. O rascunho do prompt de sistema está em `src/data/chatbot.ts`. Ao conectar o Gemini, use um endpoint próprio (função serverless) para guardar a chave: nunca a coloque no código do navegador.
