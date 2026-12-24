// Vue de face. La droite du patient apparaît à gauche de l’écran.
const gZones=[
 [255,252,'Amygdale droite','À gauche sur cette vue. Repérez la surface amygdalienne ou sa loge entre les piliers.'],
 [485,252,'Amygdale gauche','À droite sur cette vue. Examinez les deux côtés même si un seul porte des plaques.'],
 [370,256,'Paroi postérieure','Au fond, derrière la luette. Repérez la muqueuse entre les amygdales.'],
 [370,172,'Luette','Observez si elle est centrée. Évitez de la toucher pendant le prélèvement.'],
 [370,400,'Langue','La langue peut masquer le fond de la gorge. Évitez le contact avec l’écouvillon.'],
 [312,110,'Voile du palais','Inspectez la symétrie, les pétéchies et les ulcérations. Le voile ne remplace aucune des trois cibles.'],
 [123,246,'Joue et dents','Évitez dents, lèvres, gencives et intérieur des joues.']
]
const gVariants={
 normal:['Repères habituels','Relief régulier des deux côtés.','Paroi rosée, luette centrée.'],
 red:['Rougeur diffuse','Amygdales rouges sans dépôt visible.','Rougeur diffuse, non spécifique.'],
 big:['Volume augmenté','Amygdales augmentées de volume sans plaque nette.','Paroi rouge, voile symétrique.'],
 white:['Exsudats localisés','Quelques plages blanchâtres sur les amygdales gonflées.','Muqueuse rouge. La luette reste centrée.'],
 dense:['Exsudats étendus','Amygdales volumineuses. Exsudat bilatéral étendu.','Le dépôt ne permet pas de distinguer virus et bactérie.'],
 dots:['Pétéchies palatines','Les amygdales sont rouges et gonflées.','Petits points rouges sur le voile. Distinguez-les de pétéchies sur la peau.'],
 scarlet:['Langue framboisée','Amygdales enflammées et exsudatives.','Papilles linguales saillantes. Cherchez aussi une éruption granuleuse sur le tronc.'],
 sores:['Ulcérations','Pas d’exsudat diffus.','Petites lésions à halo rouge sur les piliers et le voile.'],
 stone:['Bouchon amygdalien','Petit foyer blanc limité à une crypte.','Muqueuse sans rougeur diffuse, luette centrée.'],
 yeast:['Plaques buccales','Pas d’enflure marquée des amygdales.','Les plaques débordent sur la langue et les joues.'],
 asym:['Asymétrie marquée','Voussure unilatérale du voile.','Luette déviée. Interrompre le geste et orienter en urgence.']
}
function gResolve(x,y,type){
 const r=type==='dense'?1.36:['big','white','scarlet','dots'].includes(type)?1.15:.92
 const inside=(i,w,h)=>((x-gZones[i][0])/w)**2+((y-gZones[i][1])/h)**2<=1
 if(inside(3,23,49))return 3
 if(y>=323||y>=310&&x>210&&x<530)return 4
 if(y<158&&x>189&&x<551)return 5
 if(inside(0,33*r,56*r))return 0
 if(inside(1,33*r,56*r))return 1
 if(x>307&&x<433&&y<309&&y>182)return 2
 if(y<196&&x>200&&x<540)return 5
 return 6
}
function gMouth(type='normal'){
 const thick=['big','white','dense','dots','scarlet'].includes(type),red=thick||['red','sores','asym'].includes(type)
 const palate=red?'#e47a77':'#e89b91',tone=red?'#ab253e':'#be5865',size=type==='dense'?1.42:thick?1.15:.9
 let seed=8273
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const film=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s}) rotate(${rand()*90})" fill="url(#gF)" d="M-11 -2Q-14 -9 -7 -8Q1 -14 5 -8Q13 -10 10 -2Q14 4 7 6Q6 11 -2 9Q-9 14 -9 5Q-15 4 -11 -2Z"/>`
 function tonsil(i){
  let n=type==='dense'?13:type==='white'?5:type==='scarlet'?3:0
  return `<g transform="translate(${i?485:255} 252) scale(${i?-size:size} ${size})">
  <path d="M-20 -55Q-55 -15 -30 50Q-14 84 12 60Q38 37 34 -4Q31 -40 11 -57Q-8 -68 -20 -55" fill="url(#gTonsil)" stroke="#571020" stroke-width="2"/>
  ${rep(19,()=>{let x=rand()*39-21,y=rand()*86-42;return `<ellipse cx="${x}" cy="${y}" rx="${5+rand()*9}" ry="${6+rand()*9}" fill="url(#gLobe)" opacity=".42"/><path d="M${x} ${y}q-5 5 -1 8" stroke="#620e25" opacity=".46" stroke-width="2.2" fill="none"/>`})}
  ${rep(n,j=>film(Math.sin(j*2.5+i)*13,-38+j*77/(n-1)+rand()*4,type==='dense'?.74+rand()*.75:.49+rand()*.55))}
  ${type==='stone'&&!i?film(5,-5,.85):''}</g>`
 }
 const teeth=rep(8,i=>`<path transform="translate(${349-i*43} ${84+i*i*2.8}) rotate(${-i*7})" d="M-24 -55Q-24 -4 -18 2Q-4 9 16 3Q22 1 22 -49Z" fill="url(#gTooth)" stroke="#b09481" stroke-width="1.6"/>`)
 const mirror='<g transform="translate(740 0) scale(-1 1)">'
 const pillars=`<path d="M128 155 Q174 279 219 349 L251 326 C207 279 197 169 311 157 Q237 99 128 155" fill="url(#gCheek)"/>
 <path d="M298 337Q341 216 287 171Q253 136 241 145Q328 178 276 338Z" fill="url(#gArch)"/>
 <path d="M235 331Q156 207 245 156Q273 142 331 154Q254 162 232 209Q216 259 251 327Z" fill="url(#gArch)"/>
 <path d="M233 302Q171 184 262 165" stroke="#ffdad0" opacity=".44" stroke-width="5" stroke-linecap="round" fill="none"/>`
 const vessels=rep(23,()=>{
  let x=300+rand()*132,y=200+rand()*108
  return `<path d="M${x} ${y}q-9 12 0 17t-4 15" fill="none" stroke="#640622" stroke-width="1" opacity=".33"/><ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="url(#gLobe)" opacity=".28"/>`
 })
 const grad=(id,a,b,c,lin=false)=>{const tag=lin?'linearGradient':'radialGradient'
 return `<${tag} id="g${id}" ${lin?'x2="0%" y2="100%"':'cx="49%" cy="39%" r="60%"'}><stop stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></${tag}>`}
 const opening='M40 260C65 160 179 48 323 54Q370 59 417 54C562 48 675 160 700 260C641 364 535 444 370 446C205 444 99 364 40 260Z'
 return `<svg class="gOral" role="img" aria-label="Schéma interactif de la gorge, vue de face" viewBox="0 0 740 508" xmlns="http://www.w3.org/2000/svg">
 <defs>
 ${grad('Lip','#f2a79b','#c36865','#862f44')+grad('Cheek',palate,tone,'#530e24')+grad('Wall',red?'#d05755':'#db827b',tone,'#600d27')+grad('Palate','#faaf99',palate,tone)+grad('Tooth','#ad816e','#eacfb4','#fff9e5',true)+grad('TongueColor',type==='scarlet'?'#b72e40':'#9e3349',type==='scarlet'?'#fa585e':'#ef9693','#9e354f',true)+grad('Arch','#ffaf98',palate,tone)+grad('Tonsil',red?'#e86157':'#ed948c',tone,'#6c172e')+grad('Lobe','#ffb397',tone,'#7a2038')+grad('F','#fffde4','#f9e9c0','#d9b682')+grad('Swab','#e4e1d6','#adb7ba','#678396',true)+grad('Cotton','#fffefa','#faf9e7','#aebac1')+grad('Wood','#fdedcb','#ddb883','#b58050',true)}
 <radialGradient id="gLight" gradientUnits="userSpaceOnUse" cx="370" cy="245" r="348"><stop stop-color="#fff" stop-opacity=".04"/><stop offset=".55" stop-color="#3b0920" stop-opacity=".04"/><stop offset="1" stop-color="#1c0a18" stop-opacity=".45"/></radialGradient>
 <clipPath id="gClip"><path d="${opening}"/></clipPath>
 <clipPath id="gTongueClip"><path d="M61 446Q92 344 248 314C299 300 340 320 370 324C400 320 441 300 492 314Q648 344 679 446L690 553H45Z"/></clipPath>
 </defs>
 <path d="M25 263C46 144 211 -3 321 15L370 23L419 15C529 -3 694 144 715 263C673 360 570 490 370 490C170 490 67 360 25 263Z" fill="url(#gLip)" stroke="#84354a" stroke-width="2"/>
 <path d="M208 435Q370 504 532 435" fill="none" stroke="#ffc2b3" opacity=".48" stroke-width="7" stroke-linecap="round"/>
 <g clip-path="url(#gClip)">
 <rect width="740" height="508" fill="url(#gCheek)"/>
 <ellipse cx="370" cy="246" rx="211" ry="170" fill="#410c21"/>
 <path d="M250 183Q370 97 490 183L483 335Q370 386 257 335Z" fill="url(#gWall)"/>${vessels}
 ${pillars+mirror+pillars}</g>${tonsil(0)+tonsil(1)}
 <g id="gSoft">
 <path d="M127 188Q225 111 320 165C341 176 348 180 351 201C354 230 383 232 388 201C392 180 399 176 420 165Q515 111 613 188L561 25H180Z" fill="url(#gPalate)"/>
 <path d="M344 151C361 164 346 204 365 217Q392 227 388 177Q389 163 397 151" fill="url(#gArch)"/>
 <path d="M367 185q-3 17 4 20" fill="none" stroke="#ffe1cc" opacity=".64" stroke-width="5" stroke-linecap="round"/>
 <path d="M370 50Q366 96 370 128" fill="none" stroke="#9f4345" opacity=".25" stroke-width="3"/>
 ${type==='dots'||type==='scarlet'?rep(22,()=>`<circle cx="${rand()*207+263}" cy="${rand()*47+99}" r="${rand()*2.1+1.9}" fill="#861436" opacity=".86"/>`):''}
 ${type==='sores'?[[266,149],[287,118],[319,152],[458,127],[486,155],[500,187]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="8" fill="#ffdad0" stroke="#af0f30" stroke-width="4"/>`).join(''):''}</g>
 ${type==='asym'?'<path d="M160 135Q247 59 348 146C405 182 396 265 309 273C275 272 231 252 171 264Z" fill="url(#gTonsil)"/>':''}
 ${teeth+mirror+teeth}</g>
 ${type==='yeast'?film(145,231,2.1)+film(113,250,1.2)+film(580,259,1.9):''}
 <g id="gTongue"><g clip-path="url(#gTongueClip)">
 <rect x="0" y="290" width="740" height="295" fill="url(#gTongueColor)"/>
 ${rep(250,()=>`<circle cx="${108+rand()*524}" cy="${315+rand()*170}" r="${rand()*2.2+.6}" fill="#fff2df" opacity=".24"/>`)}
 ${type==='scarlet'?rep(90,()=>`<circle cx="${160+rand()*420}" cy="${315+rand()*150}" r="4.1" fill="#ba1731" stroke="#ff938a" stroke-width="1.2"/>`):''}
 ${type==='yeast'?rep(24,()=>film(210+rand()*312,334+rand()*88,1+rand())):''}
 <path d="M367 327Q360 352 371 389Q374 423 365 465" stroke="#80233e" opacity=".2" fill="none" stroke-width="4"/>
 <path d="M188 393Q239 343 324 361M550 397Q479 345 422 363" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".18" fill="none"/>
 </g></g>
 <rect width="740" height="508" fill="url(#gLight)" id="gLamp"/>
 </g>
 <g id="gBlade"><g transform="rotate(35 316 409)"><rect x="272" y="365" width="83" height="300" rx="33" fill="url(#gWood)" stroke="#99643b" stroke-width="3"/><path d="M293 387v200M315 407v188M337 389v176" stroke="#8a6543" opacity=".25" stroke-width="1.8"/></g></g>
 <g id="gPins"></g>
 <g id="gStick" transform="translate(564 351)" visibility="hidden"><g id="gAngle" transform="rotate(41)"><g id="gRub">
 <path d="M12 6L690 18" stroke="#120b21" opacity=".18" stroke-width="16" stroke-linecap="round"/>
 <path d="M9 -4L674 -10L674 10L9 4Z" fill="url(#gSwab)" stroke="#80919e" stroke-width=".7"/>
 <path d="M27 -2L688 -6.2" stroke="#fff" stroke-width="2"/>
 <path d="M-13 0C-13 -11 -4 -12 11 -10L33 -7Q43 0 33 7L11 10C-4 12 -13 11 -13 0" fill="url(#gCotton)" stroke="#bec8c9" stroke-width="1.3"/></g></g></g>
 </svg>`
}
