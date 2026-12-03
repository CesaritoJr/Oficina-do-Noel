# 🎄 Oficina do Noel - 24 Personagens e Itens (Estilo 3D Brilhante)

Projeto completo em **HTML5, CSS3 e JavaScript puro (Vanilla JS)** pronto para abrir no **VS Code**.

## ✨ Novidades desta atualização
- **24 Personagens e Itens Natalinos (`anime-characters.js`):** Ilustrações redesenhadas com gradiente 3D brilhante, reflexos de luz e sombreamento suave no estilo das prateleiras de referência:
  1. Papai Noel
  2. Rena Rudolph
  3. Boneco de Neve
  4. Biscoito Gingerbread
  5. Presente Dourado
  6. Sinos Natalinos
  7. Bengala Doce
  8. Árvore de Natal
  9. Pinguim Fofinho
  10. Urso Polar
  11. Mamãe Noel
  12. Duende do Noel
  13. Meia de Natal
  14. Guirlanda Festiva
  15. Bola Vermelha
  16. Bola Celeste
  17. Estrela da Guia
  18. Quebra-Nozes
  19. Anjinha Natalina
  20. Gatinho de Noel
  21. Trenó Mágico
  22. Vela Aromática
  23. Cupcake Natalino
  24. Cristal de Neve
- **Capacidade máxima jogável na grade 6×12 (72 espaços):** Como cada trio precisa de 3 peças iguais para ser formado e a grade tem 72 espaços, o limite jogável com espaços livres para troca chega a **23 trios (69 peças)** e até **23 tipos diferentes na mesma fase** (sorteados entre os 24 personagens disponíveis).

- **Combinação Horizontal e Vertical:** Agora você pode completar trios alinhando 3 personagens iguais na horizontal (prateleira) ou na vertical (3 linhas seguidas na mesma coluna da grade 6×12).

- **Música Natalina de Fundo (`music.js`):** Sintetizador de melodia natalina em loop (*Jingle Bells* com timbre suave de caixinha de música) via Web Audio API, sem depender de arquivos de áudio externos, com botão de ligar/desligar no topo da estante e efeito de sino ao completar trios.

- **Movimentação Apenas para Espaços Vazios:** Corrigido para impedir troca ou sobreposição em espaços já ocupados; personagens só podem ser movidos/arrastados para espaços vazios.

- **Explosão Estilo Candy Crush (> 3 Juntos) com Pontos em Dobro (2X):** Quando mais de 3 personagens iguais ficam juntos na combinação, dispara onda de choque, partículas coloridas, tremor leve na estante, selo flutuante `2X` e multiplica os pontos por **2**.

- **Reposição Automática Após Explosão:** Quando uma explosão deixa algum personagem com 1 ou 2 unidades no tabuleiro, o jogo faz surgir automaticamente a quantidade mínima necessária (1 ou 2) nos espaços vazios para completar o trio e evitar travamento da fase.
