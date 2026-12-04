# Cidade Vazia

Projeto de jogo web 3D com estética survival horror/PS1.

## Estado atual

O jogo original foi preservado integralmente em `backups/cidade-vazia-ps1-original.html`.
A versão de trabalho atual está em `index.html`. Ela continua sendo um arquivo único por enquanto;
a divisão em módulos será feita em etapas, após mapear dependências e testar cada extração.

## Estrutura

- `index.html` — ponto de entrada atual (monólito temporário).
- `src/` — código-fonte modular, organizado por responsabilidade.
  - `core/` — inicialização, ciclo principal e estado global.
  - `config/` — configurações e constantes.
  - `engine/` — integração e utilitários do motor 3D.
  - `world/` — cidade, mapa, cenário e objetos do ambiente.
  - `entities/` — jogador, inimigos e entidades.
  - `weapons/` — armas, disparos e melhorias.
  - `systems/` — rodadas, dano, economia, colisões e regras.
  - `input/` — controles de teclado, mouse e toque.
  - `ui/` — HUD, menus e interface.
  - `audio/` — música, sons e efeitos.
- `assets/` — recursos visuais e sonoros do jogo.
- `config/` — configurações de desenvolvimento e ferramentas.
- `docs/` — documentação técnica, design e histórico de versões.
- `tests/` — verificações automatizadas e roteiros de teste manual.
- `scripts/` — comandos auxiliares de desenvolvimento.
- `tools/` — ferramentas específicas do projeto.
- `builds/` — versões exportadas/prontas para distribuição.
- `backups/` — cópias de segurança; não editar os originais.

## Regras de desenvolvimento

1. Preservar a identidade visual e o comportamento do jogo existente.
2. Fazer mudanças pequenas e verificáveis; evitar reescrever o jogo do zero.
3. Antes de extrair qualquer parte do HTML, identificar suas dependências e pontos de inicialização.
4. Manter o jogo executável após cada etapa de modularização.
5. Não colocar bibliotecas ou arquivos gerados dentro de `src/`.

## Como executar no Termux

Na raiz do projeto:

```sh
python -m http.server 8002 --bind 0.0.0.0
```

Abra `http://127.0.0.1:8002/` no navegador do aparelho.

## Jogar online (GitHub Pages)

▶️ https://ailoverdevq.github.io/infinitus-Game/cidade-vazia/

## Como executar localmente

Na raiz do projeto:

```sh
python3 -m http.server 8002 --bind 0.0.0.0
```

Abra `http://127.0.0.1:8002/` no navegador.
