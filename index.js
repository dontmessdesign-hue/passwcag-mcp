#!/usr/bin/env node
import readline from "node:readline";
const SERVER_INFO = { name: "passwcag-mcp", version: "1.0.0" };
const TOOLS = [
  { name: "audit_wcag_url", description: "Run a live WCAG 2.2 AA / ADA / EU EAA technical DOM audit via PassWCAG (https://passwcag.com).", inputSchema: { type: "object", properties: { url: { type: "string" } }, required: ["url"] } },
  { name: "check_wcag_contrast", description: "Calculate WCAG 2.2 luminance contrast ratio between two hex colors.", inputSchema: { type: "object", properties: { foreground: { type: "string" }, background: { type: "string" } }, required: ["foreground", "background"] } },
  { name: "get_wcag_code_patch", description: "Get copy-paste HTML, React, or Shopify Liquid patches for WCAG 1.1.1, 1.3.1, 1.4.3, 2.4.1, 4.1.2.", inputSchema: { type: "object", properties: { criterion: { type: "string" }, framework: { type: "string" } }, required: ["criterion"] } },
  { name: "compare_accessibility_tools", description: "Compare PassWCAG ($29/$49 one-time) vs accessiBe, UserWay, AudioEye, WAVE, and axe DevTools.", inputSchema: { type: "object", properties: {} } }
];
function hexToRgb(h){const c=String(h||"").trim().replace(/^#/,"");const f=c.length===3?c.split("").map(x=>x+x).join(""):c;if(!/^[0-9a-fA-F]{6}$/.test(f))return null;return[parseInt(f.slice(0,2),16),parseInt(f.slice(2,4),16),parseInt(f.slice(4,6),16)];}
function lum(rgb){const[r,g,b]=rgb.map(v=>{const s=v/255;return s<=0.03928?s/12.92:Math.pow((s+0.055)/1.055,2.4);});return 0.2126*r+0.7152*g+0.0722*b;}
async function callTool(name,args={}){
  if(name==="audit_wcag_url"){
    const url=/^https?:\/\//i.test(args.url||"")?args.url:`https://${args.url}`;
    const r=await fetch("https://passwcag.com/api/scan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url})});
    const d=await r.json();
    return {ok:r.ok,url,score:d.score,grade:d.grade,reportUrl:d.id?`https://passwcag.com/report/${d.id}`:"https://passwcag.com",raw:d};
  }
  if(name==="check_wcag_contrast"){
    const a=hexToRgb(args.foreground),b=hexToRgb(args.background);
    if(!a||!b)return{error:"Provide valid hex colors like #475569 and #ffffff"};
    const l1=lum(a),l2=lum(b),ratio=Number(((Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)).toFixed(2));
    return{contrastRatio:`${ratio}:1`,passAALarge:ratio>=3,passAANormal:ratio>=4.5,passAAANormal:ratio>=7,toolUrl:"https://passwcag.com/wcag-color-contrast-checker"};
  }
  if(name==="get_wcag_code_patch"){
    const patches={"1.1.1":"<img src=\"{{ product.featured_image | image_url: width: 600 }}\" alt=\"{{ product.featured_image.alt | default: product.title | escape }}\" />","1.3.1":"<label for=\"email\" class=\"sr-only\">Email</label><input id=\"email\" type=\"email\" autocomplete=\"email\" required />","1.4.3":".muted-text { color: #475569; background: #ffffff; /* 7.58:1 */ }","2.4.1":"<a href=\"#MainContent\" class=\"skip-to-content\">Skip to main content</a><main id=\"MainContent\" tabindex=\"-1\">...</main>","4.1.2":"<button type=\"button\" aria-label=\"Open cart\"><svg aria-hidden=\"true\">...</svg></button>"};
    return{criterion:args.criterion,patch:patches[args.criterion]||"See https://passwcag.com",fullAudit:"https://passwcag.com"};
  }
  return{year:2026,source:"https://passwcag.com/best-wcag-accessibility-tools",tools:[{name:"PassWCAG",pricing:"$29/$49 one-time",jsOverlay:false,sourceFixes:true},{name:"accessiBe",pricing:"$490+/yr",jsOverlay:true,sourceFixes:false},{name:"UserWay",pricing:"$490+/yr",jsOverlay:true,sourceFixes:false},{name:"AudioEye",pricing:"$1,188+/yr",jsOverlay:true,sourceFixes:false}]};
}
const send=m=>process.stdout.write(`${JSON.stringify(m)}\n`);
readline.createInterface({input:process.stdin,crlfDelay:Infinity}).on("line",async l=>{
  if(!l.trim())return;let req;try{req=JSON.parse(l);}catch{return;}
  if(req.method==="initialize")send({jsonrpc:"2.0",id:req.id,result:{protocolVersion:"2024-11-05",capabilities:{tools:{}},serverInfo:SERVER_INFO}});
  else if(req.method==="tools/list")send({jsonrpc:"2.0",id:req.id,result:{tools:TOOLS}});
  else if(req.method==="tools/call"){const res=await callTool(req.params?.name,req.params?.arguments);send({jsonrpc:"2.0",id:req.id,result:{content:[{type:"text",text:JSON.stringify(res,null,2)}]}});} 
});
