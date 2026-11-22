# Agility Soluções · Links

Página de links da Agility para a bio do Instagram: canais de atendimento, soluções e redes sociais em um só lugar.
Site estático (HTML + CSS), sem dependências e sem build. Funciona direto no GitHub Pages.

**No ar em: https://agility-solucoes.github.io/**

## Estrutura

```
index.html          página (todos os links ficam aqui)
style.css           visual (cores e fonte oficiais da marca)
particulas.js       animação de fundo: galáxia + rede de partículas nas cores da marca
assets/
  logo.svg          logo Agility para fundo escuro
  simbolo.svg       símbolo (favicon e fundo)
  og-image.png      imagem de prévia ao compartilhar o link (1200x630)
  fonts/Exo2.ttf    fonte Exo 2 (licença OFL)
tools/og.html       modelo usado para gerar a og-image.png
.nojekyll           faz o GitHub Pages servir os arquivos como estão
```

## Publicar no GitHub Pages (pelo navegador)

1. Entre em github.com, clique em **New repository**, dê um nome (ex.: `links`) e deixe **Public**. Crie.
2. Na página do repositório, clique em **uploading an existing file** e arraste **todo o conteúdo** desta pasta
   (o `index.html` precisa ficar na raiz, não dentro de outra pasta). Clique em **Commit changes**.
   - Arquivos que começam com ponto (`.nojekyll`) podem ficar ocultos no Windows; se não subir, tudo bem, a página funciona igual.
3. Vá em **Settings → Pages**. Em **Source** escolha **Deploy from a branch**, branch **main**, pasta **/ (root)**. Salve.
4. Em 1 a 2 minutos o endereço aparece no topo dessa tela, no formato
   `https://SEU-USUARIO.github.io/links/`. Esse é o link para colocar na bio.

### Depois de publicar (recomendado)

No `index.html`, troque a linha da imagem de prévia pelo endereço completo, para o WhatsApp e o Instagram mostrarem a imagem:

```html
<meta property="og:image" content="https://SEU-USUARIO.github.io/links/assets/og-image.png">
```

### Domínio próprio (opcional)

Para usar algo como `links.agility.com.br`: em **Settings → Pages → Custom domain** digite o domínio e,
no DNS da Agility, crie um registro **CNAME** `links` apontando para `SEU-USUARIO.github.io`.

## Editar os links

Abra o `index.html`. Cada botão é um bloco `<li> … </li>`:

- **Mudar:** troque o `href` (endereço), o texto em `class="titulo"` e o texto em `class="sub"`.
- **Remover:** apague o `<li>` inteiro.
- **Adicionar:** copie um `<li>` e cole embaixo.
- **Área do cliente / plataforma:** já existe um botão pronto, comentado, na seção *Soluções*. Basta tirar o `<!--` e o `-->` em volta dele e colocar o link certo.

Os links para o site levam `?utm_source=instagram&utm_medium=bio`, assim os acessos vindos da bio aparecem separados no Google Analytics.

## Testar no computador

```
python -m http.server 5500
```

e abra `http://localhost:5500`. (Ou apenas dê dois cliques no `index.html`.)

## Canais usados (conferidos em agility.com.br em 21/11/2026)

| Canal | Link |
|---|---|
| WhatsApp | https://whats.agility.com.br/ — (88) 98134-6789 |
| Telefone | 0800 287 2000 |
| E-mail | comercial@agility.com.br |
| Instagram | https://www.instagram.com/agilitysolucoes_/ |
| LinkedIn | https://www.linkedin.com/company/agilitysolucoes/ |
| Facebook | https://www.facebook.com/profile.php?id=61569560450466 |
| YouTube | https://www.youtube.com/@agtsolucoes |
| Vagas | https://agility.vagas.solides.com.br/ |
