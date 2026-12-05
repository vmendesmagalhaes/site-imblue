# imblue — site institucional

Site da **imblue** (https://www.imblue.com.br) — blue software para operações
portuárias sustentáveis.

## Tecnologias

- Vite
- TypeScript
- React
- shadcn/ui
- Tailwind CSS
- i18next / react-i18next (site bilíngue PT-BR / EN, padrão PT-BR)

## Rodando localmente

Requer Node.js e npm.

```sh
npm install
npm run dev      # ambiente de desenvolvimento
npm run build    # gera a versão de produção na pasta dist/
```

## Traduções

Os textos ficam em arquivos JSON:

- `src/i18n/locales/pt-BR.json` — português (idioma padrão)
- `src/i18n/locales/en.json` — inglês

Após o build, esses arquivos também são publicados em `dist/locales/` e podem ser
editados diretamente no servidor para ajustes de texto sem novo build.

## Deploy

O conteúdo da pasta `dist/` (após `npm run build`) é enviado para o `public_html`
da hospedagem. Inclui um `.htaccess` com fallback de rotas (SPA) e cache
desativado para os arquivos de tradução.
