# Plano de modularização

A extração do HTML único será incremental. Não mover nem apagar código antes de entender a ordem de execução.

## Etapas

1. Inventariar scripts, estilos, bibliotecas externas, IDs do DOM e variáveis globais.
2. Separar primeiro o CSS, mantendo a ordem e os seletores existentes.
3. Identificar blocos JavaScript por responsabilidade e dependências entre eles.
4. Extrair módulos pequenos, preservando a ordem de inicialização.
5. Testar carregamento, controles mobile/desktop, áudio, cenário, inimigos, armas e rodadas após cada etapa.
6. Atualizar este documento com o que foi extraído e o que ainda permanece no `index.html`.

## Critério de conclusão

Cada etapa precisa carregar sem erros no console e manter as funcionalidades já existentes. O backup original permanece intocado.

## Extração inicial concluída

- CSS original movido para `src/ui/game.css`.
- Captura e exibição de erros movidas para `src/core/error-handler.js`.
- JavaScript separado em 15 scripts clássicos, carregados com `defer` na ordem original para preservar dependências e variáveis globais.
- A marcação original da interface foi mantida em `index.html`.
- `backups/pre-modularization.html` guarda a versão monolítica imediatamente anterior à extração; `backups/cidade-vazia-ps1-original.html` continua sendo a cópia de referência.
- Verificação `node --check` executada nos scripts extraídos sem erros.
- Servidor HTTP local respondeu 200 para o HTML, CSS e todos os scripts.

Próxima validação: abrir o jogo no navegador Android e conferir menu, inicialização, renderização, controles, loja, combate e áudio. A verificação HTTP/sintaxe não substitui o teste dentro do navegador.
