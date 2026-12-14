/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [{ source: "/:path*", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" }
     ] }, { source: "/javascript-sandbox.html", headers: [
      { key: "Content-Security-Policy", value: "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" }
     ] }, { source: "/expert-sandbox.html", headers: [
      { key: "Content-Security-Policy", value: "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "X-Content-Type-Options", value: "nosniff" }
     ] }, {source:"/ide-sandbox.html",headers:[{key:"Content-Security-Policy",value:"sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' https://widgetflow.co; style-src 'unsafe-inline' https://widgetflow.co; img-src data: https://widgetflow.co; media-src https://widgetflow.co; font-src data: https://widgetflow.co; connect-src https://widgetflow.co; frame-src https://widgetflow.co; worker-src 'none'; object-src 'none'; base-uri 'none'; form-action https://widgetflow.co; frame-ancestors 'self'"},{key:"Referrer-Policy",value:"no-referrer"},{key:"X-Content-Type-Options",value:"nosniff"}]}, {source:"/pyodide/:path*",headers:[{key:"Access-Control-Allow-Origin",value:"*"}]}, {source:"/pyodide-worker.mjs",headers:[{key:"Access-Control-Allow-Origin",value:"*"}]}];
  }
};
export default nextConfig;
