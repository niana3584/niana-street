import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const args=process.argv.slice(2);
const option=(key,fallback)=>args.includes(key)?args[args.indexOf(key)+1]:fallback;
const host=option('--host','127.0.0.1'),port=Number(option('--port','3000'));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff':'font/woff','.pdf':'application/pdf'};
const root=path.dirname(fileURLToPath(import.meta.url));
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const pathname=decodeURIComponent(url.pathname==='/'?'/index.html':url.pathname);
  if(pathname.split('/').some(part=>part.startsWith('.'))||!types[path.extname(pathname)])throw Error();
  const file=path.resolve(root,'.'+pathname);
  if(!file.startsWith(root+path.sep))throw Error();
  const data=await fs.readFile(file);
  res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-store'});res.end(data);
 }catch(error){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('页面不存在');}
}).listen(port,host,()=>console.log(`Local: http://${host}:${port}/`));
