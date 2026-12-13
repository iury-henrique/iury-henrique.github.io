# Portfólio · Iury Henrique

Portfólio pessoal feito em **React + Vite**, com visual inspirado em workflows de automação.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Onde mudar o conteúdo

Quase tudo fica em **`src/data.js`**: textos, competências, projetos, trajetória, certificações, serviços e contatos.

- **Adicionar um projeto:** em `projects`, adicione um item como
  `{ title: 'Nome', text: 'O que faz', tags: ['n8n'], link: 'https://...' }`
- **Adicionar o GitHub:** preencha `github` em `profile`.
- **Trocar a foto:** substitua `public/foto-iury.jpg` (foto grande) e `public/avatar-iury.jpg` (rosto, quadrada).
- **Cores:** ficam no topo de `src/styles.css`.

## Publicar

O site é publicado no GitHub Pages pelo arquivo `.github/workflows/deploy.yml`: a cada envio para a branch `main`, o GitHub gera e publica a nova versão sozinho.
