// Preview source is always rendered inside an opaque-origin iframe without scripts.
export const PREVIEW_CSP="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; script-src 'none'";
export function previewDocument(html:string,css:string){
 // Protect the wrapper's style boundary; HTML itself is intentionally student-authored.
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+PREVIEW_CSP+'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Student preview</title><style>'+css.replace(/<\/style/gi,"\\3c /style")+'</style></head><body>'+html+'</body></html>';
}
