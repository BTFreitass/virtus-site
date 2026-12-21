# Virtus Soluções Imobiliárias — site

Site institucional da **Virtus Soluções Imobiliárias**: compra e venda, locação, venda de ágio, financiamento imobiliário e consórcio.

É um site estático (HTML, CSS e JavaScript puros): não precisa de build nem de instalar nada. Funciona abrindo o `index.html` no navegador e publica direto na Vercel.

## Estrutura

```
virtus-site/
├── index.html              # página principal
├── assets/
│   ├── css/style.css       # todo o visual (cores e fontes no topo, em :root)
│   ├── js/config.js        # ← EDITE AQUI: WhatsApp, endereço, CRECI, estados, imóveis
│   ├── js/main.js          # comportamento (menu, abas, imóveis, formulário → WhatsApp)
│   └── img/                # logo, emblema, ícone e imagem de compartilhamento
├── robots.txt
├── sitemap.xml
└── vercel.json             # cabeçalhos e cache para a Vercel
```

## O que preencher antes de publicar

Tudo fica em `assets/js/config.js`:

| Campo | O que é |
|---|---|
| `whatsapp` | número só com dígitos: 55 + DDD + número (ex.: `5561999998888`) |
| `endereco` | endereço que aparece no contato |
| `creci` | número do CRECI da imobiliária (aparece no rodapé) |
| `estados` | onde a Virtus atende (ex.: `DF, GO e SP`) |
| `imoveis` | lista dos imóveis em destaque (título, local, quartos, preço, foto) |

Fotos de imóveis: coloque em `assets/img/imoveis/` e use o caminho no campo `foto`, ex.: `"assets/img/imoveis/casa-1.jpg"`.

Enquanto o WhatsApp não for preenchido, os botões levam para a seção de contato.

## Como funciona o contato

O site não tem servidor nem banco de dados. A busca, o formulário e os botões "Tenho interesse" montam uma mensagem pronta e abrem a conversa no WhatsApp da Virtus.

## Rodar no computador

Abra o `index.html` no navegador, ou rode um servidor local:

```bash
npx serve .
```

## Publicar

### GitHub

```bash
git remote add origin https://github.com/BTFreitass/virtus-site.git
git push -u origin main
```

(crie antes o repositório vazio `virtus-site` no GitHub)

### Vercel

1. Em vercel.com, **Add New → Project** e importe o repositório `virtus-site`.
2. Framework: **Other**. Não precisa de comando de build nem de pasta de saída.
3. Depois do deploy, em **Settings → Domains**, adicione `virtussolucoesimob.com.br` e `www.virtussolucoesimob.com.br` e siga as instruções de DNS.

Cada `git push` na branch `main` publica a nova versão automaticamente.
