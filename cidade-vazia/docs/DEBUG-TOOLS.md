# Ferramentas de teste — Cidade Vazia

## Abrir o inspetor
Abra o jogo com `http://127.0.0.1:8003/index.html?dev=1`. O botão **DEV** aparece no canto superior esquerdo. No desktop, F2 também abre e fecha o painel.

## Capturas
- **CAPTURAR FRAME 3D** salva um PNG do quadro 3D atual.
- **EXPORTAR MAPA PNG** salva uma planta do mapa ativo. Paredes aparecem escuras, o jogador em vermelho, a loja em bege e o portal em roxo.

Os PNGs são baixados pelo navegador para a pasta Downloads. Envie os arquivos nesta conversa para inspeção visual.

## Testes rápidos
- **AUDITAR ROTAS** verifica se o spawn, o vendedor e o portal estão livres e se há caminhos conectados no mapa superior.
- **TESTAR CUTSCENE** inicia a sequência cinematográfica sem precisar vencer três ondas.
- **IR AO MUNDO SUPERIOR / IR À DUNGEON** troca de mapa para inspeção.
- **TELEPORTAR À LOJA / TELEPORTAR AO PORTAL** posiciona o jogador perto dos pontos de interesse.
- **GERAR MONSTRO** cria um monstro próximo no mundo inferior.
- **WIREFRAME** alterna a visualização das malhas.
- **REINICIAR JOGO** reconstrói os dois mapas.

Também existe uma API de diagnóstico no console do navegador em `window.__CITY_DEV__`.
