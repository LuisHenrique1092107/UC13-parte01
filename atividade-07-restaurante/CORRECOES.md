1. O link #Cardapio não correspondia ao id cardapio; agora href e id usam cardapio.
2. Havia dois h1; Cardápio do dia passou a h2.
3. b indicava apenas aparência; foi substituído por strong para marcar a importância do prato.
4. A imagem não tinha texto alternativo; agora descreve o prato em alt.
5. O link com target="_blank" não tinha proteção; foi acrescentado rel="noopener noreferrer".
6. Clique aqui não explicava o destino; o texto agora identifica o Instagram do restaurante.

# Erros encontrados aula 06

Erros encontrados no CSS do restaurante:

1. A propriedade `colour` não existe em CSS. O correto é `color`.
2. Faltava um ponto e vírgula depois de `font-family`. Sem ele, a regra seguinte pode não funcionar.
3. O seletor `.header` procura uma classe que não existe no HTML. Como a página usa a tag `<header>`, o seletor correto é `header`.
4. A seção do cardápio tem `id="cardapio"`, então o seletor começa com `#cardapio`, e não `.cardapio`. Para destacar o prato do dia, o seletor precisa ser mais específico: `#cardapio .prato-do-dia`.
5. A variável `--cor-destaque` era usada sem ter sido criada. Ela precisa ser definida dentro de `:root`.