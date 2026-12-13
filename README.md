# Portfólio · Iury Henrique

Portfólio pessoal feito em **React + Vite**, com visual inspirado em workflows de automação.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal (normalmente http://localhost:5173).

## Onde mudar o conteúdo

Quase tudo fica em **`src/data.js`**: textos, competências, projetos, certificações, serviços e contatos.

- **Adicionar um projeto:** em `projects`, adicione um item como
  `{ title: 'Nome', text: 'O que faz', tags: ['n8n'], link: 'https://...' }`

### Trajetória

Cada etapa da trajetória é um arquivo em **`content/journey/`** (um `.json` por etapa). O site ordena pela data de início.

**Pelo próprio site (mais fácil):**

1. Abra o portfólio com `?editar` no fim do link: `https://iury-henrique.github.io/?editar`
2. Na seção Trajetória, clique em **Adicionar etapa** e preencha.
3. O GitHub abre com a etapa pronta: clique em **Commit changes**. Em cerca de 1 minuto ela aparece no site.

O modo edição fica salvo só no navegador onde você abriu o link; visitantes não veem esses botões. Para desligar: **Sair do modo edição** ou `?editar=0`. Com o modo ligado, cada etapa também mostra **Editar no GitHub** e **Remover**.

**À mão:** crie um arquivo em `content/journey/`, por exemplo `2027-03-nova-etapa.json`:

```json
{
  "title": "Nome da etapa",
  "org": "Empresa, instituição ou evento",
  "type": "trabalho",
  "start": "2027-03",
  "end": "atual",
  "text": "Uma frase curta."
}
```

`type` pode ser `trabalho`, `formacao`, `certificacao`, `evento` ou `projeto`. `end` é opcional (`"atual"` ou `"2027-08"`). Se a data exata não importar, use `"when": "2027"` para mostrar só o texto que você quiser.
- **Trocar a foto:** substitua `public/foto-iury.jpg` (foto grande) e `public/avatar-iury.jpg` (rosto, quadrada).
- **Cores:** ficam no topo de `src/styles.css`.

## Publicar

O site é publicado no GitHub Pages pelo arquivo `.github/workflows/deploy.yml`: a cada envio para a branch `main`, o GitHub gera e publica a nova versão sozinho.
