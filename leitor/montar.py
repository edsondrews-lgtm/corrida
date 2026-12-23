"""Remonta o leitor.js: biblioteca ZXing + arquivo WASM + nosso código (leitor-fim.js).
Antes: npm install    Depois: python leitor/montar.py"""
import base64, pathlib
raiz = pathlib.Path(__file__).resolve().parent.parent
d = raiz / 'node_modules/zxing-wasm/dist'
(raiz / 'leitor.js').write_text(
    (d / 'iife/reader/index.js').read_text(encoding='utf-8')
    + "\nconst WASM_B64='" + base64.b64encode((d / 'reader/zxing_reader.wasm').read_bytes()).decode() + "';\n"
    + (raiz / 'leitor/leitor-fim.js').read_text(encoding='utf-8'), encoding='utf-8', newline='\n')
