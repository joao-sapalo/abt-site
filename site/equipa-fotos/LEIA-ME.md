# Fotografias da equipa

Esta pasta recebe os **originais** das fotografias da equipa. Os originais
não vão para o Git, porque podem conter a localização GPS e os dados da
câmara. Só as versões otimizadas, sem metadados, são publicadas.

## Como acrescentar uma pessoa

1. **Acordo escrito primeiro** (Lei n.º 22/11): nome, função, texto e
   fotografia. Sem acordo, a pessoa não aparece no site.
2. Acrescente a pessoa em `src/data/team.js`, com um `id` em minúsculas e
   hífenes (por exemplo `maria-joao-santos`) e `consent: true`.
3. Coloque a fotografia aqui com o mesmo nome: `maria-joao-santos.jpg`.
4. Corra `npm run team`. O script corta a fotografia em retrato 4:5,
   centrado no rosto, e cria `public/equipa/maria-joao-santos.webp`.
5. Faça commit de `src/data/team.js`, `src/data/teamPhotos.json` e
   `public/equipa/`.

Sem fotografia, o cartão mostra as iniciais da pessoa.

## Direção de fotografia

Pessoas **a trabalhar**, não a posar (`marca/direcao-foto-FR.md`): luz
natural e quente, enquadramento próximo, o mesmo tratamento para todos.
Prefira fotografias verticais, com o rosto no terço superior.
