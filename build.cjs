const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8'),l=require('lucide')
let s=read('src/page.html'),lib=['xlsx/dist/xlsx.full.min.js','jspdf/dist/jspdf.umd.min.js','jspdf-autotable/dist/jspdf.plugin.autotable.min.js'].map(p=>read('node_modules/'+p)).join('\n;\n')
let icons=Object.fromEntries([...new Set(s.match(/[A-Z][A-Za-z0-9]+/g))].filter(k=>Array.isArray(l[k])).map(k=>[k,l[k].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([x,y])=>x+'="'+y+'"').join(' ')+'/>').join('')]))
fs.writeFileSync('index.html',s.replace('FONTDATA',fs.readFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2').toString('base64')).replace('LIBDATA',()=>lib.replace(/<\/script/gi,'<\\/script')).replace('ICONDATA',()=>JSON.stringify(icons)))
