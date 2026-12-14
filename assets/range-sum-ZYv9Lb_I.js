import{n as e,t}from"./index-B4U-RgwS.js";import{c as n,i as r,l as i,r as a,s as o}from"./shared-CL29HWIp.js";var s=[5,4,3,2,1,6,2,4],c=[[1,3],[2,4],[5,5],[1,8]],l=s.length,u=c.length,d=s.reduce((e,t)=>[...e,e[e.length-1]+t],[0]),f=c.map(([e,t])=>d[t]-d[e-1]),p=Math.max(1,Math.floor(Math.sqrt(l))),m=Array.from({length:Math.ceil(l/p)},(e,t)=>o(s.slice(t*p,(t+1)*p))),h=e=>`[${e.join(`, `)}]`,g={python:`def solution(nums, queries):
    prefix = [0]  # prefix[k] = 앞의 k개 수의 합
    for x in nums:
        prefix.append(prefix[-1] + x)

    result = []
    for i, j in queries:
        # i번째부터 j번째까지의 합 = 앞의 j개의 합 - 앞의 i-1개의 합
        result.append(prefix[j] - prefix[i - 1])
    return result`,javascript:`function solution(nums, queries) {
  const prefix = [0]; // prefix[k] = 앞의 k개 수의 합
  for (const x of nums) {
    prefix.push(prefix[prefix.length - 1] + x);
  }

  const result = [];
  for (const [i, j] of queries) {
    // i번째부터 j번째까지의 합 = 앞의 j개의 합 - 앞의 i-1개의 합
    result.push(prefix[j] - prefix[i - 1]);
  }
  return result;
}`},_={start:r(g,[`prefix = [0]`],[`const prefix = [0]`]),build:r(g,[`for x in nums`,`prefix.append(prefix[-1] + x)`],[`for (const x of nums)`,`prefix.push(prefix[prefix.length - 1] + x)`]),ask:r(g,[`for i, j in queries`],[`for (const [i, j] of queries)`]),sub:r(g,[`result.append(prefix[j] - prefix[i - 1])`],[`result.push(prefix[j] - prefix[i - 1])`]),done:r(g,[`return result`],[`return result`])},v={python:`def solution(nums, queries):
    size = max(1, int(len(nums) ** 0.5))  # 블록 하나의 칸 수
    blocks = [sum(nums[s:s + size]) for s in range(0, len(nums), size)]  # 블록 합

    result = []
    for i, j in queries:
        lo, hi = i - 1, j  # nums[lo:hi]가 질문의 구간
        first = -(-lo // size)  # 통째로 들어가는 첫 블록
        last = hi // size  # 통째로 들어가는 마지막 블록의 다음
        if first >= last:
            total = sum(nums[lo:hi])  # 통째 블록이 없으면 칸을 직접 더함
        else:
            total = (sum(nums[lo:first * size])  # 왼쪽 자투리
                     + sum(blocks[first:last])  # 가운데 통째 블록
                     + sum(nums[last * size:hi]))  # 오른쪽 자투리
        result.append(total)
    return result`,javascript:`function solution(nums, queries) {
  const size = Math.max(1, Math.floor(Math.sqrt(nums.length))); // 블록 하나의 칸 수
  const blocks = [];
  for (let s = 0; s < nums.length; s += size) {
    let part = 0;
    for (let k = s; k < Math.min(s + size, nums.length); k++) part += nums[k];
    blocks.push(part); // 블록 합
  }

  const result = [];
  for (const [i, j] of queries) {
    const lo = i - 1, hi = j; // nums[lo..hi)가 질문의 구간
    const first = Math.ceil(lo / size); // 통째로 들어가는 첫 블록
    const last = Math.floor(hi / size); // 통째로 들어가는 마지막 블록의 다음
    let total = 0;
    if (first >= last) {
      for (let k = lo; k < hi; k++) total += nums[k]; // 통째 블록이 없으면 칸을 직접 더함
    } else {
      for (let k = lo; k < first * size; k++) total += nums[k]; // 왼쪽 자투리
      for (let b = first; b < last; b++) total += blocks[b]; // 가운데 통째 블록
      for (let k = last * size; k < hi; k++) total += nums[k]; // 오른쪽 자투리
    }
    result.push(total);
  }
  return result;
}`},y={size:r(v,[`size = max(1`],[`const size = Math.max(1`]),build:r(v,[`blocks = [sum(nums[s:s + size])`],[`for (let s = 0`,`blocks.push(part)`]),ask:r(v,[`for i, j in queries`,`lo, hi = i - 1, j`],[`for (const [i, j] of queries)`,`const lo = i - 1`]),split:r(v,[`first = -(-lo // size)`,`last = hi // size`],[`const first = Math.ceil`,`const last = Math.floor`]),direct:r(v,[`if first >= last`,`total = sum(nums[lo:hi])`],[`if (first >= last)`,`for (let k = lo; k < hi; k++)`]),parts:r(v,[`total = (sum(nums[lo:first * size])`,`+ sum(blocks[first:last])`,`+ sum(nums[last * size:hi]))`],[`for (let k = lo; k < first * size`,`for (let b = first; b < last`,`for (let k = last * size`]),put:r(v,[`result.append(total)`],[`result.push(total)`]),done:r(v,[`return result`],[`return result`])},b={python:`# 주의: 질문마다 칸을 처음부터 더하면 N, M이 100,000일 때 100억 번이라 끝나지 않습니다
def solution(nums, queries):
    result = []
    for i, j in queries:
        total = 0
        for k in range(i - 1, j):  # i번째부터 j번째 수까지 하나씩
            total += nums[k]
        result.append(total)
    return result`,javascript:`// 주의: 질문마다 칸을 처음부터 더하면 N, M이 100,000일 때 100억 번이라 끝나지 않습니다
function solution(nums, queries) {
  const result = [];
  for (const [i, j] of queries) {
    let total = 0;
    for (let k = i - 1; k < j; k++) { // i번째부터 j번째 수까지 하나씩
      total += nums[k];
    }
    result.push(total);
  }
  return result;
}`},x={start:r(b,[`result = []`],[`const result = []`]),ask:r(b,[`for i, j in queries`,`total = 0`],[`for (const [i, j] of queries)`,`let total = 0`]),add:r(b,[`for k in range(i - 1, j)`,`total += nums[k]`],[`for (let k = i - 1`,`total += nums[k]`]),put:r(b,[`result.append(total)`],[`result.push(total)`]),done:r(b,[`return result`],[`return result`])},S=62,C=62,w=54,T=76,E=24,D=e=>`a:${e}`,O=e=>`b:${e}`,k=e=>`q:${e}`,A=e=>`r:${e}`,j=e=>({type:`wait`,ms:e}),M=()=>n([{type:`clearMarks`},{type:`unfocus`}]),N=e=>({type:`set`,id:`calc`,patch:{text:e}}),P=(e,t,n=!1)=>({type:`set`,id:e,patch:t,...n?{pop:n}:{}}),F=(e,t)=>P(e,{tone:t}),I=(...e)=>({type:`focus`,ids:e}),L=(e,t,n)=>({type:`arrow`,from:e,to:t,verdict:`good`,label:n}),R=(e,t,n)=>Array.from({length:Math.max(0,t-e)},(t,r)=>n(e+r)),z=(e,t)=>e.map(e=>F(e,t)),B=20,V=2e3,H=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),U=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*B-a;e.end-e.start<o&&r.phases[i].actions.push(j(Math.ceil(o-H(e))))});let i=e(r),a=i.phases.at(-1),o=V-i.total;o>0&&r.phases.at(-1).actions.push(j(a.end-a.start+o-H(a)))}return n};function W(e){let t=+(e===`prefix`),n=S+(l+t)*C,r=e===`none`?100:176,i=r+T,a=i+w+18,o=(e,t,n)=>({id:e,kind:`text`,rect:{x:0,y:t,w:56,h:w},tone:`muted`,text:n}),u=[o(`label:a`,E,`수`)];for(let e=0;e<l;e++)u.push({id:D(e),kind:`cell`,rect:{x:S+(e+t)*C,y:E,w,h:w},tone:`plain`,text:String(s[e]),sub:String(e+1)});if(e===`prefix`){u.push(o(`label:b`,100,`prefix`));for(let e=0;e<=l;e++)u.push({id:O(e),kind:`cell`,rect:{x:S+e*C,y:100,w,h:w},tone:`plain`,text:``,sub:String(e)})}if(e===`block`){u.push(o(`label:b`,100,`블록 합`));for(let e=0;e<m.length;e++){let t=e*p,n=Math.min(p,l-t);u.push({id:O(e),kind:`cell`,rect:{x:S+t*C,y:100,w:n*C-8,h:w},tone:`plain`,text:``,sub:`${e+1}번 블록`})}}return u.push(o(`label:q`,r,`질문`),o(`label:r`,i,`답`)),c.forEach(([e,t],n)=>{u.push({id:k(n),kind:`cell`,rect:{x:S+n*C,y:r,w,h:w},tone:`plain`,text:`${e}~${t}`}),u.push({id:A(n),kind:`cell`,rect:{x:S+n*C,y:i,w,h:w},tone:`plain`,text:``})}),u.push({id:`calc`,kind:`text`,rect:{x:0,y:a,w:n,h:28},text:``}),{width:n,height:a+28,items:u}}var G=`수 ${l}개와 질문 ${u}개가 있습니다. 질문마다 i번째부터 j번째 수까지의 합을 구합니다.`,K=([e,t])=>`${e}번째부터 ${t}번째까지`,q=(e,t)=>n([...z(R(t[0]-1,t[1],D),`plain`),F(k(e),`visited`),F(A(e),`path`)],!0),J=(e,t,n,r)=>{e.step({title:`답: ${h(f)}`,codeHighlights:t,...n(),answer:f,isKeyframe:!0}),e.phase(`답`,r),e.do(N(`답 = ${f.join(`, `)}`))};function Y(){let e=new i(W(`prefix`)),t=0,r={x:`-`,last:0,i:`-`,j:`-`},o=[],u=()=>({work:t,variables:{x:r.x,"prefix[-1]":r.last,i:r.i,j:r.j,result:h(o)}});e.step({title:`prefix = [0]으로 시작`,codeHighlights:_.start,...u()}),e.phase(`시작`,`${G} 질문마다 칸을 더하면 느리니, 앞에서부터의 합을 한 번만 만들어 둡니다.`),e.do(N(`prefix[k] = 앞의 k개 수의 합`)),e.phase(`prefix[0]`,`prefix는 0 하나로 시작합니다. 앞의 0개의 합은 0입니다.`,_.start),e.do(P(O(0),{text:`0`,tone:`current`},!0));let p=O(0);for(let i=1;i<=l;i++){let o=s[i-1],c=d[i-1],l=d[i];t++,r.x=o,r.last=l,e.step({title:`prefix[${i}] = ${c} + ${o} = ${l}`,codeHighlights:_.build,...u()}),e.phase(`더하기`,`앞의 ${i-1}개의 합 ${c}에 ${i}번째 수 ${a(o,`을`,`를`)} 더합니다.`),e.do(...n([F(p,`visited`),F(O(i),`current`),I(O(i),O(i-1),D(i-1)),N(`${c} + ${o}`)])),e.do(L(O(i),D(i-1),String(o)),L(O(i),O(i-1),String(c))),e.phase(`칸 채우기`,`prefix[${i}] = ${c} + ${o} = ${l}입니다.`),e.do(...n([P(O(i),{text:String(l)},!0),N(`prefix[${i}] = ${l}`)]),...M()),p=O(i)}return c.forEach((i,s)=>{let[c,l]=i,p=d[l],m=d[c-1];t++,r.i=c,r.j=l,e.step({title:`질문 ${c}~${l}: prefix[${l}] − prefix[${c-1}] = ${p} − ${m} = ${f[s]}`,codeHighlights:_.sub,...u()}),e.phase(`두 칸 짚기`,`${K(i)}의 합은 prefix[${l}] − prefix[${c-1}]입니다. ${a(`prefix[${l}]`,`은`,`는`)} ${p}, ${a(`prefix[${c-1}]`,`은`,`는`)} ${m}입니다.`,_.ask),e.do(...n([F(k(s),`current`),...z(R(c-1,l,D),`queued`),I(k(s),O(l),O(c-1),...R(c-1,l,D)),N(`prefix[${l}] − prefix[${c-1}]`)])),e.do(L(k(s),O(l),String(p)),L(k(s),O(c-1),String(m))),e.phase(`빼기`,`${p} − ${m} = ${f[s]}입니다. 답 칸에 적습니다.`,_.sub),o.push(f[s]),e.do(...n([P(A(s),{text:String(f[s])},!0),N(`${p} − ${m} = ${f[s]}`)]),j(300),...M(),...q(s,i))}),J(e,_.done,u,`prefix를 ${l}번 더해 한 번 만들고, 질문마다 빼기 한 번이라 모두 ${t}번의 계산으로 끝났습니다.`),U(e.finish())}function X(){let e=new i(W(`block`)),t=0,r={size:`-`,first:`-`,last:`-`,total:`-`},a=[],d=()=>({work:t,variables:{size:r.size,first:r.first,last:r.last,total:r.total,result:h(a)}});return e.step({title:`블록 크기 size = ${p}`,codeHighlights:y.size,...d()}),e.phase(`시작`,`${G} 수를 몇 칸씩 묶어 블록 합을 미리 구해 둡니다.`),e.do(N(`블록 합 + 자투리 칸`)),r.size=p,e.phase(`블록 크기`,`수가 ${l}개이니 √${l}의 정수 부분인 ${p}칸씩 묶습니다. 블록은 ${m.length}개입니다.`,y.size),e.do(N(`${p}칸씩 블록 ${m.length}개`)),m.forEach((r,i)=>{let a=i*p,o=Math.min(l,a+p),c=R(a,o,D);t+=c.length,e.step({title:`${i+1}번 블록 합 = ${s.slice(a,o).join(` + `)} = ${r}`,codeHighlights:y.build,...d()}),e.phase(`칸 더하기`,`${a+1}번째부터 ${o}번째까지 ${c.length}칸을 더합니다.`),e.do(...n([...z(c,`current`),F(O(i),`current`),I(...c,O(i)),N(s.slice(a,o).join(` + `))])),e.phase(`블록 합 적기`,`${i+1}번 블록의 합은 ${r}입니다.`),e.do(...n([P(O(i),{text:String(r),tone:`visited`},!0),...z(c,`plain`),N(`${i+1}번 블록 = ${r}`)]),...M())}),c.forEach((i,c)=>{let[l,u]=i,h=l-1,g=u,_=Math.ceil(h/p),v=Math.floor(g/p);r.first=_,r.last=v,r.total=f[c];let b=[],x=[],S=[],C=0,w=0,T=0,E,L=``;_>=v?(b=R(h,g,D),C=o(s.slice(h,g)),E=`${K(i)}에는 통째로 들어가는 블록이 없습니다. 칸을 ${b.length}개 직접 더합니다.`):(b=R(h,_*p,D),x=R(_,v,O),S=R(v*p,g,D),C=o(s.slice(h,_*p)),w=o(m.slice(_,v)),T=o(s.slice(v*p,g)),E=`${K(i)}에는 ${x.length===1?`${v}번 블록 1개가`:`${_+1}번부터 ${v}번까지 블록 ${x.length}개가`} 통째로 들어갑니다. 왼쪽 자투리 ${b.length}칸, 오른쪽 자투리 ${S.length}칸은 따로 더합니다.`,L=`왼쪽 ${C} + 블록 ${w} + 오른쪽 ${T}`);let B=[...b,...S];t+=B.length+x.length,e.step({title:`질문 ${l}~${u}: ${_>=v?`칸 ${b.length}개를 직접 더해 ${C}`:`${L} = ${f[c]}`}`,codeHighlights:y.put,...d()}),e.phase(`범위 나누기`,E,y.split),e.do(...n([F(k(c),`current`),...z(B,`current`),...z(x,`current`),I(k(c),...B,...x),N(_>=v?`nums[${h}:${g}]`:`자투리 + 블록 + 자투리`)])),e.phase(`더하기`,_>=v?`칸 ${b.length}개를 더하면 ${C}입니다. 답 칸에 적습니다.`:`왼쪽 ${C} + 블록 ${w} + 오른쪽 ${T} = ${f[c]}입니다. 답 칸에 적습니다.`,_>=v?y.direct:y.parts),a.push(f[c]),e.do(...n([P(A(c),{text:String(f[c])},!0),N(_>=v?`직접 더하기 = ${C}`:`${L} = ${f[c]}`)]),j(300),...M(),...n([...z(B,`plain`),...z(x,`visited`),F(k(c),`visited`),F(A(c),`path`)],!0))}),J(e,y.done,d,`블록 합 ${l}번에 질문마다 자투리와 블록을 더해 모두 ${t}번을 더했습니다. 누적 합은 ${l+u}번이었으니 질문마다 손해이지만, 수가 바뀌어도 블록 합 하나만 고치면 됩니다.`),U(e.finish())}function Z(){let e=new i(W(`none`)),t=0,r={i:`-`,j:`-`,total:`-`},a=[],o=()=>({work:t,variables:{i:r.i,j:r.j,total:r.total,result:h(a)}});return e.step({title:`result = []로 시작`,codeHighlights:x.start,...o()}),e.phase(`시작`,`${G} 질문마다 그 구간의 칸을 하나씩 더해 보면 어떨까요?`),e.do(N(`질문마다 칸을 하나씩 더한다`)),c.forEach((i,c)=>{let[l,u]=i,d=R(l-1,u,D);t+=d.length,r.i=l,r.j=u,r.total=f[c];let p=s.slice(l-1,u).join(` + `);e.step({title:`질문 ${l}~${u}: ${d.length}칸을 더해 ${f[c]}`,codeHighlights:x.put,...o()}),e.phase(`범위 짚기`,`${K(i)} ${d.length}칸이 구간입니다. total을 0으로 두고 처음부터 더해 갑니다.`,x.ask),e.do(...n([F(k(c),`current`),...z(d,`current`),I(k(c),...d),N(`total = 0`)])),e.phase(`하나씩 더하기`,d.length===1?`칸이 하나라 더하면 ${f[c]}입니다.`:`칸을 ${d.length}번 더합니다. ${p} = ${f[c]}입니다.`,x.add),a.push(f[c]),e.do(...n([P(A(c),{text:String(f[c])},!0),N(d.length===1?`total = ${f[c]}`:`${p} = ${f[c]}`)]),j(300),...M(),...q(c,i))}),e.step({title:`답: ${h(f)} (칸 ${t}번 더함)`,codeHighlights:x.done,...o(),answer:f,isKeyframe:!0}),e.phase(`답 확인`,`답은 맞습니다. 하지만 칸을 ${t}번 더했고, 누적 합은 ${l+u}번이면 됩니다.`),e.do(N(`칸을 ${t}번 더함 (누적 합은 ${l+u}번)`)),e.phase(`최대 입력`,`수 100,000개, 질문 100,000개에서 질문마다 100,000칸을 더하면 10^10, 곧 100억 번이라 시간 안에 끝나지 않습니다.`),e.do(N(`N = M = 100,000 → 최대 100억 번`)),U(e.finish())}var Q={id:`range-sum`,title:`구간 합 구하기 4`,level:`S3`,category:`two-pointer`,sourceUrl:`https://www.acmicpc.net/problem/11659`,description:{summary:`수 N개가 한 줄로 놓여 있고, 질문이 M개 들어옵니다. 질문 하나는 i와 j이고, i번째 수부터 j번째 수까지를 모두 더한 값을 묻습니다. 질문마다 그 합을 차례로 구해 한 줄에 하나씩 출력합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력은 첫 줄에 수의 개수 N과 질문의 개수 M, 둘째 줄에 수 N개, 다음 M줄에 질문 i와 j`,`수의 개수 N은 1 이상 100,000 이하, 질문의 개수 M도 1 이상 100,000 이하`,`각 수는 1,000 이하의 자연수`,`각 질문은 1 ≤ i ≤ j ≤ N`,`질문마다 i번째부터 j번째 수까지의 합을 한 줄에 하나씩 출력`,`시간 제한 1초, 메모리 제한 256MB`],examples:[{input:`5 3
5 4 3 2 1
1 3
2 4
5 5`,output:`12
9
1`}]},keyIntuitions:[`질문마다 칸을 처음부터 더하면 최악에 100,000 × 100,000 = 100억 번입니다. 질문끼리 같은 칸을 계속 다시 더하는 것이 낭비입니다.`,`앞에서부터의 합 prefix[k](앞의 k개 수의 합)를 한 번만 만들어 두면, i번째부터 j번째까지의 합은 prefix[j] − prefix[i−1] 하나로 나옵니다. 앞의 합에서 필요 없는 앞부분을 빼는 것입니다.`,`블록으로 묶어 두는 방법도 맞지만 질문마다 √N칸 정도를 더해야 합니다. 대신 수가 바뀌는 문제로 넓히기는 쉽습니다. 이 문제처럼 수가 바뀌지 않으면 누적 합이 가장 빠르고 단순합니다.`],demo:{input:[s,c],label:`수 ${h(s)}, 질문 ${c.map(([e,t])=>`(${e}, ${t})`).join(`, `)}`},workUnit:`더하거나 뺀 횟수`,approaches:[{id:`range-prefix`,name:`누적 합`,rank:`BEST`,timeComplexity:`O(N + M)`,spaceComplexity:`O(N)`,verdict:`앞에서부터의 합을 한 번 만들고, 질문마다 두 칸을 빼서 답하는 풀이입니다.`,pros:[`준비에 N번, 질문마다 빼기 한 번이라 N, M이 100,000이어도 20만 번 남짓한 계산으로 끝납니다.`,`코드가 짧고, 구간 합이 나오는 문제 어디서나 같은 모양으로 씁니다.`,`질문 순서나 구간 길이에 상관없이 시간이 같습니다.`],cons:[`prefix[0] = 0을 빼먹으면 1번째부터 시작하는 질문에서 i − 1 = 0 칸을 찾지 못합니다.`,`수가 중간에 바뀌면 그 뒤의 prefix를 모두 고쳐야 해서, 그런 문제에는 맞지 않습니다.`],whyThisRank:`질문이 몇 개든 앞의 합 한 줄을 재활용하니 가장 빠르고 가장 짧습니다. 합을 한 번 만들어 두고 두 칸의 차로 답한다는 생각은 구간 합 문제의 기본 도구입니다.`,code:g,visualize:Y},{id:`range-block`,name:`블록 합 (제곱근 분할)`,rank:`ALTERNATIVE`,timeComplexity:`O(N + M√N)`,spaceComplexity:`O(√N)`,verdict:`수를 약 √N칸씩 블록으로 묶어 블록 합을 구해 두고, 질문은 양 끝 자투리 칸과 가운데 블록들을 더해 답하는 풀이입니다.`,pros:[`칸을 하나씩 더하는 함정보다 질문마다 더하는 양이 √N 수준으로 훨씬 적습니다.`,`수 하나가 바뀌면 그 칸이 든 블록 합 하나만 고치면 되어, 값이 바뀌는 문제로 넓히기 쉽습니다.`],cons:[`질문마다 √N번 정도를 더해야 해서, 값이 바뀌지 않는 이 문제에서는 누적 합보다 느립니다.`,`통째로 들어가는 블록이 없는 경우, 왼쪽과 오른쪽 자투리의 경계를 맞추는 코드에서 한 칸 어긋나기 쉽습니다.`],whyThisRank:`답은 같지만 질문마다 O(√N)을 쓰므로 O(1)인 누적 합보다 손해입니다. 값이 바뀌지 않는 이 문제에서는 블록의 장점인 수정이 쓰이지 않아 정석이 되지 못합니다.`,code:v,visualize:X},{id:`range-loop`,name:`질문마다 칸을 처음부터 더하기`,rank:`TRAP`,trap:`slow`,timeComplexity:`O(N × M)`,spaceComplexity:`O(1)`,verdict:`질문마다 i번째부터 j번째까지 칸을 하나씩 더하면 맞지만, 최대 입력에서는 100억 번 더해야 해서 끝나지 않습니다.`,pros:[`생각하기 가장 쉽고 틀릴 곳이 거의 없습니다.`,`수와 질문이 적을 때는 충분히 빠릅니다.`],cons:[`N, M이 100,000이면 질문마다 최대 100,000칸, 모두 10^10번이라 1초 안에 끝나지 않습니다.`,`질문끼리 겹치는 칸을 매번 처음부터 다시 더합니다.`],whyThisRank:`같은 수열에 질문이 여러 번 들어온다는 신호를 놓친 풀이입니다. 앞에서부터의 합을 한 번 만들어 두면 질문마다 칸을 더하지 않고 같은 답을 얻습니다.`,code:b,visualize:Z}],checks:{cases:[{args:[[5,4,3,2,1],[[1,3],[2,4],[5,5]]],expected:[12,9,1]},{args:[s,c],expected:f},{args:[[7],[[1,1]]],expected:[7]},{args:[[1e3,1e3],[[1,2],[1,1],[2,2]]],expected:[2e3,1e3,1e3]},{args:[[1,2,3,4,5,6,7,8,9],[[1,9],[3,7],[4,6],[1,3],[7,9],[5,5]]],expected:[45,25,15,6,24,5]},{args:[[3,1,4,1,5,9,2,6,5,3],[[10,10],[1,1],[2,9],[6,10]]],expected:[3,3,33,25]}],random:e=>{let t=1+Math.floor(e()*10);return[Array.from({length:t},()=>1+Math.floor(e()*1e3)),Array.from({length:1+Math.floor(e()*6)},()=>{let n=1+Math.floor(e()*t),r=1+Math.floor(e()*t);return[Math.min(n,r),Math.max(n,r)]})]}}};export{Q as default};