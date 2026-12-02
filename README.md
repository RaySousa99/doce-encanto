# Doce Encanto · Confeitaria Artesanal

Site de encomendas para confeitaria artesanal, com cardápio, novidades da semana, pedido de bolo personalizado e encomenda direto pelo WhatsApp com a mensagem pronta.

**[Ver o site no ar](https://raysousa99.github.io/doce-encanto/)**

![Capa do projeto Doce Encanto](img/capa.webp)

## Funcionalidades

- **Cardápio com filtros** por categoria (Tradicionais, Especiais, Festa, Caseiros)
- **Favoritos**: o cliente marca os bolos que gostou, e eles ficam salvos no navegador com um filtro próprio
- **Encomenda em um toque**: o botão abre o WhatsApp com o nome, o tamanho e o preço do bolo já escritos
- **Bolo personalizado**: formulário de orçamento (ocasião, pessoas, massa, recheio, tema) que monta a mensagem no WhatsApp e respeita a antecedência mínima de encomenda
- **Novidades da semana** em destaque
- **Ilustrações dos bolos geradas em SVG** pelo código, a partir das cores de massa, cobertura e enfeite
- **Mobile first**: menu próprio no celular, botão flutuante do WhatsApp e layout responsivo
- Acessível (rótulos nos campos, navegação por teclado, foco visível) e respeita "reduzir movimento"
- Prévia de compartilhamento para WhatsApp e redes sociais

![Telas no celular](img/mobile.webp)

## Tecnologias

HTML5 · CSS3 · JavaScript puro · Links de conversa do WhatsApp (`wa.me`) · Google Fonts

## Como adaptar para outra loja

Tudo o que muda de uma loja para outra fica em **`js/config.js`**:

```js
const CONFIG = {
  whatsapp: "5511999999999",   // DDI + DDD + número
  nomeLoja: "Doce Encanto",
  cidade:   "Sua Cidade - UF",
  instagram:"@doceencanto",
  antecedenciaDias: 2,
  ...
};
```

Os bolos ficam nas listas `NOVIDADES` e `BOLOS` do mesmo arquivo. Cada bolo tem nome, descrição, preço, tamanho e as cores usadas no desenho.

## Estrutura

```
index.html        página
css/estilo.css    estilos
js/config.js      dados da loja e dos bolos
js/app.js         cardápio, filtros, favoritos, formulário e WhatsApp
img/              favicon, imagem de compartilhamento e capas
```

## Rodar localmente

Abra o `index.html` no navegador. Não precisa instalar nada.

---

Projeto de portfólio desenvolvido por [Ray Sousa](https://raysousa99.github.io/portfolio/) · Loja fictícia criada para demonstração.
