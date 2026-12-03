# Feirinha da Agricultura Familiar — Maranhão

**Acesso:** [aluisiopereirae.github.io/feirama](https://aluisiopereirae.github.io/feirama/)

Aplicativo web instalável (PWA) no padrão visual do **Design System Embrapa**: as mesmas
classes, cores, tipografia (Inter) e o tema de alto contraste dos sites da Embrapa Maranhão
e do painel *Mapas do Babaçu*.

O cliente abre o link e monta a lista com produtos de vários grupos produtivos
(cooperativas, associações, grupos de mulheres, comunidades). O pedido chega pronto
no WhatsApp da central, **separado por produtor** e com subtotal de cada grupo.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O aplicativo inteiro: catálogo, filtros, carrinho, orçamento e envio |
| `manifest.webmanifest` | Nome, cores, ícones e atalhos usados na instalação |
| `sw.js` | Faz o app abrir sem internet (guarda também as fotos e a fonte) |
| `icone-*.png`, `apple-touch-icon.png`, `favicon.png` | Ícones |

Mantenha todos na **mesma pasta**.

## 1. Configurar a feira — bloco `LOJA`

No começo do `<script>` em `index.html`:

```js
const LOJA = {
  nome: "Feirinha da Agricultura Familiar",
  whatsapp: "5598999999999",   // ⚠️ TROQUE: 55 + DDD + número, só dígitos
  pixChave: "12.345.678/0001-90",
  taxaEntrega: 12.00,
  entregaGratisAcima: 150.00,
  pedidoMinimo: 30.00,
  areaEntrega: "Grande São Luís",
  diasEntrega: "terças e sextas"
};
```

## 2. Cadastrar grupos produtivos — `PRODUTORES`

```js
{ id:"mearim", nome:"Cooperativa Agroextrativista do Médio Mearim", tipo:"Cooperativa",
  comunidade:"Centro do Coco", municipio:"Lago do Junco", regiao:"Médio Mearim" }
```

`tipo` agrupa a lista de filtro (Cooperativa, Associação, Grupo de mulheres…).
**Os 10 grupos que vêm no arquivo são exemplos** — troque pelos reais.

## 3. Catálogo — `PRODUTOS`

```js
{ id:304, cat:"babacu", prod:"mearim", nome:"Amêndoa de babaçu", preco:14.00, un:"kg",
  emo:"🥥", foto:"babacu", desc:"Amêndoa selecionada.", tags:"amendoa babacu" }
```

- `cat` — `pescado`, `mel`, `babacu`, `frutas`, `hortalicas`, `roca` ou `plantio`.
- `prod` — o `id` do grupo produtivo. O **mesmo produto pode ser vendido por vários
  grupos** (cada um com seu preço): basta repetir o item com outro `id` e outro `prod`.
- `un` — `"kg"` vende de 0,5 em 0,5 kg; `"un"` vende inteiro.
- `preco` — em reais. **Para `kg`, use centavos pares** (39,90 ✔ 39,95 ✘), assim
  meio quilo sempre dá valor exato. O app avisa no console se algum preço quebrar essa regra.
- `fresco` → selo "Chegou hoje" · `agro` → "Agroecológico" · `encomenda:3` → "Encomenda · 3 dias".
- `corte:true` → o cliente escolhe inteiro, posta ou filé (pescado).
- `foto` — chave da lista `FOTOS` **ou** o caminho de uma foto sua: `foto:"img/mel-tiuba.jpg"`.
  Sem foto (ou se ela não carregar), aparece um cartão ilustrado na cor da categoria.

### Fotos

As fotos dos produtos ficam na pasta **`img/`** (76 arquivos, um por produto), com nomes
sem acento e sem espaço — ex.: `foto:"img/polpa-de-caja-500g.webp"`. Para trocar uma foto,
substitua o arquivo mantendo o mesmo nome ou aponte o campo `foto` para o novo arquivo.
Use sempre letras minúsculas, sem acentos nem espaços, porque o GitHub Pages diferencia
maiúsculas de minúsculas.

Os itens que ainda não têm foto própria (manga, banana, mamão, abacate, limão, maracujá,
batata-doce e favo de mel) continuam com fotos do **Wikimedia Commons** (licenças livres, crédito
no rodapé).

Toda vez que mudar o catálogo, abra `sw.js` e some 1 em `VERSAO`
(`"feirinha-af-v1"` → `"feirinha-af-v2"`) para o app atualizar em quem já instalou.

## 4. Como as contas são feitas

- Tudo é calculado em **centavos inteiros** (sem erro de arredondamento).
- Linha = preço × quantidade · Subtotal = soma das linhas · Subtotal por grupo = soma das linhas do grupo.
- Frete: R$ 0 na retirada; grátis quando o subtotal ≥ `entregaGratisAcima`; senão `taxaEntrega`.
- Pedido abaixo de `pedidoMinimo` não é enviado.
- Troco: só aceita valor maior que o total, e a mensagem já informa quanto é o troco.
- O prazo do pedido é o maior prazo de encomenda entre os itens.

## 5. Publicar

A instalação só funciona em endereço **https** (GitHub Pages, Netlify Drop, Cloudflare Pages
ou Vercel — basta enviar a pasta). Para testar no computador:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Recursos

- Busca sem acento por produto, produtor, comunidade, município ou região.
- Filtro por grupo produtivo, ordenação por preço/nome e seção **Quem produz**.
- Carrinho e dados do cliente ficam salvos no aparelho.
- Botão de **alto contraste** (tema oficial do DS Embrapa).
- Atalhos por link: `index.html?cat=mel` ou `index.html?produtor=tiuba`.

