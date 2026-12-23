
// Leitor de QR: roda como Worker e, se o Worker falhar, direto na página.
const leitorPronto = (() => {
  const b = atob(WASM_B64), u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return ZXingWASM.prepareZXingModule({ overrides: { wasmBinary: u.buffer }, fireImmediately: true });
})();
async function lerQuadro(buf, w, h) {
  await leitorPronto;
  const img = { data: new Uint8ClampedArray(buf), width: w, height: h, colorSpace: 'srgb' };
  const rs = await ZXingWASM.readBarcodes(img, {
    formats: ['QRCode'], tryHarder: true, tryRotate: false, tryInvert: false, tryDownscale: true, maxNumberOfSymbols: 20
  });
  const lado = (a, b) => Math.hypot(a.x - b.x, a.y - b.y), saida = [];
  for (const r of rs) {
    const m = /^CP(\d{1,4})$/.exec(r.text);
    if (!m) continue;
    const p = r.position, q = [p.topLeft, p.topRight, p.bottomRight, p.bottomLeft];
    // o maior lado não encolhe quando a pessoa gira o corpo
    const tam = Math.max(lado(q[0], q[1]), lado(q[1], q[2]), lado(q[2], q[3]), lado(q[3], q[0])) / Math.max(w, h);
    saida.push({ n: +m[1], tam, q: q.map(k => [k.x / w, k.y / h]) });
  }
  return saida;
}
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  leitorPronto.then(() => postMessage({ pronto: true }), e => postMessage({ erro: String(e) }));
  onmessage = async e => {
    const { id, buf, w, h } = e.data;
    try { postMessage({ id, achados: await lerQuadro(buf, w, h) }); }
    catch (x) { postMessage({ id, achados: [], falha: String(x) }); }
  };
}
