const {spawn} = require('node:child_process');
const args=process.argv.slice(2);
const index=args.indexOf('--port');
const child=spawn(process.execPath,[require.resolve('next/dist/bin/next'),'dev','--hostname','0.0.0.0','--port',index>=0?args[index+1]:(process.env.PORT||'3000')],{stdio:'inherit'});
child.on('exit',code=>process.exit(code??0));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>child.kill(signal));
