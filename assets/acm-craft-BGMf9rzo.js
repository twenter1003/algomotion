import{n as e,t}from"./index-B4U-RgwS.js";import{t as n}from"./layout-DFaYBMY_.js";import{a as r,c as i,i as a,l as o,r as s}from"./shared-CL29HWIp.js";import{t as c}from"./lane-BzDhdR3X.js";var l=[10,20,1,5,8,7,1,43],u=[[1,2],[1,3],[2,4],[2,5],[3,6],[5,7],[6,7],[7,8]],d=7,f=l.length,p=1/0,m=Array.from({length:f+1},()=>[]),h=Array.from({length:f+1},()=>[]),g=Array(f+1).fill(0);u.forEach(([e,t],n)=>{m[e].push({to:t,edge:n}),h[t].push(e),g[t]++});var _=Array.from({length:f},(e,t)=>t+1),v=e=>e===p?`∞`:String(e),y=e=>`[${e.slice(1).map(v).join(`, `)}]`,b=e=>e.map(e=>`${e}번`).join(`, `),x=(e,t)=>u.findIndex(([n,r])=>n===e&&r===t),S=(()=>{let e=[],t=n=>e[n]??=l[n-1]+Math.max(0,...h[n].map(t));return t(d)})(),C={python:`from collections import deque

def solution(times, rules, w):
    n = len(times)
    graph = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)  # 아직 끝나지 않은 선행 건물 수
    for x, y in rules:
        graph[x].append(y)
        indeg[y] += 1

    ready = [0] * (n + 1)   # 시작할 수 있는 시각
    finish = [0] * (n + 1)  # 완성 시각
    queue = deque(v for v in range(1, n + 1) if indeg[v] == 0)

    while queue:
        u = queue.popleft()
        finish[u] = ready[u] + times[u - 1]
        for v in graph[u]:
            ready[v] = max(ready[v], finish[u])  # 가장 늦게 끝나는 선행 건물을 기다립니다
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)

    return finish[w]`,javascript:`function solution(times, rules, w) {
  const n = times.length;
  const graph = Array.from({ length: n + 1 }, () => []);
  const indeg = Array(n + 1).fill(0); // 아직 끝나지 않은 선행 건물 수
  for (const [x, y] of rules) {
    graph[x].push(y);
    indeg[y]++;
  }

  const ready = Array(n + 1).fill(0);  // 시작할 수 있는 시각
  const finish = Array(n + 1).fill(0); // 완성 시각
  const queue = [];
  let head = 0;
  for (let v = 1; v <= n; v++) {
    if (indeg[v] === 0) queue.push(v);
  }

  while (head < queue.length) {
    const u = queue[head++];
    finish[u] = ready[u] + times[u - 1];
    for (const v of graph[u]) {
      ready[v] = Math.max(ready[v], finish[u]); // 가장 늦게 끝나는 선행 건물을 기다립니다
      indeg[v]--;
      if (indeg[v] === 0) {
        queue.push(v);
      }
    }
  }

  return finish[w];
}`},w={count:a(C,[`for x, y in rules:`,`graph[x].append(y)`,`indeg[y] += 1`,`ready = [0]`,`finish = [0]`],[`for (const [x, y] of rules)`,`graph[x].push(y)`,`indeg[y]++`,`const ready = Array`,`const finish = Array`]),enqueue:a(C,[`queue = deque(`],[`const queue = []`,`for (let v = 1`,`    if (indeg[v] === 0) queue.push(v)`]),pop:a(C,[`while queue:`,`u = queue.popleft()`],[`while (head < queue.length)`,`const u = queue[head++]`]),finish:a(C,[`finish[u] = ready[u] + times[u - 1]`],[`finish[u] = ready[u] + times[u - 1]`]),look:a(C,[`for v in graph[u]:`,`ready[v] = max(ready[v], finish[u])`,`indeg[v] -= 1`],[`for (const v of graph[u])`,`ready[v] = Math.max(ready[v], finish[u])`,`indeg[v]--`]),push:a(C,[`if indeg[v] == 0:`,`queue.append(v)`],[`      if (indeg[v] === 0) {`,`        queue.push(v);`]),done:a(C,[`return finish[w]`],[`return finish[w]`])},T={python:`import sys

def solution(times, rules, w):
    sys.setrecursionlimit(10_000)  # 건물 1000개가 한 줄이면 재귀가 1000겹까지 깊어집니다
    n = len(times)
    before = [[] for _ in range(n + 1)]  # before[y] = y의 선행 건물들
    for x, y in rules:
        before[y].append(x)

    memo = [-1] * (n + 1)  # 완성 시각 (-1이면 아직 모름)

    def finish(v):
        if memo[v] >= 0:
            return memo[v]  # 이미 구했으면 그대로 돌려줍니다
        start = 0
        for u in before[v]:
            start = max(start, finish(u))  # 가장 늦게 끝나는 선행 건물을 기다립니다
        memo[v] = start + times[v - 1]
        return memo[v]

    return finish(w)`,javascript:`function solution(times, rules, w) {
  const n = times.length;
  const before = Array.from({ length: n + 1 }, () => []); // before[y] = y의 선행 건물들
  for (const [x, y] of rules) {
    before[y].push(x);
  }

  const memo = Array(n + 1).fill(-1); // 완성 시각 (-1이면 아직 모름)

  function finish(v) {
    if (memo[v] >= 0) return memo[v]; // 이미 구했으면 그대로 돌려줍니다
    let start = 0;
    for (const u of before[v]) {
      start = Math.max(start, finish(u)); // 가장 늦게 끝나는 선행 건물을 기다립니다
    }
    memo[v] = start + times[v - 1];
    return memo[v];
  }

  return finish(w);
}`},E={prep:a(T,[`before = [[] for`,`before[y].append(x)`,`memo = [-1]`],[`const before = Array.from`,`before[y].push(x)`,`const memo = Array`]),call:a(T,[`return finish(w)`,`def finish(v):`,`if memo[v] >= 0:`,`start = 0`],[`return finish(w)`,`function finish(v)`,`if (memo[v] >= 0)`,`let start = 0`]),look:a(T,[`for u in before[v]:`,`start = max(start, finish(u))`],[`for (const u of before[v])`,`start = Math.max(start, finish(u))`]),hit:a(T,[`for u in before[v]:`,`이미 구했으면`,`start = max(start, finish(u))`],[`for (const u of before[v])`,`이미 구했으면`,`start = Math.max(start, finish(u))`]),noBefore:a(T,[`for u in before[v]:`,`memo[v] = start + times[v - 1]`],[`for (const u of before[v])`,`memo[v] = start + times[v - 1]`]),done:a(T,[`memo[v] = start + times[v - 1]`],[`memo[v] = start + times[v - 1]`]),back:a(T,[`start = max(start, finish(u))`],[`start = Math.max(start, finish(u))`]),answer:a(T,[`return finish(w)`],[`return finish(w)`])},D={python:`# 주의: 선행 건물 중 가장 빨리 끝나는 것만 기다리는 오답 풀이입니다
from collections import deque

def solution(times, rules, w):
    n = len(times)
    graph = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for x, y in rules:
        graph[x].append(y)
        indeg[y] += 1

    ready = [float('inf')] * (n + 1)  # 시작할 수 있는 시각 (가장 작은 값을 찾으려고 ∞에서 시작)
    finish = [0] * (n + 1)
    queue = deque()
    for v in range(1, n + 1):
        if indeg[v] == 0:
            ready[v] = 0
            queue.append(v)

    while queue:
        u = queue.popleft()
        finish[u] = ready[u] + times[u - 1]
        for v in graph[u]:
            ready[v] = min(ready[v], finish[u])  # 가장 빨리 끝난 선행 건물만 기다립니다
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)

    return finish[w]`,javascript:`// 주의: 선행 건물 중 가장 빨리 끝나는 것만 기다리는 오답 풀이입니다
function solution(times, rules, w) {
  const n = times.length;
  const graph = Array.from({ length: n + 1 }, () => []);
  const indeg = Array(n + 1).fill(0);
  for (const [x, y] of rules) {
    graph[x].push(y);
    indeg[y]++;
  }

  const ready = Array(n + 1).fill(Infinity); // 시작할 수 있는 시각 (가장 작은 값을 찾으려고 ∞에서 시작)
  const finish = Array(n + 1).fill(0);
  const queue = [];
  let head = 0;
  for (let v = 1; v <= n; v++) {
    if (indeg[v] === 0) {
      ready[v] = 0;
      queue.push(v);
    }
  }

  while (head < queue.length) {
    const u = queue[head++];
    finish[u] = ready[u] + times[u - 1];
    for (const v of graph[u]) {
      ready[v] = Math.min(ready[v], finish[u]); // 가장 빨리 끝난 선행 건물만 기다립니다
      indeg[v]--;
      if (indeg[v] === 0) {
        queue.push(v);
      }
    }
  }

  return finish[w];
}`},ee={count:a(D,[`for x, y in rules:`,`graph[x].append(y)`,`indeg[y] += 1`,`ready = [float`,`finish = [0]`],[`for (const [x, y] of rules)`,`graph[x].push(y)`,`indeg[y]++`,`const ready = Array`,`const finish = Array`]),enqueue:a(D,[`queue = deque()`,`for v in range(1, n + 1):`,`        if indeg[v] == 0:`,`ready[v] = 0`,`            queue.append(v)`],[`const queue = []`,`for (let v = 1`,`    if (indeg[v] === 0) {`,`ready[v] = 0`,`      queue.push(v);`]),pop:a(D,[`while queue:`,`u = queue.popleft()`],[`while (head < queue.length)`,`const u = queue[head++]`]),finish:a(D,[`finish[u] = ready[u] + times[u - 1]`],[`finish[u] = ready[u] + times[u - 1]`]),look:a(D,[`for v in graph[u]:`,`ready[v] = min(ready[v], finish[u])`,`indeg[v] -= 1`],[`for (const v of graph[u])`,`ready[v] = Math.min(ready[v], finish[u])`,`indeg[v]--`]),push:a(D,[`            if indeg[v] == 0:`,`                queue.append(v)`],[`      if (indeg[v] === 0) {`,`        queue.push(v);`]),done:a(D,[`return finish[w]`],[`return finish[w]`])},O=54,k=560,A=412,j={x:0,y:0,w:k,h:A},M={1:[60,206],2:[172,150],3:[172,262],4:[284,100],5:[284,190],6:[284,280],7:[396,235],8:[508,235]},N={id:`lane`,x:42,y:6,slotW:50,slotH:30,gap:6,max:8},P=e=>({x:M[e][0]-O/2,y:M[e][1]-O/2,w:O,h:O}),F=e=>({x:M[e][0]-52,y:M[e][1]+O/2+3,w:104,h:18}),I=e=>`v:${e}`,L=e=>`i:${e}`,R=e=>`e:${e}`,z=e=>[I(e),L(e)];function B(e,t){let[[n,r],[i,a]]=[M[e],M[t]],o=Math.hypot(i-n,a-r),[s,c]=[(i-n)/o,(a-r)/o],l=O/2/Math.max(Math.abs(s),Math.abs(c))+3;return[[n+s*l,r+c*l],[i-s*l,a-c*l]]}function V(e){let t=[{id:`lane:label`,kind:`text`,rect:{x:4,y:6,w:34,h:30},text:e},{id:`lane:bg`,kind:`zone`,rect:{x:38,y:4,w:518,h:34}}];u.forEach(([e,n],r)=>t.push({id:R(r),kind:`line`,rect:j,tone:`trail`,points:B(e,n)}));for(let e of _)t.push({id:I(e),kind:`cell`,rect:P(e),tone:`plain`,text:`${e}번`,tag:`짓기 ${l[e-1]}`}),t.push({id:L(e),kind:`text`,rect:F(e),text:``});return t.push({id:`ring`,kind:`ring`,rect:n(P(d),5)},{id:`target`,kind:`token`,rect:{x:8,y:338,w:210,h:30},tone:`plain`,text:`${d}번 완성 시각: ?`},{id:`legend:1`,kind:`text`,rect:{x:8,y:374,w:544,h:18},tone:`muted`,text:`칸 왼쪽 위 '짓기'는 짓는 시간이고, 굵은 테두리가 목표 건물입니다.`},{id:`legend:2`,kind:`text`,rect:{x:8,y:392,w:544,h:18},tone:`muted`,text:`선은 왼쪽 건물을 다 지어야 오른쪽 건물을 지을 수 있다는 뜻입니다.`}),{width:k,height:A,items:t}}var H=e=>({type:`wait`,ms:e}),U=(e,t,n=!1)=>({type:`set`,id:e,patch:t,...n?{pop:n}:{}}),W=(e,t,n=!1)=>U(I(e),{tone:t},n),G=(e,t)=>U(L(e),{text:t},!0),te=(e,t)=>U(R(e),{tone:t}),K=(e,t,n,r)=>({type:`arrow`,from:I(e),to:I(t),verdict:n,label:r}),q=(...e)=>({type:`focus`,ids:e.flatMap(z)}),J=()=>i([{type:`unfocus`},{type:`clearMarks`}]),Y=(e,t)=>U(`target`,{text:e,tone:t},!0),ne=20,re=2e3,X=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),Z=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*ne-a;e.end-e.start<o&&r.phases[i].actions.push(H(Math.ceil(o-X(e))))});let i=e(r),a=i.phases.at(-1),o=re-i.total;o>0&&r.phases.at(-1).actions.push(H(a.end-a.start+o-X(a)))}return n},ie=(e,t)=>({python:[...e.python,...t.python],javascript:[...e.javascript,...t.javascript]}),Q=(e,t)=>{let n=[t];for(;e[n[0]];)n.unshift(e[n[0]]);return n},$=e=>i([...e.map(e=>W(e,`path`,!0)),...e.slice(1).map((t,n)=>te(x(e[n],t),`path`))]);function ae(e){let t=e===`min`,n=t?ee:w,a=new o(V(`큐`)),u=new c(a,N),x=g.slice(),C=Array(f+1).fill(t?p:0),T=Array(f+1).fill(0),E=Array(f+1).fill(0),D=Array(f+1).fill(!1),O=[],k=0,A=`-`,j=()=>({work:k,variables:{u:A,finish:y(T),ready:y(C),indeg:y(x),queue:`[${O.join(`, `)}]`}}),M=e=>D[e]?`끝 ${T[e]}`:`선행 ${x[e]} · 시작 ${v(C[e])}`,P=e=>`q:${e}`,F=_.filter(e=>x[e]===0),L=e=>`선행 ${x[e]} · 시작 ${t?`∞`:0}`;for(let e of F)O.push(e),t&&(C[e]=0);a.step({title:`선행 건물 수를 세고, 0인 ${b(F)}을 큐에 넣기`,codeHighlights:n.enqueue,...j()}),a.phase(`세기`,`규칙마다 뒤에 오는 건물의 선행 건물 수(진입 차수)를 올려 셉니다. ${t?`시작 가능 시각은 모두 ∞에서 출발합니다. 가장 작은 값을 찾으려는 것입니다.`:`7번은 선행 건물이 5번과 6번이라 2입니다. 시작 가능 시각은 모두 0에서 출발합니다.`}`,n.count),a.do(...i(_.map(e=>G(e,L(e))))),a.phase(`큐에 넣기`,t?`선행 건물이 없는 ${b(F)}은 바로 지을 수 있어 시작 가능 시각을 0으로 하고 큐에 넣습니다.`:`선행 건물 수가 0인 ${b(F)}은 바로 지을 수 있어 큐에 넣습니다.`,n.enqueue);for(let e of F)t&&a.do(G(e,M(e))),a.do(W(e,`queued`)),u.push({id:P(e),text:`${e}번`},I(e));for(;O.length>0;){let e=O.shift();A=e;let o=C[e],c=l[e-1];T[e]=o+c,D[e]=!0;let d=T[e],f=m[e].map(({to:n,edge:r})=>{k++;let i=C[n],a=t?d<i:d>i;C[n]=t?Math.min(i,d):Math.max(i,d),(a||E[n]===0)&&(E[n]=e),x[n]--;let o=x[n]===0;return o&&O.push(n),{to:n,edge:r,old:i,changed:a,pushed:o}}),h=f.filter(e=>e.pushed).map(e=>e.to);if(a.step({title:`${e}번 완성 (${o}+${c}=${d})${h.length?` → ${b(h)} 큐에`:``}`,codeHighlights:f.length?n.look:n.finish,...j()}),a.phase(`꺼내기`,`${e}번을 꺼내, 시작 가능 시각 ${o}에 짓는 시간 ${s(c,`을`,`를`)} 더한 ${d}에 완성합니다.`,ie(n.pop,n.finish)),u.shift(I(e)),a.do(...i([W(e,`current`,!0),G(e,M(e))])),f.length){let o=f.filter(e=>e.old===p),c=f.filter(e=>e.old!==p&&e.changed),l=f.filter(e=>e.old!==p&&!e.changed),u=[];o.length&&u.push(`${b(o.map(e=>e.to))}의 시작 가능 시각을 ${r(d)} 정하고`);for(let e of new Set(c.map(e=>e.old))){let n=b(c.filter(t=>t.old===e).map(e=>e.to));u.push(t?`${n}의 시작 가능 시각을 ${e}에서 ${r(d)} 낮추고(먼저 끝난 쪽에 맞춥니다)`:`${n}의 시작 가능 시각을 ${e}에서 ${r(d)} 올리고`)}for(let e of l)u.push(`${e.to}번은 시작 가능 시각 ${s(e.old,`이`,`가`)} ${e.old===d?`같아`:`${d}보다 ${t?`빨라`:`늦어`}`} 그대로 두고`);a.phase(`살피기`,`${u.join(`, `)}, 선행 건물 수는 1씩 줄입니다.`,n.look),a.do(q(e,...f.map(e=>e.to)));for(let n of f){let r=t?n.old===p?`new`:n.changed?`bad`:`seen`:n.changed?`good`:`seen`,o=t?n.old===p?`시작 ${d}`:n.changed?`${n.old}→${d} 낮춤!`:`${n.old} 유지`:n.changed?`시작 ${n.old}→${d}`:`${n.old} 유지`;a.do(K(e,n.to,r,o)),a.do(...i([G(n.to,M(n.to)),...n.pushed?[W(n.to,`queued`)]:[]],!0))}a.do(...J())}if(h.length){a.phase(`넣기`,`선행 건물 수가 0이 된 ${b(h)}을 큐에 넣습니다.`,n.push);for(let e of h)u.push({id:P(e),text:`${e}번`},I(e))}a.do(W(e,`visited`))}let R=T[d];if(!t){a.step({title:`답: ${d}번의 완성 시각 ${R}`,codeHighlights:n.done,...j(),answer:R,isKeyframe:!0}),a.phase(`결과 확인`,`목표 ${d}번의 완성 시각 ${s(R,`이`,`가`)} 답입니다. 8번은 목표보다 나중이라 답과 상관없지만, 큐가 빌 때까지 모든 건물을 확정합니다.`,n.done),a.do(Y(`${d}번 완성 시각: ${R}`,`good`));let e=Q(E,d);return a.phase(`답을 정한 길`,`시작 가능 시각은 늘 가장 늦게 끝나는 선행 건물이 정합니다. ${e.map(e=>`${e}번`).join(` → `)}으로 이어진 길이 ${d}번의 시각 ${s(R,`을`,`를`)} 정했습니다.`,n.done),a.do(...$(e)),Z(a.finish())}let z=E[d],B=h[d].reduce((e,t)=>T[t]>T[e]?t:e);return a.step({title:`내 답 ${R}, 정답은 ${S}`,codeHighlights:n.done,...j(),answer:R,isKeyframe:!0}),a.phase(`오답 확인`,`${d}번은 선행 건물 중 가장 빨리 끝난 ${z}번(완성 ${T[z]})만 기다려 ${C[d]}에 시작하고, ${R}에 완성되는 것으로 계산합니다.`,n.done),a.do(...i([W(d,`bad`,!0),Y(`${d}번 완성 시각: ${R}`,`bad`)])),a.phase(`어긴 규칙`,`하지만 ${B}번은 ${T[B]}에야 끝나므로, 선행 건물이 모두 끝나야 시작한다는 규칙을 어긴 계산입니다. 정답은 ${S}입니다.`,n.done),a.do(q(B,d),K(B,d,`bad`,`${B}번은 ${T[B]}에 끝남`)),a.do({type:`add`,item:{id:`mine`,kind:`token`,rect:{x:226,y:338,w:96,h:30},tone:`bad`,text:`내 답 ${R}`}},{type:`add`,item:{id:`truth`,kind:`token`,rect:{x:330,y:338,w:96,h:30},tone:`good`,text:`정답 ${S}`},together:!0}),Z(a.finish())}function oe(){let e=new o(V(`호출`)),t=new c(e,N),n=Array(f+1).fill(-1),a=Array(f+1).fill(0),u=[],p=0,m=()=>{let e=u.at(-1);return{work:p,variables:{v:e?.v??`-`,start:e?.start??`-`,memo:y(n)}}},g=e=>{let t=u.find(t=>t.v===e);return n[e]>=0?`memo ${n[e]}`:t?`계산 중 · 시작 ${t.start}`:`memo -1`},v=e=>`f:${e}`,x=(e,t,n)=>{let r=e.start;return(n>r||e.parent===0)&&(e.parent=t),e.start=Math.max(r,n),r},S=(e,t,n,i)=>i>t?`${e}번의 시작 가능 시각이 ${t}에서 ${r(i)} 오릅니다`:`${e}번의 시작 가능 시각 ${s(t,`은`,`는`)} ${n}보다 늦거나 같아 그대로입니다`,C=r=>{let o=u.at(-1);for(let a of h[r])if(p++,n[a]>=0){let t=n[a],c=x(o,a,t);e.step({title:`${r}번이 선행 ${a}번을 물음 → 이미 구한 ${t} 사용`,codeHighlights:E.hit,...m()}),e.phase(`선행 살피기`,`${r}번의 선행 건물 ${a}번을 확인합니다. 이미 구해 memo에 적어 둔 값이 있습니다.`,E.look),e.do(q(r,a),K(r,a,`seen`,`이미 구함`)),e.phase(`기억 쓰기`,`다시 계산하지 않고 memo의 ${s(t,`을`,`를`)} 바로 돌려받습니다. ${S(r,c,t,o.start)}.`,E.hit),e.do(...J()),e.do(K(a,r,o.start>c?`good`:`seen`,o.start>c?`시작 ${c}→${t}`:`${t} ≤ ${c} 유지`)),e.do(...i([G(r,g(r))],!0)),e.do(...J())}else u.push({v:a,start:0,parent:0}),e.step({title:`${r}번이 선행 ${a}번을 물음 → ${a}번 호출`,codeHighlights:E.look,...m()}),e.phase(`선행 살피기`,`${r}번을 지으려면 선행 건물 ${a}번이 끝나야 하니 ${a}번의 완성 시각을 먼저 구해야 합니다. 아직 계산한 적이 없습니다.`,E.look),e.do(q(r,a),K(r,a,`new`,`먼저 구하기`)),e.phase(`호출`,`${a}번의 완성 시각을 구하러 한 겹 들어갑니다. 시작 가능 시각은 0에서 출발합니다.`,E.call),e.do(...J()),e.do(...i([W(a,`current`,!0),G(a,g(a))])),t.push({id:v(a),text:`${a}번`},I(a)),C(a);let c=l[r-1],d=o.start+c;n[r]=d,a[r]=o.parent,u.pop();let f=u.at(-1),_=f?x(f,r,d):0;if(e.step({title:`${r}번 완성 (${o.start}+${c}=${d})`,codeHighlights:E.done,...m()}),e.phase(`완성`,h[r].length?`${r}번의 선행 건물을 모두 확인해 시작 가능 시각이 ${o.start}입니다. 짓는 시간 ${s(c,`을`,`를`)} 더한 ${d}에 완성이고, memo에 적어 둡니다.`:`${r}번은 선행 건물이 없어 시작 가능 시각이 0입니다. 짓는 시간 ${s(c,`을`,`를`)} 더한 ${d}에 완성이고, memo에 적어 둡니다.`,h[r].length?E.done:E.noBefore),e.do(...i([G(r,g(r)),W(r,`visited`)])),f){let n=f.start>_;e.phase(`돌려주기`,`${r}번을 부른 ${f.v}번에게 ${s(d,`을`,`를`)} 돌려줍니다. ${S(f.v,_,d,f.start)}.`,E.back),e.do(K(r,f.v,n?`good`:`seen`,n?`시작 ${_}→${d}`:`${d} ≤ ${_} 유지`)),t.pop(I(f.v)),e.do(G(f.v,g(f.v))),e.do(...J())}else e.phase(`돌려주기`,`맨 처음 부른 곳으로 ${s(d,`을`,`를`)} 돌려주며 호출이 모두 끝납니다.`,E.answer),t.pop(I(r))};u.push({v:d,start:0,parent:0}),e.step({title:`목표 ${d}번의 완성 시각 구하기 시작`,codeHighlights:E.call,...m()}),e.phase(`준비`,`규칙을 거꾸로 뒤집어 건물마다 선행 건물 목록을 만들고, 완성 시각을 적어 둘 memo를 모두 -1(아직 모름)로 채웁니다.`,E.prep),e.do(...i(_.map(e=>G(e,`memo -1`)))),e.phase(`호출`,`목표 ${d}번의 완성 시각을 구하는 finish 함수를 부릅니다. 아직 계산한 적이 없어 시작 가능 시각 0에서 출발합니다.`,E.call),e.do(...i([W(d,`current`,!0),G(d,g(d))])),t.push({id:v(d),text:`${d}번`},I(d)),C(d);let w=n[d],T=Q(a,d),D=_.filter(e=>n[e]<0);return e.step({title:`답: ${d}번의 완성 시각 ${w}`,codeHighlights:E.answer,...m(),answer:w,isKeyframe:!0}),e.phase(`결과 확인`,`finish를 부른 곳으로 ${s(w,`이`,`가`)} 돌아와 이것이 답입니다. 답을 정한 길은 ${T.map(e=>`${e}번`).join(` → `)}입니다.`,E.answer),e.do(...i([Y(`${d}번 완성 시각: ${w}`,`good`),...$(T)])),e.phase(`계산하지 않은 건물`,`${b(D)}은 ${d}번의 선행 건물이 아니라서 한 번도 계산하지 않았습니다. ${_.length-D.length}개 건물만 구했습니다.`,E.answer),e.do(...i(D.map(e=>W(e,`muted`,!0)))),Z(e.finish())}var se={id:`acm-craft`,title:`ACM Craft`,level:`G3`,category:`graph`,sourceUrl:`https://www.acmicpc.net/problem/1005`,description:{summary:`건물을 N개 지어야 하고, 건물마다 짓는 데 걸리는 시간이 있습니다. 건물 사이에는 "X를 다 지어야 Y를 짓기 시작할 수 있다"는 순서 규칙이 K개 있고, 한 건물의 선행 건물이 여럿이면 모두 끝나야 시작할 수 있습니다. 서로 상관없는 건물은 동시에 지을 수 있을 때, 목표 건물 W를 완성하는 데 걸리는 최소 시간을 구합니다. 테스트 케이스가 여러 개 주어지며, 케이스마다 solution 함수를 한 번씩 부릅니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력은 첫 줄에 테스트 케이스 수 T, 케이스마다 건물 수 N과 규칙 수 K, 건물별 짓는 시간 D1~DN, 규칙 K줄(X Y), 마지막 줄에 목표 건물 W`,`건물 수 N은 2 이상 1,000 이하, 규칙 수 K는 1 이상 100,000 이하, 건물 번호는 1부터 N`,`짓는 시간 Di는 0 이상 100,000 이하의 정수`,`규칙 X Y는 X를 다 지어야 Y를 짓기 시작할 수 있다는 뜻이고, 모든 건물을 지을 수 있도록(순환 없이) 주어짐`,`선행 건물이 여럿이면 모두 끝나야 시작할 수 있고, 여러 건물을 동시에 지을 수 있음`,`시간 제한 1초, 메모리 제한 512MB`],examples:[{input:`2
4 4
10 1 100 10
1 2
1 3
2 4
3 4
4
8 8
10 20 1 5 8 7 1 43
1 2
1 3
2 4
2 5
3 6
5 7
6 7
7 8
7`,output:`120
39`},{input:`5
3 2
1 2 3
3 2
2 1
1
4 3
5 5 5 5
1 2
1 3
2 3
4
5 10
100000 99999 99997 99994 99990
4 5
3 5
3 4
2 5
2 4
2 3
1 5
1 4
1 3
1 2
4
4 3
1 1 1 1
1 2
3 2
1 4
4
7 8
0 0 0 0 0 0 0
1 2
1 3
2 4
3 4
4 5
4 6
5 7
6 7
7`,output:`6
5
399990
2
0`}]},keyIntuitions:[`건물은 선행 건물이 모두 끝나야 시작하므로, 시작 가능 시각은 선행 건물들의 완성 시각 중 가장 늦은 값(max)입니다. "최소 시간"이라는 말에 끌려 가장 빨리 끝나는 것(min)을 쓰면 규칙을 어깁니다.`,`선행 건물이 모두 끝난 건물부터 차례로 꺼내면(위상 정렬) 꺼낼 때 시작 가능 시각이 이미 확정되어 있습니다. 완성 시각을 확정하고, 뒤에 오는 건물의 선행 건물 수(진입 차수)를 1 줄여 0이 되면 큐에 넣습니다.`,`건물마다 한 번 꺼내고 규칙마다 한 번 살피므로 O(N + K)이고, 케이스마다 건물 1,000개와 규칙 10만 개면 충분합니다. 목표에서 거꾸로 재귀하는 풀이도 되지만, 건물이 한 줄로 이어지면 재귀가 1,000겹까지 깊어집니다.`],demo:{input:[l,u,d],label:`건물 8개, 목표 7번. 짓는 시간 [10, 20, 1, 5, 8, 7, 1, 43], 규칙 1→2, 1→3, 2→4, 2→5, 3→6, 5→7, 6→7, 7→8`},workUnit:`확인한 규칙 수`,approaches:[{id:`acm-craft-topological`,name:`위상 정렬 + DP`,rank:`BEST`,timeComplexity:`O(N + K)`,spaceComplexity:`O(N + K)`,verdict:`선행 건물이 모두 끝난 건물부터 큐에서 꺼내 완성 시각을 확정하고, 뒤에 오는 건물의 시작 가능 시각을 max로 올려 가는 풀이입니다.`,pros:[`건물은 한 번, 규칙은 한 번씩만 보므로 O(N + K)이고 재귀 깊이 걱정이 없습니다.`,`큐에서 꺼낼 때 그 건물의 선행 건물이 모두 끝나 있어, 시작 가능 시각이 이미 최종 값입니다.`,`건물을 짓는 순서(꺼낸 순서)도 함께 얻어, 모든 건물의 완성 시각을 한 번에 구합니다.`],cons:[`선행 건물 수(진입 차수)를 세고 줄이는 준비와 큐가 필요합니다.`,`목표와 상관없는 건물(예제의 4번, 8번)까지 모두 확정합니다.`],whyThisRank:`규칙이 순환 없이 주어지는 문제에서 가장 정석적인 풀이입니다. 재귀를 쓰지 않아 건물이 한 줄로 이어져도 안전하고, 모든 건물의 완성 시각이 한꺼번에 나옵니다.`,code:C,visualize:()=>ae(`max`)},{id:`acm-craft-memo-dfs`,name:`목표에서 거꾸로 재귀 + 메모`,rank:`ALTERNATIVE`,timeComplexity:`O(N + K)`,spaceComplexity:`O(N + K), 재귀 깊이 O(N)`,verdict:`목표 건물에서 출발해 "선행 건물들의 완성 시각 중 가장 늦은 것 + 짓는 시간"을 재귀로 구하고, 한 번 구한 값은 memo에 적어 두는 풀이입니다.`,pros:[`목표에 이어지는 건물만 계산해, 상관없는 건물(예제의 4번, 8번)은 건드리지 않습니다.`,`"완성(v) = 짓는 시간 + 선행 건물 완성 시각의 최댓값"이라는 점화식을 그대로 코드로 옮긴 모양입니다.`],cons:[`건물 1,000개가 한 줄로 이어지면 재귀가 1,000겹까지 깊어져, Python은 sys.setrecursionlimit을 올려야 합니다.`,`규칙을 뒤집어 선행 건물 목록을 따로 만들어야 하고, 건물을 짓는 순서는 얻지 못합니다.`,`memo 없이 재귀만 쓰면 같은 건물을 되풀이 계산해 시간이 크게 늘어납니다.`],whyThisRank:`답은 같고 필요한 건물만 계산하는 장점이 있지만, 재귀 깊이를 신경 써야 하고 순서 정보를 주지 않아 큐로 도는 위상 정렬보다 덜 일반적입니다.`,code:T,visualize:oe},{id:`acm-craft-min-wait`,name:`가장 빨리 끝나는 선행 건물만 기다리기`,rank:`TRAP`,trap:`wrong`,timeComplexity:`O(N + K)`,spaceComplexity:`O(N + K)`,verdict:`"최소 시간"이라는 말에 끌려 선행 건물 중 가장 빨리 끝나는 것만 기다리면, 아직 안 끝난 선행 건물이 있는데도 시작해 답이 작게 나옵니다.`,pros:[`위상 순서로 도는 틀은 정석과 같아, max를 min으로 바꾼 한 줄 차이라 코드가 거의 같습니다.`],cons:[`선행 건물이 여럿이면 모두 끝나야 시작할 수 있는데, 가장 빨리 끝난 하나만 보고 시작해 규칙을 어깁니다.`,`예제에서 7번은 5번(38)과 6번(18)이 있는데 18에 시작해 19라고 답하지만, 정답은 39입니다.`],whyThisRank:`구하는 값은 "최소 시간"이지만, 최소로 만드는 일은 동시에 짓는 것까지이고 시작 시각은 가장 늦게 끝나는 선행 건물이 정합니다. 선행 건물이 하나뿐인 입력에서는 맞아 보이다가, 둘 이상이면 틀립니다.`,code:D,visualize:()=>ae(`min`)}],checks:{cases:[{args:[[10,1,100,10],[[1,2],[1,3],[2,4],[3,4]],4],expected:120},{args:[l,u,d],expected:39},{args:[[1,2,3],[[3,2],[2,1]],1],expected:6},{args:[[5,5,5,5],[[1,2],[1,3],[2,3]],4],expected:5},{args:[[1e5,99999,99997,99994,99990],[[4,5],[3,5],[3,4],[2,5],[2,4],[2,3],[1,5],[1,4],[1,3],[1,2]],4],expected:399990},{args:[[1,1,1,1],[[1,2],[3,2],[1,4]],4],expected:2},{args:[[0,0,0,0,0,0,0],[[1,2],[1,3],[2,4],[3,4],[4,5],[4,6],[5,7],[6,7]],7],expected:0},{args:[[5,3],[[1,2]],1],expected:5},{args:[[3,4],[[1,2],[1,2]],2],expected:7},{args:[[0,9,0],[[1,2],[2,3]],3],expected:9},{args:[Array(1e3).fill(1e5),Array.from({length:999},(e,t)=>[t+1,t+2]),1e3],expected:1e8}],random:e=>{let t=2+Math.floor(e()*6),n=Array.from({length:t},(e,t)=>t+1);for(let r=t-1;r>0;r--){let t=Math.floor(e()*(r+1));[n[r],n[t]]=[n[t],n[r]]}let r=[];for(let i=0;i<t;i++)for(let a=i+1;a<t;a++)e()<.4&&r.push([n[i],n[a]]);return r.length||r.push([n[0],n[1]]),[Array.from({length:t},()=>Math.floor(e()*21)),r,1+Math.floor(e()*t)]}}};export{se as default};