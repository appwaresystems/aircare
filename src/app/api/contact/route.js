import nodemailer from 'nodemailer';
import data from '../../../data/catalog.json';
export const runtime = 'nodejs';
export async function POST(request) {
 try {
  const origin = request.headers.get('origin');
  if (origin && new URL(origin).host !== request.headers.get('host')) return Response.json({error:'origin'}, {status:403});
  if (Number(request.headers.get('content-length') || 0) > 16000) return Response.json({error:'size'}, {status:413});
  const raw = await request.text();
  if(raw.length > 16000) return Response.json({error:'size'}, {status:413});
  let body; try { body = JSON.parse(raw); } catch { return Response.json({error:'invalid'}, {status:400}); }
  if(!body || typeof body !== 'object') return Response.json({error:'invalid'}, {status:400});
  const {name,phone,selection='',comment='',language,website=''}=body;
  if ([name,phone,selection,comment,language,website].some(v=>typeof v!=='string')) return Response.json({error:'invalid'}, {status:400});
  if(website) return Response.json({ok:true});
  if(name.trim().length<2||name.length>80||/[\r\n]/.test(name)||!/^\+?[\d\s()\-]{7,25}$/.test(phone)||phone.replace(/\D/g,'').length<7||phone.replace(/\D/g,'').length>15||comment.length>2000||!data.languages.includes(language)) return Response.json({error:'invalid'}, {status:400});
  const service=data.services.find(s=>s.id===selection);
  if(selection&&!service) return Response.json({error:'selection'}, {status:400});
  const chosen=service?service.title[language]:data.ui.choose[language];
  if(!process.env.SMTP_HOST||!process.env.SMTP_USER||!process.env.SMTP_PASS||!process.env.MAIL_TO) return Response.json({error:'configuration'}, {status:503});
  const transport=nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:false,requireTLS:true,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000});
  const result = await transport.sendMail({from:{name:data.brand,address:process.env.SMTP_USER},to:process.env.MAIL_TO,subject:`${data.brand}: заявка / ${language.toUpperCase()}`,text:`Имя: ${name.trim()}\nТелефон: ${phone}\nУслуга: ${chosen}\nЯзык клиента: ${language}\nКомментарий: ${comment.trim()||'—'}`});
  if (!result.accepted?.length) return Response.json({error:'delivery'}, {status:502});
  return Response.json({ok:true});
 } catch { return Response.json({error:'delivery'}, {status:502}); }
}
