export const WIDGETS={feedback:"5139be420444",waitlist:"be54dda2e3d3",faq:"04709745abb1",help:"19a247954591"} as const;
export function widgetsFor(path:string,signedIn:boolean):string[]{
 const p=path.replace(/\/$/,"")||"/";
 if(p==="/upcoming-courses")return [WIDGETS.waitlist];
 if(p==="/help")return [WIDGETS.help];
 if(!signedIn)return [];
 if(p==="/dashboard"||/^\/courses\/[^/]+$/.test(p))return [WIDGETS.feedback];
 if(/^\/(academic|lessons)\/[^/]+$/.test(p))return [WIDGETS.feedback];
 return [];
}
