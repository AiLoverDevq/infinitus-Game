# infinitus-Game

## 🎮 Cidade Vazia

Jogo web 3D estilo survival horror PS1 (Three.js via CDN), em [`cidade-vazia/`](cidade-vazia/).

**Jogar online (GitHub Pages):** https://ailoverdevq.github.io/infinitus-Game/
_(abre a raiz do site, que redireciona para o jogo; endereço direto: https://ailoverdevq.github.io/infinitus-Game/cidade-vazia/)_

**Rodar localmente:**

```sh
cd cidade-vazia
python3 -m http.server 8002 --bind 0.0.0.0
# abrir http://127.0.0.1:8002/
```

> Para o link online funcionar, o GitHub Pages precisa estar ativado neste repositório:
> **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
> Se o repositório estiver privado e sua conta for gratuita, torne-o público antes:
> **Settings → General → Danger Zone → Change visibility → Make public**.

## 📱 Testar no Termux (sem esperar o GitHub Pages)

```sh
pkg install git python -y        # só na primeira vez
git clone https://github.com/AiLoverDevq/infinitus-Game.git
cd infinitus-Game
bash jogar.sh
```

Abra **http://127.0.0.1:8002/** no navegador do celular.

O script sobe o servidor local **sem cache** e fica vigiando o GitHub:
a cada 15s ele checa sua branch; se houver commit novo, faz `git pull`
sozinho (só avanço, não apaga nada). Aí basta dar **reload** na página
para jogar a versão mais nova — nada de esperar o Pages publicar.

Opções: `PORT=8080 CHECK=30 bash jogar.sh` · Parar: `Ctrl+C`
