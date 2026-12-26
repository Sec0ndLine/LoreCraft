// Eine eigene Zeichentafel ist freiwillig und liegt in `privat/` (von Git ignoriert). Ohne sie gibt es die Seite „Hiragana“ nicht.
// kana: [Zeichen, Lesung, Eselsbrücke]
let kana=[]
try{kana=(await import('./privat/kana.js')).kana}catch{ /* keine eigene Zeichentafel */ }
export {kana}
