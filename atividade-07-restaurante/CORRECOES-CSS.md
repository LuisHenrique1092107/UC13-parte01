# Correcoes do exercicio de CSS

1. **Ponto e virgula ausente:** sem o ; depois de `font-family`, a declaracao seguinte fica incorporada ao valor e e invalidada. Corrigido com o terminador.
2. **Propriedade inexistente:** `colour` nao e uma propriedade CSS; o nome correto e `color`.
3. **Seletor errado para o cabecalho:** `.header` procura uma classe. O HTML usa a tag `<header>`, entao o seletor correto e `header`.
4. **Conflito de especificidade:** `#cardapio p` (ID + elemento) vence `.prato-do-dia` (classe). O CSS corrigido usa `#cardapio .prato-do-dia` para aplicar o destaque ao prato sem `!important`.
5. **Variavel nao declarada:** `--cor-destaque` era usada em `var()`, mas nao existia em `:root`. Ela foi definida em `style.css`.

O paragrafo do prato no HTML recebeu a classe `prato-do-dia`, para que a regra corrigida alcance o elemento certo.
