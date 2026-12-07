1. O link #Cardapio não correspondia ao id cardapio; agora href e id usam cardapio.
2. Havia dois h1; Cardápio do dia passou a h2.
3. b indicava apenas aparência; foi substituído por strong para marcar a importância do prato.
4. A imagem não tinha texto alternativo; agora descreve o prato em alt.
5. O link com target="_blank" não tinha proteção; foi acrescentado rel="noopener noreferrer".
6. Clique aqui não explicava o destino; o texto agora identifica o Instagram do restaurante.

# Correcoes do exercicio de CSS

1. **Ponto e virgula ausente:** sem o ; depois de `font-family`, a declaracao seguinte fica incorporada ao valor e e invalidada. Corrigido com o terminador.
2. **Propriedade inexistente:** `colour` nao e uma propriedade CSS; o nome correto e `color`.
3. **Seletor errado para o cabecalho:** `.header` procura uma classe. O HTML usa a tag `<header>`, entao o seletor correto e `header`.
4. **Conflito de especificidade:** `#cardapio p` (ID + elemento) vence `.prato-do-dia` (classe). O CSS corrigido usa `#cardapio .prato-do-dia` para aplicar o destaque ao prato sem `!important`.
5. **Variavel nao declarada:** `--cor-destaque` era usada em `var()`, mas nao existia em `:root`. Ela foi definida em `style.css`.

O paragrafo do prato no HTML recebeu a classe `prato-do-dia`, para que a regra corrigida alcance o elemento certo.

# Aula 07 — Box Model e Flexbox: correções do exercício

1. **Container com largura fixa:** width de 1200px mantém a caixa larga em telas estreitas. A solução é width de 100% com max-width de 1200px, centralização e espaço lateral.
2. **Itens sem quebra de linha:** .pratos tinha display:flex, mas não flex-wrap:wrap; os cartões ficavam comprimidos no celular. A solução é permitir a quebra.
3. **Cartão maior que a coluna:** com width de 33%, padding e borda eram somados à largura no Box Model padrão. box-sizing:border-box torna essa conta previsível; no layout corrigido, flex:1 1 260px substitui a largura percentual e min-width:0 permite encolher.
4. **Imagem com largura fixa:** width de 500px podia ultrapassar o cartão. A imagem agora usa width:100%, max-width:100% e height:auto.

O seletor universal já usa box-sizing:border-box no início de style.css. O HTML usa .container no cabeçalho, nas seções e no rodapé, e .pratos envolve o cartão .prato.

# Aula 08 — correções Bootstrap no Restaurante

1. A folha local vem depois do CSS Bootstrap.
2. O menu usa `data-bs-target="#menu-restaurante"`, igual ao `id` do menu.
3. O bundle Bootstrap está no fim do `body` para o botão funcionar.
4. Os cartões estão dentro de uma linha `row`.
5. Quatro pratos usam `col-12 col-md-6 col-lg-3`, para ocupar 12 colunas no desktop.

# Aula 09 — erros de JavaScript do Restaurante

O `script.js` contém a versão corrigida. Para completar a prática, execute os exemplos incorretos fornecidos no ebook, um por vez no Console, e anote a mensagem exata do seu navegador.

1. String sem aspas de fechamento: corrija as aspas de `pratoDoDia`.
2. `const` sem valor inicial: atribua o valor ao declarar a constante.
3. Declarar `let clientesHoje` duas vezes: declare uma vez e depois faça atribuição.
4. Reatribuir uma constante: use `let` para o preço que muda.
5. Usar `pratodoDia` em vez de `pratoDoDia`: JavaScript diferencia maiúsculas e minúsculas.
