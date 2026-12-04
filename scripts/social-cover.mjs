import fs from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
const font=(family,weight,style='normal')=>fs.readFileSync('node_modules/@fontsource/'+family+'/files/'+family+'-latin-'+weight+'-'+style+'.woff');
const fonts=[
{name:'Homemade Apple',data:font('homemade-apple',400),weight:400,style:'normal'},
{name:'Cormorant Garamond',data:font('cormorant-garamond',600),weight:600,style:'normal'},
{name:'Cormorant Garamond',data:font('cormorant-garamond',500,'italic'),weight:500,style:'italic'},
{name:'DM Sans',data:font('dm-sans',400),weight:400,style:'normal'}];
const burgundy='#781e24',cream='#faf6ef';
const el=(type,style,children)=>({type,props:{style,children}});
const div=(style,children)=>el('div',{display:'flex',...style},children);
const label={fontFamily:'DM Sans',fontSize:17,letterSpacing:3};
const cover=div({width:1200,height:627,background:cream,color:burgundy,flexDirection:'column',padding:'42px 64px 36px',alignItems:'center',justifyContent:'space-between'},[
div({width:'100%',justifyContent:'space-between',...label},[el('span',{},'NEW YORK, NY'),el('span',{},'EST. 2026')]),
div({width:'100%',justifyContent:'center',fontFamily:'Homemade Apple',fontSize:55,letterSpacing:1,paddingTop:24,paddingBottom:10},"I Couldn't Help But Focus"),
div({fontFamily:'Cormorant Garamond',fontWeight:600,fontSize:38},'An SATC-inspired Pomodoro timer'),
div({width:'100%',flexDirection:'column',alignItems:'center',gap:3},[div({width:'100%',height:2,background:burgundy},''),div({width:'100%',height:2,background:burgundy},'')]),
div({fontFamily:'Cormorant Garamond',fontWeight:500,fontStyle:'italic',fontSize:37},'Achieve flow state in a New York minute.'),
div({width:'100%',height:1,background:'#b98e8d'},''),
div(label,'THE NEW YORK EDITION')
]);
const svg=await satori(cover,{width:1200,height:627,fonts});
const png=new Resvg(svg).render().asPng();
fs.writeFileSync('social-cover.png',png);
console.log('Generated social-cover.png: 1200 x 627');
