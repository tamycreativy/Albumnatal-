# Creativy Álbum de Natal (repo `Albumnatal-`)

Site estático (HTML + JS puro, sem build) publicado no GitHub Pages em creativyconvites.com.br/Albumnatal-/ (push na `main` → no ar em 2–3 min).

## Regras da dona (Tamyres)
- Todo texto para o público em **português do Brasil**.
- **Só mudar o que ela pedir.** Não alterar outras partes.
- Mostrar etapa e esperar aprovação antes de montar tudo.
- Sem margem sobrando nas telas: o conteúdo preenche a tela.
- Preços ainda indefinidos: usar "Valor a definir".

## Estrutura
- `index.html` + `app.js`: landing + álbum de exemplo (modo demo, dados em localStorage `cvn_demo2`, nome `cvn_name`). Rotas por hash: `#/a/demo`, `#/novo`.
- `ceia/index.html`: Lista da Ceia (demo em localStorage `cvc_demo`, nome `cvc_name`). Rotas: `#/c/demo` (convidado), `#/org/demo` (organizador).
- `assets/logo.png`: logo Creativy (azul clareado).
- `.nojekyll`: necessário para o Pages.

## Regras do produto
- Álbum válido por **30 dias após a data do evento**, depois é apagado (aviso nos últimos 5 dias).
- Senha opcional (quem contratou define; link + senha para entrar).
- Molduras/filtros de Natal são **opcionais**.
- Cada pessoa pode apagar as próprias fotos.
- Lista da ceia: convidado escolhe da lista do organizador **e** pode adicionar prato próprio; **uma pessoa por item**; link próprio.
- Combos: avulsos (Álbum, Convite natalino, Amigo secreto, Lista da ceia) e combos (Álbum+Ceia, Álbum+Convite, Super Combo Natalino).

## Pendente
- Backend real: um único projeto Supabase `creativy-natal` (multi-tenant), com storage, RLS, funções com token. Falta a URL e a chave pública da Tamyres.
- Publicar o Amigo Secreto (precisa do nome do repositório).
- Definir preços.

## Como trabalhar
- Testar localmente: `python3 -m http.server 8803` na raiz e abrir `/` ou `/ceia/`.
- Publicar: `git push origin HEAD:main`.
- A versão ilustrada em cards da lista da ceia foi **recusada**; o layout aprovado é o em linhas (commit 2a6fe35).
