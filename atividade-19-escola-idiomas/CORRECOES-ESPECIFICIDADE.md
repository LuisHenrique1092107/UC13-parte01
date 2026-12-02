# Correcao da especificidade

No exemplo, o seletor `#cursos a` tem especificidade **1-0-1** e define o texto azul. A regra `.matricula` tem **0-1-0**; `a.botao` tem **0-1-1**. Por isso, as duas regras de classe perdem para o seletor com ID, e o link continua azul.

A cor verde foi corrigida com `#cursos .matricula`, cuja especificidade e **1-1-0**. Ela vence `#cursos a` e `a.botao` sem usar `!important`. O link de matricula no HTML usa as classes `botao matricula` dentro de `#cursos`.
