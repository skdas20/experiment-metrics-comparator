const numeric=/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;
function parse(input,label){
 const values=new Map();
 for(const [i,line] of input.split(/\r?\n/).entries()){
  if(!line.trim())continue;
  const [id,raw,...extra]=line.split('|').map((v)=>v.trim());
  const value=Number(raw);
  if(!/^[a-zA-Z0-9_.-]{1,60}$/.test(id)||!numeric.test(raw)||!Number.isFinite(value)||Math.abs(value)>1e12||extra.length||values.has(id)) throw new Error(`${label} line ${i+1}: use a unique ID and finite score up to 1e12 in magnitude.`);
  values.set(id,value);
 }
 return values;
}
const mean=(values)=>values.reduce((total,value)=>total+value,0)/values.length;
const median=(values)=>{
 const sorted=[...values].sort((a,b)=>a-b);
 const mid=Math.floor(sorted.length/2);
 return sorted.length%2 ? sorted[mid] : (sorted[mid-1]+sorted[mid])/2;
};
const signed=(value)=>(value>0?'+':'')+value.toFixed(4);
export function analyze([before,after]) {
 const baseline=parse(before,'Baseline');
 const candidate=parse(after,'Candidate');
 if(!baseline.size||baseline.size!==candidate.size||[...baseline.keys()].some((id)=>!candidate.has(id))) throw new Error('Both lists must contain the same non-empty set of IDs.');
 const pairs=[...baseline.entries()].map(([id,value])=>({id,delta:candidate.get(id)-value}));
 const diffs=pairs.map((item)=>item.delta);
 return ['# Paired score comparison','',`Pairs: ${pairs.length}`,`Baseline mean: ${mean([...baseline.values()]).toFixed(4)}`,
 `Candidate mean: ${mean([...candidate.values()]).toFixed(4)}`,`Mean paired change: ${signed(mean(diffs))}`,`Median paired change: ${signed(median(diffs))}`,'',
 `Increased: ${diffs.filter((d)=>d>0).length}, decreased: ${diffs.filter((d)=>d<0).length}, unchanged: ${diffs.filter((d)=>d===0).length}`,'',
 ...pairs.map(({id,delta})=>`- \`${id}\`: ${signed(delta)}`),''].join('\n');
}
