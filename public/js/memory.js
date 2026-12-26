// Merkhilfen für eine eigene Wortliste (words.js). Sie liegen ebenfalls in `privat/`.
let parts=()=>[],memory=()=>''
try{({parts,memory}=await import('./privat/memory.js'))}catch{ /* keine eigenen Merkhilfen */ }
export {parts,memory}
