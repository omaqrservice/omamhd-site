// Fabrique un PDF A4 avec 4 cartes de table par page, sans aucun outil extérieur.
function carteTable(g,x,y,w,h,r,t,lien,logo){
 g.fillStyle='#fff';g.fillRect(x,y,w,h);g.strokeStyle='#c9cdc2';g.lineWidth=2;g.setLineDash([12,10]);g.strokeRect(x,y,w,h);g.setLineDash([]);
 g.textAlign='center';g.fillStyle='#141712';const cx=x+w/2;let s=46;const f=(n,p=800)=>g.font=p+' '+n+'px Manrope,sans-serif';
 let ny=y+84;if(logo){const c=Math.min(90/logo.width,90/logo.height);g.drawImage(logo,cx-logo.width*c/2,y+30,logo.width*c,logo.height*c);ny=y+168}
 f(s);while(g.measureText(r.nom).width>w-80&&s>18)f(--s);g.fillText(r.nom,cx,ny);
 const q=qrcode(0,'M');q.addData(lien);q.make();const n=q.getModuleCount(),m=Math.floor(390/n),c=m*n,qx=Math.round(cx-c/2),qy=Math.round(ny+78);
 g.fillStyle=r.couleur;const k=4*m+16;g.beginPath();g.roundRect(qx-k,qy+12-k,c+2*k,c+2*k,30);g.fill();g.fillStyle='#fff';g.fillRect(qx-4*m,qy+12-4*m,c+8*m,c+8*m);g.fillStyle='#000';
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(q.isDark(i,j))g.fillRect(qx+j*m,qy+12+i*m,m,m);
 g.fillStyle='#141712';const b=qy+c+12;f(62);g.fillText('Table '+t.num,cx,b+136);f(28,700);g.fillText('Scannez pour voir le menu',cx,b+180);g.fillText('et commander',cx,b+216)}
async function pdfTables(r,tables,lien){
 await document.fonts.load('800 40px Manrope');let logo=null;if(img(r.logo)){logo=new Image;logo.src=r.logo;try{await logo.decode()}catch(e){logo=null}}
 const W=1240,H=1754,imgs=[];
 for(let i=0;i<tables.length;i+=4){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,W,H);tables.slice(i,i+4).forEach((t,k)=>carteTable(g,30+(k%2)*590,34+(k>>1)*843,590,843,r,t,lien(t),logo));const b=await new Promise(o=>c.toBlob(o,'image/jpeg',.92));imgs.push(new Uint8Array(await b.arrayBuffer()));c.width=0}
 const E=new TextEncoder,o=[],pos=[];let L=0;const add=x=>{const u=typeof x==='string'?E.encode(x):x;o.push(u);L+=u.length},ob=(n,d,s)=>{pos[n]=L;add(n+' 0 obj\n'+d);if(s){add('\nstream\n');add(s);add('\nendstream')}add('\nendobj\n')};
 add('%PDF-1.4\n');ob(1,'<</Type/Catalog/Pages 2 0 R>>');ob(2,`<</Type/Pages/Count ${imgs.length}/Kids[${imgs.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
 imgs.forEach((u,i)=>{const n=3+i*3,t=E.encode('q 595.28 0 0 841.89 0 0 cm /I Do Q');ob(n,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Contents ${n+1} 0 R/Resources<</XObject<</I ${n+2} 0 R>>>>>>`);ob(n+1,`<</Length ${t.length}>>`,t);ob(n+2,`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>`,u)});
 const x=L,n=3+imgs.length*3;add(`xref\n0 ${n}\n0000000000 65535 f \n`+pos.slice(1).map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
 return new Blob(o,{type:'application/pdf'})}
