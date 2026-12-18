import {serve,json,body} from './lib/http.js';import {studyReply} from './public/model.js';
await serve(async(req,res,url)=>{if(url.pathname!=='/api/assistant'||req.method!=='POST')return false;
 const d=await body(req);if(typeof d.question!=='string'||!d.question.trim()){json(res,400,{error:'Question required'});return true}
 if(process.env.ANTHROPIC_API_KEY&&process.env.ANTHROPIC_MODEL){try{
  const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'content-type':'application/json','x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},body:JSON.stringify({model:process.env.ANTHROPIC_MODEL,max_tokens:500,system:'Provide concise, helpful study guidance.',messages:[{role:'user',content:d.question.slice(0,2000)}]}),signal:AbortSignal.timeout(20000)});
  if(!r.ok)throw Error('Provider unavailable');const data=await r.json();const reply=(data.content||[]).filter(x=>x.type==='text').map(x=>x.text).join(' ');if(reply){json(res,200,{reply,mode:'AI provider'});return true}
 }catch{}}
 json(res,200,{reply:studyReply(d.question),mode:'Built-in guidance'});return true;
});
