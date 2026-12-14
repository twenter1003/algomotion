import{n as e,t}from"./index-B4U-RgwS.js";import{o as n,r,t as i}from"./layout-DFaYBMY_.js";import{a,c as o,i as s,l as c,r as l}from"./shared-CL29HWIp.js";import{t as u}from"./lane-BzDhdR3X.js";var d=2,f=7,p=Math.max(d,14),m=1/0,h=e=>e===m?`∞`:String(e),g=[{tag:`걷기 −1`,next:e=>e-1},{tag:`걷기 +1`,next:e=>e+1},{tag:`순간이동 ×2`,next:e=>2*e}];function _(){let e=new Map,t=new Set([d]),n=[d];for(let r=0;r<n.length;r++){let i=n[r];if(i===f)break;for(let{next:r}of g){let a=r(i);a<0||a>p||t.has(a)||(t.add(a),e.set(a,i),n.push(a))}}let r=[f];for(let t=e.get(f);t!==void 0;t=e.get(t))r.unshift(t);return r}var v=_(),y={python:`from collections import deque

def solution(n, k):
    # 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
    limit = max(n, 2 * k)
    dist = [-1] * (limit + 1)  # dist[x] = x에 처음 닿는 시간 (-1이면 아직)
    dist[n] = 0
    queue = deque([n])

    while queue:
        x = queue.popleft()
        if x == k:
            return dist[x]  # 동생 위치를 처음 꺼낸 순간이 가장 빠른 시간

        for nx in (x - 1, x + 1, 2 * x):  # 걷기 -1, 걷기 +1, 순간이동
            if 0 <= nx <= limit and dist[nx] == -1:
                dist[nx] = dist[x] + 1
                queue.append(nx)

    return -1`,javascript:`function solution(n, k) {
  // 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
  const limit = Math.max(n, 2 * k);
  const dist = Array(limit + 1).fill(-1); // dist[x] = x에 처음 닿는 시간 (-1이면 아직)
  dist[n] = 0;
  const queue = [n];
  let head = 0;

  while (head < queue.length) {
    const x = queue[head++];
    if (x === k) return dist[x]; // 동생 위치를 처음 꺼낸 순간이 가장 빠른 시간

    for (const nx of [x - 1, x + 1, 2 * x]) { // 걷기 -1, 걷기 +1, 순간이동
      if (nx >= 0 && nx <= limit && dist[nx] === -1) {
        dist[nx] = dist[x] + 1;
        queue.push(nx);
      }
    }
  }

  return -1;
}`},b={start:s(y,[`limit = max`,`dist[n] = 0`,`queue = deque([n])`],[`const limit = Math.max`,`dist[n] = 0`,`const queue = [n]`]),pop:s(y,[`x = queue.popleft()`],[`const x = queue[head++]`]),look:s(y,[`for nx in`,`if 0 <= nx <= limit`],[`for (const nx of`,`if (nx >= 0`]),mark:s(y,[`for nx in`,`if 0 <= nx <= limit`,`dist[nx] = dist[x] + 1`],[`for (const nx of`,`if (nx >= 0`,`dist[nx] = dist[x] + 1`]),push:s(y,[`queue.append(nx)`],[`queue.push(nx)`]),next:s(y,[`while queue`],[`while (head < queue.length)`]),goal:s(y,[`if x == k`,`return dist[x]`],[`if (x === k)`])},x={python:`def solution(n, k):
    # 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
    limit = max(n, 2 * k)
    INF = float('inf')
    t = [INF] * (limit + 1)  # t[x] = x에 지금까지 알아낸 가장 빠른 시간
    t[n] = 0

    changed = True
    while changed:  # 한 바퀴를 돌아도 안 바뀔 때까지 되풀이
        changed = False
        for x in range(limit + 1):  # 왼쪽 → 오른쪽: 앞으로 가는 이동(+1, 2배)
            if t[x] == INF:
                continue
            for nx in (x + 1, 2 * x):
                if nx <= limit and t[x] + 1 < t[nx]:
                    t[nx] = t[x] + 1
                    changed = True
        for x in range(limit, 0, -1):  # 오른쪽 → 왼쪽: 뒤로 걷기(-1)
            if t[x] != INF and t[x] + 1 < t[x - 1]:
                t[x - 1] = t[x] + 1
                changed = True

    return t[k]`,javascript:`function solution(n, k) {
  // 동생을 지나쳐 가도 2k보다 먼 곳은 소용없어서 그 밖은 보지 않습니다
  const limit = Math.max(n, 2 * k);
  const t = Array(limit + 1).fill(Infinity); // t[x] = x에 지금까지 알아낸 가장 빠른 시간
  t[n] = 0;

  let changed = true;
  while (changed) { // 한 바퀴를 돌아도 안 바뀔 때까지 되풀이
    changed = false;
    for (let x = 0; x <= limit; x++) { // 왼쪽 → 오른쪽: 앞으로 가는 이동(+1, 2배)
      if (t[x] === Infinity) continue;
      for (const nx of [x + 1, 2 * x]) {
        if (nx <= limit && t[x] + 1 < t[nx]) {
          t[nx] = t[x] + 1;
          changed = true;
        }
      }
    }
    for (let x = limit; x >= 1; x--) { // 오른쪽 → 왼쪽: 뒤로 걷기(-1)
      if (t[x] !== Infinity && t[x] + 1 < t[x - 1]) {
        t[x - 1] = t[x] + 1;
        changed = true;
      }
    }
  }

  return t[k];
}`},S={start:s(x,[`limit = max`,`t = [INF]`,`t[n] = 0`],[`const limit = Math.max`,`const t = Array`,`t[n] = 0`]),loop:s(x,[`while changed`,`changed = False`],[`while (changed)`,`changed = false`]),fwd:s(x,[`for x in range(limit + 1)`,`for nx in (x + 1, 2 * x)`,`t[nx] = t[x] + 1`],[`for (let x = 0; x <= limit; x++)`,`for (const nx of [x + 1, 2 * x])`,`t[nx] = t[x] + 1`]),bwd:s(x,[`for x in range(limit, 0, -1)`,`t[x - 1] = t[x] + 1`],[`for (let x = limit; x >= 1; x--)`,`t[x - 1] = t[x] + 1`]),done:s(x,[`while changed`,`return t[k]`],[`while (changed)`,`return t[k]`])},C={python:`# 주의: 순간이동부터 하다가 걸어서 먼저 가는 길을 놓쳐 오답이 나는 풀이입니다
def solution(n, k):
    x = n
    seconds = 0
    while 0 < x and 2 * x <= k:  # 동생을 넘지 않는 한 순간이동부터
        x *= 2
        seconds += 1
    return seconds + abs(k - x)  # 남은 거리는 걸어서`,javascript:`// 주의: 순간이동부터 하다가 걸어서 먼저 가는 길을 놓쳐 오답이 나는 풀이입니다
function solution(n, k) {
  let x = n;
  let seconds = 0;
  while (0 < x && 2 * x <= k) { // 동생을 넘지 않는 한 순간이동부터
    x *= 2;
    seconds++;
  }
  return seconds + Math.abs(k - x); // 남은 거리는 걸어서
}`},w={start:s(C,[`x = n`,`seconds = 0`],[`let x = n`,`let seconds = 0`]),jump:s(C,[`while 0 < x and 2 * x <= k`,`x *= 2`,`seconds += 1`],[`while (0 < x && 2 * x <= k)`,`x *= 2`,`seconds++`]),stop:s(C,[`while 0 < x and 2 * x <= k`],[`while (0 < x && 2 * x <= k)`]),walk:s(C,[`return seconds + abs(k - x)`],[`return seconds + Math.abs(k - x)`])},T=6,E=46,D=66,O=44,k=172,A=84,j=606,M=222,N={x:0,y:0,w:j,h:M},P=n({x:T,y:D,w:34,h:O,gap:6}),F={id:`lane`,x:40,y:5,slotW:36,slotH:30,gap:4,max:13},I=e=>`cell:${e}`,L=e=>`cand:${e}`,R=Array.from({length:15},(e,t)=>t),z=e=>({type:`wait`,ms:e}),B=(e,t)=>({type:`set`,id:I(e),patch:t}),V=e=>r(P(e)),H=(e,t)=>({type:`set`,id:e,patch:{text:t}}),U=(e,t)=>{let n=i(P(t),4);return e.has(`ring`)?{type:`set`,id:`ring`,patch:{rect:n}}:{type:`add`,item:{id:`ring`,kind:`ring`,rect:n}}},W=(e,t)=>{let[n,r]=V(e),[i]=V(t);return[[(n+i)/2,110+Math.min(34,12+4*Math.abs(t-e))],[i,r]]},G=e=>[V(e[0]),...e.slice(1).flatMap((t,n)=>W(e[n],t))];function K(e,t,...n){let r=[{id:`lane:label`,kind:`text`,rect:{x:0,y:0,w:34,h:40},text:e},{id:`lane:bg`,kind:`zone`,rect:{x:34,y:0,w:572,h:40}}];e!==`큐`&&r.push({id:`info`,kind:`text`,rect:{x:40,y:0,w:560,h:40},text:``});for(let e of R){let{x:n,w:i}=P(e),a=e===d?`수빈`:e===f?`동생`:void 0;r.push({id:`label:${e}`,kind:`text`,rect:{x:n,y:E,w:i,h:16},tone:`muted`,text:String(e)},{id:I(e),kind:`cell`,rect:P(e),tone:`plain`,...a?{tag:a}:{},...t(e)})}return r.push({id:`path`,kind:`line`,rect:N,tone:`path`,points:[]},...n),{width:j,height:M,items:r}}var q=(e,t)=>{e.do(...o(t.map(e=>B(e,{tone:`path`})))),e.do({type:`trace`,id:`path`,points:G(t)})},J=20,Y=2e3,X=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),Z=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*J-a;e.end-e.start<o&&r.phases[i].actions.push(z(Math.ceil(o-X(e))))});let i=e(r),a=i.phases.at(-1),o=Y-i.total;o>0&&r.phases.at(-1).actions.push(z(a.end-a.start+o-X(a)))}return n},Q={wall:{label:`범위 밖`,tone:`wall`},seen:{label:`방문함`,tone:`visited`},new:{label:`새 위치`,tone:`queued`}},$=(e,t)=>({x:Math.min(470,Math.max(136,V(t)[0]))+(e-1)*94-A/2,y:k,w:A,h:42}),ee=()=>g.map(({tag:e},t)=>({id:L(t),kind:`token`,rect:$(t,d),tone:`muted`,sub:e,text:`?`}));function te(){let e=new c(K(`큐`,()=>({text:``}),...ee())),t=new u(e,F),n=new Map([[d,0]]),r=new Map,i=[d],a=0,s,m=e=>({id:`tok:${e}`,text:String(e)}),h=(e,t=[])=>({work:a,variables:{x:e??`-`,"dist[x]":e===void 0?`-`:n.get(e),"새로 넣은 위치":t.length?t.join(`, `):`없음`,queue:`[${i.join(`, `)}]`}}),_=n=>{t.shift(I(n)),e.do(...o([B(n,{tone:`current`}),U(e,n),...s===void 0?[]:[B(s,{tone:`visited`})],{type:`unfocus`},{type:`clearMarks`}],!0))};for(e.step({title:`수빈이 위치 ${d}를 큐에 넣기`,codeHighlights:b.start,...h(void 0,[d])}),e.phase(`시작`,`수빈이가 있는 위치 ${d}에 0초를 적고 큐에 넣습니다. 볼 위치는 0부터 limit = max(${d}, 2×${f}) = ${p}까지입니다.`),e.do({...B(d,{tone:`queued`,text:`0`}),pop:!0}),t.push(m(d),I(d));i.length;){let c=i.shift(),u=n.get(c);if(a++,c===f){e.step({title:`동생 위치 ${f} 꺼내기 — 가장 빠른 시간 ${u}초`,codeHighlights:b.goal,...h(c),answer:u,isKeyframe:!0}),e.phase(`꺼내기`,`큐 맨 앞에서 동생 위치 ${l(f,`을`,`를`)} 꺼냈습니다.`,b.pop),_(c),e.phase(`도착`,`동생 위치에 처음 닿은 시간 ${l(u,`이`,`가`)} 가장 빠른 시간입니다. 위치를 ${a}번 꺼냈습니다.`);let t=[c];for(let e=r.get(c);e!==void 0;e=r.get(e))t.unshift(e);e.do(...o(g.map((e,t)=>({type:`remove`,id:L(t)})))),q(e,t);break}let d=g.map(({next:e},t)=>({i:t,to:e(c)})),v=[],y=[];for(let{to:e}of d){let t=e<0||e>p?`wall`:n.has(e)?`seen`:`new`;t===`new`&&(n.set(e,u+1),r.set(e,c),i.push(e),y.push(e)),v.push(t)}let x=v.includes(`wall`);e.step({title:y.length?`위치 ${c} 꺼내고 ${y.length}곳 넣기`:`위치 ${c} 꺼내기 — 넣을 곳 없음`,codeHighlights:y.length?b.push:b.next,...h(c,y)}),e.phase(`꺼내기`,`큐 맨 앞에서 ${l(c,`을`,`를`)} 꺼냅니다. 이 위치까지 ${u}초 걸렸습니다.`,b.pop),_(c),e.phase(`살피기`,`${c}에서 1초 뒤 갈 수 있는 세 위치를 하나씩 봅니다. ${x?`0~${p} 밖이거나 `:``}이미 시간이 적힌 위치는 ${y.length?`건너뛰고, 처음 닿는 곳에는 ${u+1}초를 적습니다.`:`건너뜁니다.`}`,y.length?b.mark:b.look);let S=[I(c),`ring`,...g.map((e,t)=>L(t)),...d.filter((e,t)=>v[t]!==`wall`).map(e=>I(e.to))];e.do(...o([{type:`focus`,ids:[...new Set(S)]},...d.map(({i:t,to:n})=>{let r=$(t,c),i=JSON.stringify(e.get(L(t)).rect)!==JSON.stringify(r);return{type:`set`,id:L(t),patch:{...i?{rect:r}:{},tone:`plain`,text:n<0?`−${-n}`:String(n)}}})])),d.forEach(({i:t,to:n},r)=>{let{label:i,tone:a}=Q[v[r]];e.do({type:`arrow`,from:I(c),to:L(t),verdict:v[r],label:i},{type:`set`,id:L(t),patch:{tone:a},together:!0}),v[r]===`new`&&e.do({...B(n,{tone:`queued`,text:String(u+1)}),pop:!0,together:!0})}),e.phase(`넣기`,y.length?`새로 닿은 ${l(y.join(`, `),`을`,`를`)} 큐 뒤에 넣습니다.`:`새로 넣을 위치가 없어 그대로 넘어갑니다.`);for(let e of y)t.push(m(e),I(e));s=c}return Z(e.finish())}function ne(){let e=new c(K(`훑기`,()=>({text:`∞`}))),t=R.map(()=>m),n={count:0},r=[],i=0,a=0,s=(e={})=>({work:n.count,variables:{바퀴:i||`-`,"바뀐 곳":a,"t[k]":h(t[f]),...e}});t[d]=0,e.step({title:`수빈이 위치 ${d}에 0초 적기`,codeHighlights:S.start,...s()}),e.phase(`시작`,`표 t의 모든 칸을 ∞로 두고 수빈이 위치 ${d}에만 0초를 적습니다. 위치는 0부터 limit = max(${d}, 2×${f}) = ${p}까지입니다.`),e.do(...o([B(d,{tone:`visited`,text:`0`}),H(`info`,`t[${d}] = 0, 나머지는 ∞`)]));let u=e=>{let r=[],i=e?R:[...R].reverse().filter(e=>e>=1);for(let a of i)if(t[a]!==m){n.count++;for(let n of e?[a+1,2*a]:[a-1])n<=p&&t[a]+1<t[n]&&(t[n]=t[a]+1,r.includes(n)||r.push(n))}return a=r.length,r},g=!0;for(;g;){i++;let n=0;for(let a of[!0,!1]){let c=u(a);n+=c.length;let d=a?`왼쪽 0에서 오른쪽 14까지`:`오른쪽 ${p}에서 왼쪽 1까지`,m=a?`값이 적힌 위치 x마다 x+1과 2x의 시간을 고칩니다.`:`값이 적힌 위치 x마다 x−1의 시간을 고칩니다.`;e.step({title:`${i}바퀴 · ${a?`오른쪽으로 훑기 (+1, ×2)`:`왼쪽으로 훑기 (−1)`}`,codeHighlights:a?S.fwd:S.bwd,...s({방향:a?`→`:`←`})}),e.phase(`훑기`,`${i}바퀴째, ${d} 훑습니다. ${m} 더 빠른 시간이면 덮어씁니다.`,a?S.fwd:S.bwd),e.do(H(`info`,`${i}바퀴 · ${a?`오른쪽으로 훑기: x+1, 2x를 고칩니다`:`왼쪽으로 훑기: x−1을 고칩니다`}`));let g=c.length<=3?c.map(e=>`${l(e,`은`,`는`)} ${t[e]}초`).join(`, `):``;e.phase(`고치기`,c.length?`이번에 시간이 정해지거나 줄어든 위치는 ${c.length}곳입니다(노랑)${g?`: ${g}`:``}. 위치 ${f}의 시간은 ${h(t[f])}초입니다.`:`바뀐 위치가 없습니다. 위치 ${f}의 시간은 ${h(t[f])}초 그대로입니다.`),e.do(...o([...r.filter(e=>!c.includes(e)).map(e=>B(e,{tone:`visited`})),...c.map(e=>({...B(e,{tone:`current`,text:h(t[e])}),pop:!0}))])),r=c}g=n>0}let _=[f];for(let e=f;e!==d;){let n=[e-1,e%2==0?e/2:-1,e+1].find(n=>n>=0&&n<=p&&t[n]===t[e]-1);_.unshift(n),e=n}return e.step({title:`${t[f]}초 — 바뀐 곳이 없어 끝`,codeHighlights:S.done,...s({방향:`-`}),answer:t[f],isKeyframe:!0}),e.phase(`정답`,`${i}바퀴째에는 앞뒤 훑기 모두 바뀐 곳이 없어 멈춥니다. 동생 위치의 시간 ${h(t[f])}초가 답입니다. 위치를 ${n.count}번 살폈습니다.`),e.do(H(`info`,`바뀐 곳이 없어 끝 — t[${f}] = ${t[f]}`)),q(e,_),Z(e.finish())}function re(){let e=new c(K(`횟수`,()=>({text:``}),{id:`trail`,kind:`line`,rect:N,tone:`trail`,points:[]})),t=d,n=0,r=d,i=0,s=0,u=0,p=1,m=[d],h=()=>H(`info`,`순간이동 ${s}번 · 걷기 ${u}번 = ${i}초`),g=()=>({work:p,variables:{x:t,seconds:n,"|k - x|":Math.abs(f-t),"걸린 시간":i}}),_=t=>{let n=m.at(-1);m.push(t),e.do(...o([B(n,{tone:`trail`}),B(t,{tone:`current`,text:String(i)}),U(e,t),{type:`set`,id:`trail`,patch:{points:G(m)}},h()],!0))};for(e.step({title:`수빈이 위치 ${d}에서 시작`,codeHighlights:w.start,...g()}),e.phase(`시작`,`수빈이는 위치 ${d}, 동생은 위치 ${f}에 있습니다. 순간이동부터 하는 풀이로 시작합니다.`),e.do(...o([B(d,{tone:`current`,text:`0`}),U(e,d),h()],!0));t>0&&2*t<=f;){let o=t;[t,n,r,i,s]=[2*t,n+1,2*t,i+1,s+1],p++,e.step({title:`순간이동 ${o} → ${t}`,codeHighlights:w.jump,...g()}),e.phase(`시도`,`${o}×2 = ${l(t,`은`,`는`)} 동생 위치 ${f}을 넘지 않습니다. 걷기 전에 순간이동부터 합니다.`),e.do({type:`arrow`,from:I(o),to:I(t),verdict:`good`,label:`순간이동`}),e.phase(`이동`,`${a(t)} 순간이동했습니다. ${i}초가 지났습니다.`),e.do({type:`clearMarks`}),_(t)}let y=f-t;for(e.step({title:`${t}에서 순간이동 멈춤`,codeHighlights:w.stop,...g()}),e.phase(`멈춤`,`${t}×2 = ${l(2*t,`은`,`는`)} 동생 위치 ${f}을 넘으므로 순간이동을 멈춥니다. 남은 거리 ${y}은 걸어서 갑니다.`),e.do({type:`arrow`,from:I(t),to:I(2*t),verdict:`bad`,label:`${f} 넘음`});r<f;)r++,i++,u++,p++,e.step({title:`걷기 ${r-1} → ${r}`,codeHighlights:w.walk,...g()}),e.phase(`걷기`,`한 칸 걸어서 ${a(r)} 갑니다. ${i}초가 지났습니다. 동생까지 ${f-r}칸 남았습니다.`),e.do({type:`clearMarks`}),_(r);let b=v.length-1;return e.step({title:`내 답 ${i}초 — 정답은 ${b}초`,codeHighlights:w.walk,...g(),answer:i,isKeyframe:!0}),e.phase(`비교`,`이 풀이는 ${i}초가 걸립니다. 하지만 ${v.join(` → `)}로 가면 ${b}초입니다. 순간이동부터 하면 걸어서 먼저 간 뒤 두 배로 뛰는 길을 놓칩니다.`),e.do(...o([{type:`add`,item:{id:`mine`,kind:`token`,rect:{x:157,y:k,w:130,h:40},tone:`bad`,text:`내 답 ${i}초`}},{type:`add`,item:{id:`truth`,kind:`token`,rect:{x:307,y:k,w:130,h:40},tone:`good`,text:`정답 ${b}초`}}])),q(e,v),Z(e.finish())}var ie={id:`hide-and-seek`,title:`숨바꼭질`,level:`S1`,category:`dfs-bfs`,sourceUrl:`https://www.acmicpc.net/problem/1697`,description:{summary:`수빈이는 수직선의 점 N에, 동생은 점 K에 있습니다. 수빈이는 1초마다 지금 위치 X에서 X−1이나 X+1로 걷거나, 2×X로 순간이동할 수 있습니다. 수빈이가 동생이 있는 곳에 닿는 가장 빠른 시간(초)을 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`N과 K는 0 이상 100,000 이하의 정수`,`한 번 움직이는 데 1초: 걷기(X−1, X+1)와 순간이동(2×X) 모두 같음`,`동생은 위치 K에 있고, 수빈이가 그 위치에 닿으면 끝`,`시간 제한 2초, 메모리 제한 128MB`],examples:[{input:`5 17`,output:`4`}]},keyIntuitions:[`세 가지 이동이 모두 1초라, 가까운 위치부터 한 겹씩 넓히는 BFS에서 어떤 위치에 처음 닿은 시간이 그 위치의 최단 시간입니다. 동생 위치를 처음 꺼내는 순간이 답입니다.`,`위치마다 처음 닿은 시간만 적으면 같은 위치를 두 번 넣지 않아, 볼 위치 수만큼만 일하고 끝납니다.`,`동생을 지나쳐 갔다가 걸어서 돌아오는 길도 있어서(예: 4 → 8 → 7) 순간이동을 서두르거나 앞으로만 가는 풀이는 틀립니다. 지나쳐 가는 위치는 2K를 넘지 않으니 max(N, 2K)까지만 보면 됩니다.`],demo:{input:[d,f],label:`n = ${d}, k = ${f}`},workUnit:`위치를 살핀 횟수`,approaches:[{id:`hide-and-seek-bfs`,name:`수직선 BFS`,rank:`BEST`,timeComplexity:`O(max(N, K))`,spaceComplexity:`O(max(N, K))`,verdict:`위치를 칸처럼 보고 큐로 넓히는 표준 풀이입니다.`,pros:[`위치마다 처음 닿은 시간이 곧 최단 시간이라, 동생 위치를 꺼내는 순간 바로 답입니다.`,`위치를 한 번씩만 큐에 넣어 최대 입력(10만)에서도 수십만 번 안팎의 연산으로 끝납니다.`,`이동 방법이 더 늘어나도 이웃 위치만 더하면 되어 고치기 쉽습니다.`],cons:[`위치 범위를 직접 정해야 합니다. 0보다 작거나 max(N, 2K)보다 큰 곳을 넣지 않도록 조건을 빠뜨리기 쉽습니다.`,`시간을 적는 배열과 큐에 위치 수만큼 메모리가 필요합니다.`],whyThisRank:`모든 이동에 드는 시간이 1초로 같은 최단 시간 문제라서, 가중치 없는 그래프의 최단 거리를 구하는 BFS가 가장 단순하고 빠릅니다.`,code:y,visualize:te},{id:`hide-and-seek-sweep`,name:`시간 표 반복 고쳐 쓰기`,rank:`ALTERNATIVE`,timeComplexity:`O(바퀴 수 × max(N, K))`,spaceComplexity:`O(max(N, K))`,verdict:`정답은 나오지만 표를 여러 바퀴 훑어야 해서 손해입니다.`,pros:[`큐 없이 배열 하나만 두고, 바뀌지 않을 때까지 되풀이하면 답이 됩니다.`,`이동 비용이 서로 다른 문제로 넓혀도 같은 틀로 풀 수 있습니다.`],cons:[`−1로 뒤로 걷는 이동 때문에 왼쪽에서 오른쪽으로 한 번 훑는 것으로는 끝나지 않아, 오른쪽에서 왼쪽으로 훑는 길을 따로 두고 여러 바퀴 돌아야 합니다.`,`바퀴마다 모든 위치를 훑어 BFS보다 일을 훨씬 많이 합니다.`,`더 안 바뀌는지 확인하려고 마지막에 한 바퀴를 더 돕니다.`],whyThisRank:`BFS는 가까운 위치부터 차례로 확정해 각 위치를 한 번만 보지만, 이 풀이는 확정 순서를 모르는 채 전체를 되풀이해 훑으므로 같은 답을 더 비싸게 얻습니다.`,code:x,visualize:ne},{id:`hide-and-seek-greedy`,name:`순간이동부터 하는 그리디`,rank:`TRAP`,trap:`wrong`,timeComplexity:`O(log K + K)`,spaceComplexity:`O(1)`,verdict:`빨라 보이지만 걸어서 먼저 가는 길을 놓쳐 오답이 납니다.`,pros:[`짧고 빨라서 예제 몇 개는 맞힙니다.`,`순간이동이 가장 멀리 가니 먼저 쓰자는 생각이 자연스럽습니다.`],cons:[`걷기로 한두 칸 가서 두 배로 뛰는 길(2 → 3 → 6 → 7)이나, 동생을 지나쳤다가 돌아오는 길(5 → 10 → 9 같은)을 전혀 보지 않습니다.`,`동생보다 앞에 있을 때만 두 배로 가고 지나치면 안 된다고 정해 버려서, 가장 빠른 길이 그 밖에 있으면 틀립니다.`],whyThisRank:`순간이동이 지금은 가장 멀리 가지만, 그 위치가 동생에게 가장 가깝다는 보장이 없습니다. 모든 갈림길을 같은 시간으로 따져 보는 BFS가 필요합니다.`,code:C,visualize:re}],checks:{cases:[{args:[5,17],expected:4},{args:[d,f],expected:3},{args:[0,0],expected:0},{args:[7,7],expected:0},{args:[10,3],expected:7},{args:[1,2],expected:1},{args:[0,1],expected:1},{args:[0,1e5],expected:22},{args:[99999,1e5],expected:1},{args:[1e5,0],expected:1e5}],random:e=>[Math.floor(e()*31),Math.floor(e()*31)]}};export{ie as default};