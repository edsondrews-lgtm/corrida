# Corrida: cronometragem por câmera

Celulares na linha de chegada leem o QR do número de peito e o painel mostra posição e tempo ao vivo, sem chip.

- `#painel`: dá a largada, mostra chegadas, situação dos celulares e números de peito
- `#camera`: abre no celular e lê os números (`#camera-central`, `#camera-esquerda` e `#camera-direita` já escolhem a posição, usados no QR de conexão)
- `#guia`: como posicionar as câmeras e calibrar

## Situação atual

A página roda publicada no Claude (artifact) e usa os recursos dele para banco de dados, câmera e download (`claude.use("db")`).
**Aberta fora do Claude (Vercel, GitHub Pages ou direto no navegador), as telas aparecem, mas os dados não funcionam.**
Próximo passo: trocar o banco pelo Supabase e publicar na Vercel, sem depender do login do Claude.

O que muda nessa troca, tudo em `index.html`: a função `conectar()`, os usos de `ref(...)` e `db.collection(...)`, a função `baixar()` e a constante `LINK_CAMERA`.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Telas, estilo e lógica |
| `chegada.js` | Calcula o instante em que cada número cruza a linha |
| `leitor.js` | Leitor de QR pronto (gerado, não editar) |
| `leitor/` | Código-fonte do leitor e script que gera o `leitor.js` |
| `testes/` | Testes do cálculo de chegada: `npm test` |
| `numeros-de-peito.pdf` | 5 números para teste, em A4 |

## Dados

- `config/atual`: qual corrida está aberta
- `corridas/{id}`: nome, situação, início, fim, quantidade e nomes dos atletas
- `corridas/{id}/leituras/{numero}-{camera}`: chegada lida por cada câmera
- `corridas/{id}/ajustes/{numero}`: marcação manual ou retirada do resultado
- `cameras/{id}` e `relogio/{id}`: situação e acerto de relógio de cada celular

O QR guarda `CP` + número com 3 dígitos (`CP003`).

## Bibliotecas

[zxing-wasm](https://github.com/Sec-ant/zxing-wasm) (MIT, com ZXing-C++, Apache-2.0), [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT) e [jsPDF](https://github.com/parallax/jsPDF) (MIT).
