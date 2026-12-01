export const PREVIEW_CSP="default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src 'none'; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; script-src 'none'";
const TAGS=new Set("main header footer nav section article aside div span h1 h2 h3 h4 h5 h6 p ul ol li dl dt dd a strong em b i small blockquote pre code hr br form fieldset legend label input select option textarea button table caption thead tbody tfoot tr th td figure figcaption img".split(" "));
const ATTRS=new Set("id class style title role tabindex name type value placeholder required disabled checked selected for scope colspan rowspan alt width height min max step minlength maxlength multiple pattern autocomplete".split(" "));
// Template contents are inert. Strip navigation, active content and non-local assets
// before inserting student markup into an opaque-origin, scriptless iframe.
export function previewDocument(html:string,css:string){
 let clean="";
 if(typeof document!=="undefined"){
  const template=document.createElement("template");
  template.innerHTML=html;
  for(const node of Array.from(template.content.querySelectorAll("*"))){
   if(node.namespaceURI!=="http://www.w3.org/1999/xhtml"||!TAGS.has(node.localName)){node.remove();continue;}
   for(const attr of Array.from(node.attributes)){
    const n=attr.name.toLowerCase();
    if(n==="href"&&node.localName==="a"&&/^#[a-zA-Z0-9_-]*$/.test(attr.value))continue;
    if(n==="src"&&node.localName==="img"&&/^data:image\/(?:png|jpeg|gif|webp);base64,[a-zA-Z0-9+/=]+$/.test(attr.value))continue;
    if(ATTRS.has(n)||/^aria-[a-z-]+$/.test(n))continue;
    node.removeAttribute(attr.name);
   }
  }
  clean=template.innerHTML;
 }
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="'+PREVIEW_CSP+'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Student preview</title><style>'+css.replace(/<\/style/gi,"\\3c /style")+'</style></head><body>'+clean+'</body></html>';
}
