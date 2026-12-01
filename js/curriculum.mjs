// Introductory uncontracted Unified English Braille (UEB), six-dot cells.
// Dot order: left 1,2,3; right 4,5,6. References: ICEB and BANA (README).
export const mask = dots => [...dots].reduce((n,d) => n | (1 << (Number(d)-1)),0);
export const dots = n => Array.from({length:6},(_,i)=>i+1).filter(d=>n & (1<<(d-1)));
export const unicode = cells => cells.map(n=>String.fromCodePoint(0x2800+n)).join('');
const alphabet = ['1','12','14','145','15','124','1245','125','24','245','13','123','134','1345','135','1234','12345','1235','234','2345','136','1236','2456','1346','13456','1356'];
export const letters = Object.fromEntries([... 'abcdefghijklmnopqrstuvwxyz'].map((c,i)=>[c,mask(alphabet[i])]));
export const NUMBER=mask('3456'), CAPITAL=mask('6');
const punctuation={',':mask('2'),'.':mask('256'),'!':mask('235'),'?':mask('236'),';':mask('23'),':':mask('25'),"'":mask('3'),'-':mask('36')};
export function encode(text) {
  const result=[]; let numeric=false;
  for(const c of text) {
    if(/^\d$/.test(c)) {if(!numeric) result.push(NUMBER); numeric=true; result.push(letters['jabcdefghi'[Number(c)]]);continue;}
    if(numeric && /^[a-j]$/.test(c)) result.push(mask('56'));
    numeric=false;
    if(c===' ') result.push(0);
    else if(/^[A-Z]$/.test(c)) result.push(CAPITAL,letters[c.toLowerCase()]);
    else if(Object.hasOwn(letters,c)) result.push(letters[c]);
    else if(Object.hasOwn(punctuation,c)) result.push(punctuation[c]);
    else throw Error('Unsupported curriculum character: '+c);
  }
  return result;
}
const item=(id,text,cells=encode(text),label=text)=>({id,text,cells,label});
const chars=s=>[...s].map(c=>item('letter-'+c,c));
const words=s=>s.split(' ').map(w=>item('word-'+w,w));
const numbers=s=>s.split(' ').map(w=>item('number-'+w,w));
const capitals=s=>s.split(' ').map(w=>item('capital-'+w,w));
// Punctuation taught as patterns in context; no claim that every standalone
// punctuation sign is unambiguous in contracted UEB.
const marks=[['comma',','],['period','.'],['exclamation','!'],['question','?'],['semicolon',';'],['colon',':'],['apostrophe',"'"],['hyphen','-']].map(([name,c])=>item('mark-'+name,c,[punctuation[c]],name+' ('+c+')'));
export const lessons=[
  {id:'letters-aj',title:'Letters a–j',note:'Start with the top four dots: 1, 2, 4 and 5.',items:chars('abcdefghij')},
  {id:'letters-kt',title:'Letters k–t',note:'Add dot 3 to the patterns for a–j.',items:chars('klmnopqrst')},
  {id:'letters-uz',title:'Letters u–z',note:'Five use dot 6 as well as dot 3. The letter w is the exception.',items:chars('uvwxyz')},
  {id:'capitals',title:'Capital letters',note:'Dot 6 before a letter indicates a capital. These words use one initial capital.',items:capitals('Cat Dog Sun Map Book Bird Rain Star')},
  {id:'numbers',title:'Numbers',note:'Dots 3, 4, 5 and 6 introduce a number. The patterns for a–j become 1–0; one indicator starts a whole number.',items:numbers('1 2 3 4 5 6 7 8 9 0 12 20 105')},
  {id:'punctuation',title:'Punctuation',note:'Learn the dot patterns of common punctuation in uncontracted text. Some signs have other meanings in different contexts.',items:marks},
  {id:'words',title:'Words',note:'Read and write one cell per lowercase letter, without contractions.',items:words('cat dog sun map book moon star bird tree rain')},
  {id:'phrases',title:'Short phrases',note:'Use a blank cell for a space. Read these as uncontracted English.',items:['a cat','the sun','my book','a dog','a star','a map'].map(t=>item('phrase-'+t.replace(' ','-'),t))}
];
export const allItems=lessons.flatMap(l=>l.items);
export const describe=cells=>cells.map((n,i)=>`Cell ${i+1}: ${n?'dots '+dots(n).join(', '):'blank'}`).join('; ');
export function shuffle(a,rng=Math.random){const out=[...a];for(let i=out.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
export function roundFor(items){return shuffle(items.flatMap(item=>[{item,kind:'read'},{item,kind:'write'}]));}
export function reviewFor(items,stats,limit=10){const ranked=shuffle(items).sort((a,b)=>{const score=i=>{let s=stats[i.id];return !s?2: (s.attempts-s.correct)/Math.max(1,s.attempts)+1/(1+s.attempts);};return score(b)-score(a);});return roundFor(ranked.slice(0,limit));}
export function choices(item,items){return shuffle([item,...shuffle(items.filter(x=>x.id!==item.id && x.text!==item.text && unicode(x.cells)!==unicode(item.cells))).slice(0,3)]);}
export function equalCells(a,b){return a.length===b.length&&a.every((v,i)=>v===b[i]);}
