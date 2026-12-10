// Gera o index.html publicado (código embaralhado) a partir de fonte/index.html.
// Uso: node fonte/gerar.mjs   (precisa de: npm i javascript-obfuscator)
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
import JO from 'javascript-obfuscator';
const dir=path.dirname(fileURLToPath(import.meta.url));
let html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
html=html.replace(/<script>([\s\S]*?)<\/script>/g,(m,code)=>'<script>'+JO.obfuscate(code,{
  compact:true, simplify:true, identifierNamesGenerator:'hexadecimal', renameGlobals:false,
  stringArray:true, stringArrayEncoding:['base64'], stringArrayThreshold:0.75, stringArrayRotate:true, stringArrayShuffle:true,
  splitStrings:true, splitStringsChunkLength:8, numbersToExpressions:true,
  controlFlowFlattening:false, deadCodeInjection:false, selfDefending:false, debugProtection:false, transformObjectKeys:false, unicodeEscapeSequence:false
}).getObfuscatedCode()+'</script>');
html=html.replace(/<style>([\s\S]*?)<\/style>/g,(m,css)=>'<style>'+css.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s*\n\s*/g,'').replace(/\s{2,}/g,' ')+'</style>');
html=html.replace(/<!--[\s\S]*?-->/g,'').replace(/>\s*\n\s*</g,'><');
fs.writeFileSync(path.join(dir,'..','index.html'),html);
console.log('index.html gerado',html.length,'bytes');
