# Landing page da oficina

## Estrutura
- `index.html`: textos das seções e SEO
- `style.css`: cores, tipografia, layout
- `script.js`: dados editáveis (topo do arquivo) e funcionamento
- `assets/img/`: imagens | `assets/fonts/`: fontes

## Substituir antes de publicar
- [ ] Nome da oficina (`SITE_CONFIG`, e também `<title>` e metas `og:` no `index.html`)
- [ ] WhatsApp: `whatsapp` e `whatsappDisplay`
- [ ] Instagram: `instagram` e `instagramHandle`
- [ ] Endereço e horários
- [ ] Nomes, funções, textos e fotos dos 2 mecânicos (`PROFESSIONALS`)
- [ ] Lista de serviços confirmados (`SERVICES`)
- [ ] Título, link e miniatura dos 3 vídeos (`VIDEOS`)
- [ ] Foto principal (`IMAGES.hero`) e o aviso "Imagem ilustrativa" no `index.html`
- [ ] Texto da seção "A oficina" e diferenciais (`PRINCIPLES`)

## Como alterar
- **Contato:** edite `SITE_CONFIG`. Os botões se atualizam sozinhos.
- **Imagens:** coloque o arquivo em `assets/img/` e escreva o caminho no `script.js`.
  Use JPG ou WebP, de preferência abaixo de 300 KB. Diferencie maiúsculas e minúsculas no nome.
  Tamanhos sugeridos: principal 900x1100, mecânicos 600x720, vídeos 540x960.
- **Vídeos:** cole o link do Reel em `url` e a capa em `thumb`. `embed: true` toca no próprio site.
- **Serviços:** copie ou apague uma linha de `SERVICES`. A numeração é automática.

## Publicar no GitHub Pages
1. Crie uma conta em github.com e um repositório **público** (ex.: `oficina`).
2. Em **Add file > Upload files**, envie o *conteúdo* desta pasta (o `index.html` deve ficar na raiz).
3. Clique em **Commit changes**.
4. Vá em **Settings > Pages > Source: Deploy from a branch**, escolha `main` e `/ (root)`, e salve.
5. Em alguns minutos o site fica em `https://SEU-USUARIO.github.io/oficina/`.

## Créditos das fotos de referência (Unsplash License)
Kate Ibragimova, Sasun Bughdaryan, Dextar Studio, Erik Mclean.
