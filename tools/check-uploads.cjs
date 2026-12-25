#!/usr/bin/env node
/* TERMA upload checker — run from project root: node tools/check-uploads.cjs */
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.resolve(__dirname,'..'); const ctx={window:{}}; vm.runInNewContext(fs.readFileSync(path.join(root,'assets/js/content.js'),'utf8'),ctx); const D=ctx.window.TERMA;
let missingTotal=0, ready=0;
console.log('TERMA · 实拍上传检查\n'+'─'.repeat(72));
for(const p of D.PRODUCTS){
  const dir=path.join(root,'assets/images/products',p.id); const files=[]; const missing=[];
  for(let i=1;i<=9;i++){const n=String(i).padStart(2,'0')+'.webp'; if(fs.existsSync(path.join(dir,n))) files.push(n); else missing.push(n);}
  if(missing.length) missingTotal+=missing.length;
  const gallery=!!p.gallery, model=!!p.model3d; if(gallery&&missing.length===0) ready++;
  const state=gallery?'gallery:true':'gallery:false';
  console.log(`${p.id.padEnd(12)} ${gallery&&!missing.length?'✅':'○'}  ${state.padEnd(13)} model3d:${String(model).padEnd(5)} ${String(files.length).padStart(2)}/9  ${p.name.zh}`);
  if(missing.length && missing.length<9) console.log('   缺少：'+missing.join(', '));
  if(gallery && missing.length) console.log('   ⚠ 已设 gallery:true，但缺少文件：'+missing.join(', '));
  if(!gallery && !missing.length) console.log('   ⚠ 九张文件已齐，请把 content.js 中的 gallery 改为 true');
}
console.log('─'.repeat(72)); console.log(`已完成画廊：${ready} / ${D.PRODUCTS.length} 款；尚缺文件位：${missingTotal} 个。`); console.log('详细步骤见 UPLOAD-GUIDE.md');
