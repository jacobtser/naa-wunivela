// Preview builds only (DEVICE_PREVIEW=1): writes /_devices/, a page that shows the
// site at several phone and tablet widths side by side. The live build skips it.
import { mkdirSync, writeFileSync } from "node:fs";

if (process.env.DEVICE_PREVIEW === "1") {
  const base = process.env.BASE_PATH || "";
  mkdirSync("out/_devices", { recursive: true });
  writeFileSync(
    "out/_devices/index.html",
    `<!doctype html><meta name="robots" content="noindex"><title>Device preview</title>
<style>body{margin:0;background:#ddd;font:14px system-ui}div{display:flex;gap:16px;padding:16px;align-items:flex-start}figure{margin:0}iframe{border:0;background:#fff;box-shadow:0 4px 20px #0003}</style>
<div id="d"></div><script>
const q=new URLSearchParams(location.search);const pages=(q.get("p")||"/").split(",");const sizes=(q.get("s")||"320x640,375x740,414x860").split(",");
for(const p of pages)for(const s of sizes){const[w,h]=s.split("x");const f=document.createElement("figure");f.innerHTML='<figcaption>'+p+' '+s+'</figcaption><iframe width="'+w+'" height="'+h+'" src="${base}'+p+'"></iframe>';document.getElementById("d").append(f)}
</script>`,
  );
  console.log("device preview written");
}
