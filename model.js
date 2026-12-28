// Domain logic independent of the UI; one result per course + module.
export const key=(c,m)=>c.code+':'+m.code;
export const passed=g=>['G','3','4','5','P'].includes(g);
export const credits=(course,results)=>Math.min(course.hp,course.modules.reduce((n,m)=>n+(passed(results[key(course,m)])?m.hp:0),0));
export const status=(c,s)=>c.modules.some(m=>m.hp>0)&&credits(c,s.results)>=c.hp?'Klar':s.started[c.code]||c.modules.some(m=>s.results[key(c,m)])?'Pågående':'Ej påbörjad';
export const sum=(courses,s)=>courses.filter(c=>c.kind!=='F').reduce((n,c)=>n+credits(c,s.results),0);
export const average=(courses,results)=>{let n=0,d=0;for(const c of courses)for(const m of c.modules){let g=results[key(c,m)];if(m.scale==='U345'&&['3','4','5'].includes(g)&&m.hp>0){n+=Number(g)*m.hp;d+=m.hp}}return d?n/d:null};
export const percent=(n,target)=>Math.min(100,Math.max(0,100*n/target));
