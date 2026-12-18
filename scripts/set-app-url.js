import {readFile,writeFile} from 'node:fs/promises';
const raw=process.env.APP_URL;
let url;try{url=new URL(raw)}catch{console.error('Set APP_URL to the deployed T6 HTTPS address.');process.exit(1)}
if(url.protocol!=='https:'){console.error('APP_URL must use HTTPS.');process.exit(1)}
const file='capacitor.config.json',config=JSON.parse(await readFile(file,'utf8'));
config.server={url:raw.replace(/\/+$/,'')};
await writeFile(file,JSON.stringify(config,null,2)+'\n');
