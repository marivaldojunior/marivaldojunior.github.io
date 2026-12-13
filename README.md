# marivaldojunior.github.io

Site de apresentação com o currículo e os projetos do GitHub. Feito com React, Vite e TypeScript, e publicado no GitHub Pages.

## Como rodar

1. Instale as dependências: `npm install`.
2. Rode o servidor de desenvolvimento: `npm run dev`.
3. Gere o build de produção: `npm run build`. O resultado fica em `dist/`.

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Textos do currículo, projetos em destaque, competências | `src/data/resume.ts` |
| Lista de repositórios (gerada no build, não edite à mão) | `src/data/github.json` |
| Título, descrição e preview das redes sociais | `index.html` |
| Cores e layout | `src/index.css` |

O script `scripts/fetch-github.mjs` busca os repositórios públicos antes de cada build. O visitante não chama a API do GitHub. Se a API falhar, o build usa o `github.json` que já existe.

## Demos ao vivo (Flutter Web)

Cada demo é publicada pelo próprio repositório do projeto, como uma página de projeto do GitHub Pages. O endereço fica no mesmo domínio do site, por exemplo `https://marivaldojunior.github.io/inventario_rfid/`.

Para ligar uma demo:

1. No repositório do projeto, abra Settings > Pages e escolha a fonte "GitHub Actions".
2. Rode o workflow de deploy do projeto.
3. Em `src/data/resume.ts`, coloque o endereço no campo `demo` do projeto.

O site abre a demo num diálogo, só quando o visitante clica em "Demo ao vivo". A página principal não baixa o Flutter Web.

## Publicação

1. Crie o repositório público `marivaldojunior.github.io` no GitHub.
2. Em Settings > Pages, escolha a fonte "GitHub Actions".
3. Faça o push na `main`. O workflow `.github/workflows/deploy.yml` faz o build e publica o site.

O workflow também roda toda segunda-feira, para atualizar a lista de repositórios.
