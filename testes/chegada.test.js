// node --test
const test = require('node:test'), assert = require('node:assert');
const { DetectorChegada } = require('../chegada.js');
const LINHA = 0.05, tam = d => LINHA * 3 / d;      // celular a 3 m da linha

function correr(cruza, ate = 1.5, vel = 3.5) {      // devolve o que o detector registrou
  const d = new DetectorChegada(LINHA), saida = [];
  for (let t = 0; t < 8000; t += 45) {
    const dist = 3 - (t - cruza) / 1000 * vel;
    if (dist < 6 && dist > ate) { const c = d.ver(7, tam(dist), t); if (c) saida.push(c); }
    saida.push(...d.conferirSumidos(t));
  }
  return saida;
}
test('registra uma vez, no instante em que cruza a linha', () => {
  const r = correr(3010); assert.equal(r.length, 1); assert.equal(r[0].sinal, 'ok'); assert.ok(Math.abs(r[0].t - 3010) <= 5);
});
test('quem some perto da linha entra com tempo estimado', () => {
  const r = correr(3010, 3.6); assert.equal(r.length, 1); assert.equal(r[0].sinal, 'sumiu'); assert.ok(Math.abs(r[0].t - 3010) <= 60);
});
test('quem some longe da linha não é registrado', () => assert.equal(correr(3010, 5.4).length, 0));
