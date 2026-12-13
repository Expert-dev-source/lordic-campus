// Accounts created before this moment never saw their recovery code: the
// signup page remounted on session acceptance and wiped it (fixed in PR #10,
// merged 13 Dec 2026 01:36 WAT). Their stored code hash exists but the code
// itself was never shown, so Forgot password cannot help them.
export const RECOVERY_CODE_FIX_AT="2026-12-13T00:36:00.000Z";
export function registeredBeforeRecoveryFix(createdAt:string|null|undefined):boolean{
 if(!createdAt)return false;
 const t=new Date(createdAt).getTime();
 return Number.isFinite(t)&&t<new Date(RECOVERY_CODE_FIX_AT).getTime();
}
