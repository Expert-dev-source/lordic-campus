export const WIDGETS={feedback:"5139be420444",waitlist:"be54dda2e3d3",faq:"04709745abb1",help:"19a247954591"} as const;
export function widgetsFor(path:string,signedIn:boolean):string[]{
 const p=path.replace(/\/$/,"")||"/";
 if(p==="/"||p==="/upcoming-courses")return p==="/"&&signedIn?[]:[WIDGETS.waitlist];
 if(p==="/help")return [WIDGETS.faq,WIDGETS.help];
 if(p==="/getting-started")return [WIDGETS.faq];
 if(!signedIn)return [];
 if(p==="/dashboard"||/^\/courses\/[^/]+$/.test(p))return [WIDGETS.feedback,WIDGETS.faq];
 if(/^\/(academic|lessons)\/[^/]+$/.test(p))return [WIDGETS.feedback];
 return [];
}
