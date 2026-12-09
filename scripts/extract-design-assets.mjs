import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
const sourceDir='/Users/mogcia-client/Downloads';
const filename=(await readdir(sourceDir)).find(n=>n.startsWith('HP')&&n.endsWith('@1x.png'));
if(!filename) throw new Error('支給されたデザイン画像が見つかりません');
const source=path.join(sourceDir,filename);
const crops=[
 ['problem-questionnaire',98,1034,374,130],
 ['problem-action',532,1034,374,130],
 ['problem-calendar',967,1034,374,130],
 ['problem-documents',98,1337,374,130],
 ['problem-deadline',532,1337,374,130],
 ['problem-support',967,1337,374,130],
 ['product-screen',466,4348,508,333],
];
for(const [name,left,top,width,height] of crops){
 await sharp(source).extract({left,top,width,height}).webp({lossless:true}).toFile(`public/images/${name}.webp`);
}
