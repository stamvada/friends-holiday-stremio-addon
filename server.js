const http=require('http');
const eps=[[1,10,'The One with the Monkey'],[2,9,"The One with Phoebe's Dad"],[3,10,'The One Where Rachel Quits'],[4,10,'The One with the Girl from Poughkeepsie'],[5,10,'The One with the Inappropriate Sister'],[6,10,'The One with the Routine'],[7,9,'The One with All the Candy'],[7,10,'The One with the Holiday Armadillo'],[8,11,"The One with Ross's Step Forward"],[9,10,'The One with Christmas in Tulsa']];
const videos=eps.map(([s,e,t])=>({id:`tt0108778:${s}:${e}`,title:t,season:s,episode:e,released:new Date(1993+s,11,15).toISOString()}));
const manifest={id:'community.friends.holiday',version:'1.0.0',name:'Friends Holiday Episodes',description:'Catalog of Friends Christmas and holiday episodes. Metadata only, no streams.',resources:['catalog','meta'],types:['series'],catalogs:[{type:'series',id:'friends-holiday',name:'Friends Holiday Episodes'}],idPrefixes:['tt0108778']};
http.createServer((req,res)=>{res.setHeader('Access-Control-Allow-Origin','*');res.setHeader('Content-Type','application/json');
 if(req.url==='/manifest.json')return res.end(JSON.stringify(manifest));
 if(req.url.startsWith('/catalog/'))return res.end(JSON.stringify({metas:[{id:'tt0108778',type:'series',name:'Friends: Holiday Episodes',description:'10 Christmas/holiday episodes in order',videos}]}));
 if(req.url.startsWith('/meta/'))return res.end(JSON.stringify({meta:{id:'tt0108778',type:'series',name:'Friends: Holiday Episodes',videos}}));
 res.statusCode=404;res.end('{}')}).listen(process.env.PORT||7000);
