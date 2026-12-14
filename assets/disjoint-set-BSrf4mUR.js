import{n as e,t}from"./index-B4U-RgwS.js";import{a as n,c as r,i,l as a,r as o}from"./shared-CL29HWIp.js";import{t as s}from"./lane-BzDhdR3X.js";var c=7,l=8,u=[[0,1,0],[0,2,1],[0,3,2],[0,4,3],[0,5,4],[0,6,5],[1,0,6],[1,1,6],[1,0,7],[1,2,6],[0,7,0],[1,0,7]],d=u.length,f={python:`def solution(n, ops):
    parent = list(range(n + 1))

    def find(x):
        root = x
        while parent[root] != root:  # 루트까지 올라갑니다
            root = parent[root]
        while parent[x] != root:  # 지나온 칸을 루트에 바로 붙입니다(경로 압축)
            parent[x], x = root, parent[x]
        return root

    answer = []
    for cmd, a, b in ops:
        ra, rb = find(a), find(b)
        if cmd == 0:
            if ra != rb:  # 서로 다른 집합이면 루트끼리 잇습니다
                parent[rb] = ra
        else:
            answer.append('YES' if ra == rb else 'NO')
    return answer`,javascript:`function solution(n, ops) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);

  const find = (x) => {
    let root = x;
    while (parent[root] !== root) root = parent[root]; // 루트까지 올라갑니다
    while (parent[x] !== root) { // 지나온 칸을 루트에 바로 붙입니다(경로 압축)
      const next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  };

  const answer = [];
  for (const [cmd, a, b] of ops) {
    const ra = find(a);
    const rb = find(b);
    if (cmd === 0) {
      if (ra !== rb) parent[rb] = ra; // 서로 다른 집합이면 루트끼리 잇습니다
    } else {
      answer.push(ra === rb ? 'YES' : 'NO');
    }
  }
  return answer;
}`},p={start:i(f,[`parent = list(range`,`answer = []`],[`const parent = Array.from`,`const answer = []`]),find:(e,t)=>i(f,[`ra, rb = find(a), find(b)`,`root = x`,`while parent[root] != root`,...t?[`root = parent[root]`]:[`return root`]],[e===`a`?`const ra = find(a)`:`const rb = find(b)`,`let root = x`,`while (parent[root] !== root)`,...t?[]:[`return root`]]),squash:i(f,[`while parent[x] != root`,`parent[x], x = root, parent[x]`],[`while (parent[x] !== root)`,`const next = parent[x]`,`parent[x] = root`,`x = next`]),link:i(f,[`if cmd == 0`,`if ra != rb`,`parent[rb] = ra`],[`if (cmd === 0)`,`if (ra !== rb) parent[rb] = ra`]),same:i(f,[`if cmd == 0`,`if ra != rb`],[`if (cmd === 0)`,`if (ra !== rb)`]),verdict:i(f,[`answer.append`],[`answer.push`]),done:i(f,[`return answer`],[`return answer`])},m={python:`def solution(n, ops):
    group = list(range(n + 1))  # group[x] = x가 든 집합의 번호표
    members = [[i] for i in range(n + 1)]  # members[번호표] = 그 집합의 원소들

    answer = []
    for cmd, a, b in ops:
        ga, gb = group[a], group[b]
        if cmd == 0:
            if ga != gb:
                if len(members[ga]) < len(members[gb]):  # 적은 쪽을 큰 쪽으로 옮깁니다
                    ga, gb = gb, ga
                for x in members[gb]:
                    group[x] = ga  # 번호표를 다시 붙입니다
                members[ga].extend(members[gb])
                members[gb] = []
        else:
            answer.append('YES' if ga == gb else 'NO')
    return answer`,javascript:`function solution(n, ops) {
  const group = Array.from({ length: n + 1 }, (_, i) => i); // group[x] = x가 든 집합의 번호표
  const members = Array.from({ length: n + 1 }, (_, i) => [i]); // members[번호표] = 그 집합의 원소들

  const answer = [];
  for (const [cmd, a, b] of ops) {
    let ga = group[a];
    let gb = group[b];
    if (cmd === 0) {
      if (ga !== gb) {
        if (members[ga].length < members[gb].length) [ga, gb] = [gb, ga]; // 적은 쪽을 큰 쪽으로 옮깁니다
        for (const x of members[gb]) {
          group[x] = ga; // 번호표를 다시 붙입니다
          members[ga].push(x);
        }
        members[gb] = [];
      }
    } else {
      answer.push(ga === gb ? 'YES' : 'NO');
    }
  }
  return answer;
}`},h={start:i(m,[`group = list(range`,`members = [[i]`,`answer = []`],[`const group = Array.from`,`const members = Array.from`,`const answer = []`]),read:i(m,[`ga, gb = group[a], group[b]`],[`let ga = group[a]`,`let gb = group[b]`]),same:i(m,[`ga, gb = group[a], group[b]`,`if cmd == 0`,`if ga != gb`],[`let ga = group[a]`,`let gb = group[b]`,`if (cmd === 0)`,`if (ga !== gb)`]),pick:i(m,[`if ga != gb`,`if len(members[ga]) < len(members[gb])`],[`if (ga !== gb)`,`if (members[ga].length < members[gb].length)`]),move:i(m,[`for x in members[gb]`,`group[x] = ga`,`members[ga].extend`,`members[gb] = []`],[`for (const x of members[gb])`,`group[x] = ga`,`members[ga].push(x)`,`members[gb] = []`]),verdict:i(m,[`ga, gb = group[a], group[b]`,`answer.append`],[`let ga = group[a]`,`let gb = group[b]`,`answer.push`]),done:i(m,[`return answer`],[`return answer`])},g={python:`# 주의: 경로 압축 없이 루트만 이어 붙이는 풀이입니다. 답은 맞지만 사슬이 길어지면 느립니다
def solution(n, ops):
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:  # 루트까지 한 칸씩 올라갑니다(압축 없음)
            x = parent[x]
        return x

    answer = []
    for cmd, a, b in ops:
        ra, rb = find(a), find(b)
        if cmd == 0:
            if ra != rb:  # 서로 다른 집합이면 루트끼리 잇습니다
                parent[rb] = ra
        else:
            answer.append('YES' if ra == rb else 'NO')
    return answer`,javascript:`// 주의: 경로 압축 없이 루트만 이어 붙이는 풀이입니다. 답은 맞지만 사슬이 길어지면 느립니다
function solution(n, ops) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);

  const find = (x) => {
    while (parent[x] !== x) x = parent[x]; // 루트까지 한 칸씩 올라갑니다(압축 없음)
    return x;
  };

  const answer = [];
  for (const [cmd, a, b] of ops) {
    const ra = find(a);
    const rb = find(b);
    if (cmd === 0) {
      if (ra !== rb) parent[rb] = ra; // 서로 다른 집합이면 루트끼리 잇습니다
    } else {
      answer.push(ra === rb ? 'YES' : 'NO');
    }
  }
  return answer;
}`},_={start:i(g,[`parent = list(range`,`answer = []`],[`const parent = Array.from`,`const answer = []`]),find:(e,t)=>i(g,[`ra, rb = find(a), find(b)`,`while parent[x] != x`,...t?[`x = parent[x]`]:[`return x`]],[e===`a`?`const ra = find(a)`:`const rb = find(b)`,`while (parent[x] !== x)`,...t?[]:[`return x`]]),link:i(g,[`if cmd == 0`,`if ra != rb`,`parent[rb] = ra`],[`if (cmd === 0)`,`if (ra !== rb) parent[rb] = ra`]),same:i(g,[`if cmd == 0`,`if ra != rb`],[`if (cmd === 0)`,`if (ra !== rb)`]),verdict:i(g,[`answer.append`],[`answer.push`]),done:i(g,[`return answer`],[`return answer`])},v=500,y=312,b={x:0,y:0,w:v,h:y},x=50,S=58,C=22,w=64,T=114,E=218,D=268,O=e=>({x:C+e*S,y:w,w:x,h:x}),k=e=>C+e*S+x/2,A=e=>`v:${e}`,j=e=>`p:${e}`;function M(e,t){if(e===t)return[];let n=Math.abs(t-e),r=124+9*n+2*e,i=k(t)+(e<t?-1:1)*Math.min(16,4+2*n);return[[k(e),T],[k(e),r],[i,r],[i,T]]}var N={id:`ans`,x:96,y:D,slotW:56,slotH:30,gap:6,max:6};function P(e){let t=[{id:`op`,kind:`token`,rect:{x:8,y:10,w:300,h:32},tone:`plain`,text:`연산 ${d}개, 시작 전`}];if(e===`forest`)for(let e=0;e<l;e++)t.push({id:j(e),kind:`line`,rect:b,tone:`trail`,points:[]});for(let n=0;n<l;n++)t.push({id:A(n),kind:`cell`,rect:O(n),tone:`plain`,text:String(n),sub:e===`forest`?`루트`:`집합 ${n}`});return t.push({id:`legend`,kind:`text`,rect:{x:8,y:E,w:484,h:24},tone:`muted`,text:e===`forest`?`선은 칸에서 부모 칸으로 이어집니다. 선이 없는 칸이 루트입니다.`:`칸 아래 글씨는 그 원소가 든 집합의 번호표입니다.`}),t.push({id:`res-label`,kind:`text`,rect:{x:8,y:D,w:84,h:30},tone:`muted`,text:`확인 결과`}),{width:v,height:y,items:t}}var F=e=>({type:`wait`,ms:e}),I=e=>({type:`focus`,ids:e}),L=(e,t)=>({type:`set`,id:A(e),patch:t}),R=(e,[t,n,r])=>`연산 ${e+1}/${d}: ${t} ${n} ${r} (${t===0?`합치기`:`확인`})`,z=e=>e?`good`:`queued`;function B(n){for(let r of n.steps){let n=e(r);r.phases.forEach((e,i)=>{let a=n.phases[i],o=i<r.phases.length-1?140:r.isKeyframe?t:320,s=20*[...e.caption].length;if(a.end-a.start+o>=s)return;let c=Math.max(a.start,...a.actions.map(e=>e.start+e.duration))-a.start;e.actions.push(F(Math.ceil(s-o-c)))})}return n}function V(e,t,n){let i=[...t].map(([e,t])=>({type:`set`,id:e,patch:{tone:t}}));return t.clear(),r([{type:`set`,id:`op`,patch:{text:e},pop:!0},{type:`clearMarks`},...i,n.length?I(n):{type:`unfocus`}])}var H=e=>r([{type:`clearMarks`},I(e)]),U=(e,t,n,r)=>e===t?[]:[{type:`arrow`,from:A(e),to:A(t),verdict:n,label:r}];function W(e){let t=e?p:_,n=new a(P(`forest`)),i=new s(n,N),o=Array.from({length:l},(e,t)=>t),f=[],m=new Map,h=0,g={cmd:`-`,a:`-`,b:`-`,ra:`-`,rb:`-`},v=()=>({work:h,variables:{...g,parent:`[${o.join(`, `)}]`,answer:`[${f.join(`, `)}]`}}),y=e=>o[e]===e?`루트`:`부모 ${o[e]}`,b=t=>{let n=[t];for(;o[n.at(-1)]!==n.at(-1);)n.push(o[n.at(-1)]);let r=n.at(-1),i=e?n.slice(0,-1).filter(e=>o[e]!==r):[];for(let e of i)o[e]=r;return h+=n.length+i.length,{x:t,path:n,root:r,fixed:i}},x=e=>{let t=e.length-1,n=e.slice(1).map((n,r)=>({type:`arrow`,from:A(e[r]),to:A(n),verdict:r===t-1?`good`:`seen`,label:r===t-1?`루트 ↑${t}`:`↑${r+1}`}));return t>3?r(n):n};n.step({title:e?`원소마다 자기 자신을 부모로 두고 시작`:`원소마다 자기 자신을 부모로 두고 시작(압축 없음)`,codeHighlights:t.start,...v()}),n.phase(`준비`,`원소 0~${c}번이 각각 부모가 자기 자신인 집합 ${l}개로 시작합니다.`,t.start),n.do(F(500)),u.forEach((e,a)=>{let[s,c,l]=e,u=b(c),d=b(l),_=u.root===d.root,S=s===0&&!_;S&&(o[d.root]=u.root,h++);let C=_?`YES`:`NO`;s===1&&f.push(C),g={cmd:String(s),a:String(c),b:String(l),ra:String(u.root),rb:String(d.root)};let w,T;s===1?(w=`연산 ${a+1}: ${c}번과 ${l}번 확인 — ${C}`,T=t.verdict):S?(w=`연산 ${a+1}: ${c}번과 ${l}번 합치기 — 루트 ${d.root}번을 ${u.root}번 밑에 붙임`,T=t.link):(w=`연산 ${a+1}: ${c}번과 ${l}번은 이미 같은 집합 — 그대로 둠`,T=t.same),n.step({title:w,codeHighlights:T,...v()});let E=(i,o,s)=>{let c=i.path.length-1,l=i.path.map(A);if(n.phase(`${o}의 루트 찾기`,c?`${i.x}번에서 부모를 ${c}칸 따라 올라가 루트 ${i.root}번을 찾았습니다.`:`${i.x}번은 부모가 자기 자신이라 루트입니다.`,t.find(o,c)),n.do(...s?V(R(a,e),m,l):H(l),...x(i.path)),!i.fixed.length)return;n.phase(`${o} 경로 압축`,`지나온 ${i.fixed.join(`, `)}번 칸을 루트 ${i.root}번에 바로 붙입니다.`,p.squash);let u=i.fixed.flatMap(e=>(m.set(j(e),`trail`),[{type:`set`,id:j(e),patch:{points:M(e,i.root),tone:`path`}},L(e,{sub:y(e)})]));n.do(...r(u))};E(u,`a`,!0),E(d,`b`,!1),s===1?(n.phase(`판정`,_?`루트가 둘 다 ${u.root}번이라 YES를 적습니다.`:`루트가 ${u.root}번과 ${d.root}번으로 달라 NO를 적습니다.`,t.verdict),n.do(...H([A(c),A(l)]),..._?U(c,l,`good`,`같은 루트 ${u.root}`):U(u.root,d.root,`bad`,`루트 ${u.root} ≠ ${d.root}`)),i.push({id:`r${a}`,text:C,tone:z(_)},`op`)):S?(n.phase(`합치기`,`루트 ${d.root}번을 루트 ${u.root}번 밑에 붙입니다.`,t.link),m.set(j(d.root),`trail`),n.do(...H([A(u.root),A(d.root)]),...r([{type:`set`,id:j(d.root),patch:{points:M(d.root,u.root),tone:`path`}},L(d.root,{sub:`부모 ${u.root}`})]))):(n.phase(`이미 같은 집합`,`두 루트가 같은 ${u.root}번이라 그대로 둡니다.`,t.same),n.do(...H([A(u.root)])))});let S=o.flatMap((e,t)=>e===t?[t]:[]),C=`연산 ${d}개를 모두 처리했습니다. 확인 결과는 ${f.join(`, `)}입니다.`;if(n.step({title:`연산 끝 — 확인 결과 ${f.join(`, `)}`,codeHighlights:t.done,...v(),answer:f,isKeyframe:!0}),e)n.phase(`결과 확인`,`${C} 칸을 ${h}번 들여다보거나 고쳤습니다.`,t.done),n.do(...V(`연산 ${d}개 처리 끝`,m,[]),...r(S.map(e=>L(e,{tone:`good`})),!0));else{let e=G();n.phase(`결과 확인`,`정석은 ${e}번인데 이 풀이는 ${h}번입니다. 최대 입력(연산 10만 개)이면 사슬 5만 칸을 5만 번 올라 약 25억 번이 됩니다.`,t.done);let i=[{type:`remove`,id:`legend`},{type:`add`,item:{id:`best`,kind:`token`,rect:{x:40,y:212,w:200,h:30},tone:`good`,text:`정석 ${e}번`}},{type:`add`,item:{id:`mine`,kind:`token`,rect:{x:260,y:212,w:200,h:30},tone:`bad`,text:`이 풀이 ${h}번`}}];n.do(...V(`연산 ${d}개 처리 끝`,m,[]),...r(i,!0))}return B(n.finish())}var G=()=>W(!0).steps.at(-1).work;function K(){let e=new a(P(`label`)),t=new s(e,N),i=Array.from({length:l},(e,t)=>t),f=Array.from({length:l},(e,t)=>[t]),p=[],m=new Map,g=0,_={cmd:`-`,a:`-`,b:`-`,ga:`-`,gb:`-`},v=()=>({work:g,variables:{..._,group:`[${i.join(`, `)}]`,members:`[${f.map(e=>`[${e.join(`,`)}]`).join(`, `)}]`,answer:`[${p.join(`, `)}]`}});return e.step({title:`원소마다 자기 번호를 집합 번호표로 두고 시작`,codeHighlights:h.start,...v()}),e.phase(`준비`,`원소 0~${c}번이 각각 번호표가 자기 번호인 집합 ${l}개로 시작합니다.`,h.start),e.do(F(500)),u.forEach((a,s)=>{let[c,l,u]=a,d=i[l],y=i[u],b=d,x=y,S=d===y;g+=2;let C=c===0&&!S,w=f[d].length,T=f[y].length;C&&w<T&&([d,y]=[y,d]);let[E,D]=[d,y],O=C?[...f[D]]:[];for(let e of O)i[e]=E,f[E].push(e);C&&(f[D]=[],g+=O.length);let k=S?`YES`:`NO`;c===1&&p.push(k),_={cmd:String(c),a:String(l),b:String(u),ga:String(C?E:b),gb:String(C?D:x)};let j,M;c===1?(j=`연산 ${s+1}: ${l}번과 ${u}번 확인 — ${k}`,M=h.verdict):C?(j=`연산 ${s+1}: ${l}번과 ${u}번 합치기 — 집합 ${D}의 원소 ${O.length}개를 집합 ${n(E)} 옮김`,M=h.move):(j=`연산 ${s+1}: ${l}번과 ${u}번은 이미 같은 집합 — 그대로 둠`,M=h.same),e.step({title:j,codeHighlights:M,...v()});let N=U(l,u,c===1?S?`good`:`bad`:S?`seen`:`new`,S?`같은 집합 ${b}`:`집합 ${b} ≠ ${x}`);if(c===1){e.phase(`판정`,S?`둘 다 집합 ${b}에 있어 YES를 적습니다.`:`집합이 ${o(b,`과`,`와`)} ${n(x)} 달라 NO를 적습니다.`,h.verdict),e.do(...V(R(s,a),m,[A(l),A(u)]),...N),t.push({id:`r${s}`,text:k,tone:z(S)},`op`);return}if(e.phase(`번호표 읽기`,S?`${l}번과 ${u}번은 둘 다 집합 ${b}에 있어 그대로 둡니다.`:`${l}번은 집합 ${b}, ${u}번은 집합 ${x}에 있습니다.`,S?h.same:h.read),e.do(...V(R(s,a),m,[A(l),A(u)]),...N),!C)return;let P=w===T;e.phase(`작은 쪽 고르기`,P?`두 집합의 원소가 ${O.length}개로 같아 ${D}번 집합을 옮깁니다.`:`${D}번 집합은 원소 ${O.length}개, ${E}번 집합은 ${f[E].length-O.length}개라 작은 쪽을 옮깁니다.`,h.pick),e.do(...H(O.map(A))),e.phase(`번호표 다시 붙이기`,`${O.join(`, `)}번 원소의 집합을 ${n(E)} 고칩니다.`,h.move);for(let e of O)m.set(A(e),`plain`);e.do(...r(O.map(e=>L(e,{tone:`good`,sub:`집합 ${E}`}))))}),e.step({title:`연산 끝 — 확인 결과 ${p.join(`, `)}`,codeHighlights:h.done,...v(),answer:p,isKeyframe:!0}),e.phase(`결과 확인`,`확인 결과는 ${p.join(`, `)}입니다. 칸을 ${g}번 들여다보거나 고쳤지만, 큰 집합끼리 합치면 작은 쪽 원소를 모두 옮겨 적어야 합니다.`,h.done),e.do(...V(`연산 ${d}개 처리 끝`,m,[])),B(e.finish())}var q={id:`disjoint-set`,title:`집합의 표현`,level:`G5`,category:`graph`,sourceUrl:`https://www.acmicpc.net/problem/1717`,description:{summary:`처음에는 0부터 n까지의 수가 각각 따로 한 집합씩 있습니다. 연산이 차례로 주어집니다. 합치기 연산은 두 수가 든 집합을 하나로 합치고, 확인 연산은 두 수가 같은 집합에 있는지 묻습니다. 확인 연산마다 같으면 YES, 아니면 NO를 차례로 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력은 첫 줄에 n과 연산 수 m, 다음 m줄에 연산 "명령 a b"`,`n은 1 이상 1,000,000 이하, m은 1 이상 100,000 이하`,`명령 0은 a가 든 집합과 b가 든 집합을 합치고, 명령 1은 a와 b가 같은 집합인지 확인`,`a와 b는 0 이상 n 이하의 정수이고, 서로 같을 수도 있음`,`확인 연산마다 같으면 YES(또는 yes), 아니면 NO(또는 no)를 한 줄에 하나씩 출력`,`시간 제한 2초, 메모리 제한 128MB`],examples:[{input:`7 8
0 1 3
1 1 7
0 7 6
1 7 1
0 3 7
0 4 2
0 1 1
1 1 1`,output:`NO
NO
YES`}]},keyIntuitions:[`"같은 집합인가"는 집합마다 대표(루트) 하나를 정해 두고, 두 수의 대표가 같은지만 보면 됩니다. 수마다 부모 칸 하나를 두고 부모를 따라 올라가면 대표를 찾을 수 있습니다.`,`합칠 때는 두 대표 가운데 하나를 다른 쪽 밑에 붙이기만 하면 됩니다. 원소를 하나하나 옮기지 않으니 합치기가 한 칸 고치는 일로 끝납니다.`,`이어 붙이기만 하면 부모 사슬이 한 줄로 길어져 확인마다 끝까지 올라갑니다. 대표를 찾은 김에 지나온 칸을 대표에 바로 붙이면(경로 압축) 같은 길을 다시 오르지 않습니다.`],demo:{input:[c,u],label:`원소 0~${c}, 연산 ${d}개: 앞 6개로 0 → 1 → … → 6 사슬을 만들고, 사슬 아래쪽을 되풀이해 확인`},workUnit:`칸을 들여다보거나 고친 횟수`,approaches:[{id:`disjoint-set-find`,name:`유니온 파인드 (경로 압축)`,rank:`BEST`,timeComplexity:`O(n + m log n)`,spaceComplexity:`O(n)`,verdict:`수마다 부모 칸을 두고, 대표를 찾으며 지나온 칸을 대표에 바로 붙이는 정석 풀이입니다.`,pros:[`합치기는 두 대표를 잇는 한 칸 수정이라 집합이 아무리 커도 원소를 옮기지 않습니다.`,`경로 압축 덕에 한 번 올라간 길은 다음부터 대표 바로 아래라 한두 칸이면 됩니다.`,`부모 배열 하나로 끝나서 메모리가 작고 코드가 짧습니다.`],cons:[`대표를 찾는 find 함수를 반복문으로 써야 합니다. 재귀로 쓰면 사슬이 길 때 Python에서 재귀 깊이 제한에 걸립니다.`],whyThisRank:`합치기와 확인이 모두 거의 한두 칸 일이라, 연산 10만 개와 원소 100만 개 입력을 넉넉히 시간 안에 처리하는 표준 해법입니다.`,code:f,visualize:()=>W(!0)},{id:`disjoint-set-label`,name:`집합 번호표 다시 붙이기`,rank:`ALTERNATIVE`,timeComplexity:`O(n + m log m)`,spaceComplexity:`O(n)`,verdict:`원소마다 집합 번호표를 적어 두고, 합칠 때 작은 집합의 원소들 번호표를 큰 집합 번호로 고쳐 적습니다.`,pros:[`확인은 번호표 두 개를 비교하는 한 번으로 끝나서 부모를 따라 올라갈 필요가 없습니다.`,`작은 쪽을 큰 쪽으로 옮기면 한 원소가 옮겨질 때마다 집합 크기가 두 배 이상 되어, 전체 옮김은 O(m log m)로 묶입니다.`],cons:[`합칠 때 작은 집합의 원소를 모두 옮겨 적고, 집합마다 원소 목록을 따로 들고 있어야 합니다.`,`원소 100만 개 입력에서는 원소 목록 100만 개를 만드는 메모리와 시간이 유니온 파인드보다 훨씬 큽니다.`],whyThisRank:`답은 맞고 상한도 O(m log m)로 묶이지만, 부모 칸 하나만 고치면 되는 유니온 파인드보다 합칠 때 옮겨 적는 일과 메모리가 더 듭니다.`,code:m,visualize:K},{id:`disjoint-set-chain`,name:`경로 압축 없는 유니온 파인드`,rank:`TRAP`,trap:`slow`,timeComplexity:`O(n + m × n)`,spaceComplexity:`O(n)`,verdict:`대표만 이어 붙이고 압축을 하지 않으면 부모 사슬이 한 줄로 길어져, 확인마다 끝까지 올라가느라 시간 초과가 납니다.`,pros:[`유니온 파인드 뼈대에서 압축 두 줄만 빼서 코드가 가장 짧고, 답은 항상 맞습니다.`],cons:[`"k번을 k − 1번과 합치기"를 되풀이하면 대표가 계속 위로 얹혀 사슬이 한 줄로 늘어납니다.`,`사슬 아래쪽 원소를 확인할 때마다 사슬 전체를 올라가서, 연산 10만 개면 사슬 5만 칸을 5만 번 올라 약 25억 번이 됩니다.`],whyThisRank:`합치기가 가볍다는 이유로 압축을 빼기 쉽지만, 사슬이 길어지는 순서의 입력을 만나면 확인마다 사슬 길이만큼 걸려 2초 안에 끝나지 않습니다.`,code:g,visualize:()=>W(!1)}],checks:{cases:[{args:[7,[[0,1,3],[1,1,7],[0,7,6],[1,7,1],[0,3,7],[0,4,2],[0,1,1],[1,1,1]]],expected:[`NO`,`NO`,`YES`]},{args:[1,[[1,0,1],[1,0,0],[1,1,1]]],expected:[`NO`,`YES`,`YES`]},{args:[4,[[1,0,4]]],expected:[`NO`]},{args:[3,[[0,2,2],[1,2,2],[0,0,3],[1,3,0],[1,0,2]]],expected:[`YES`,`YES`,`NO`]},{args:[5,[[0,0,1],[0,1,2],[0,2,3],[0,3,4],[1,0,4],[1,4,0]]],expected:[`YES`,`YES`]},{args:[c,u],expected:[`YES`,`YES`,`NO`,`YES`,`YES`]}],random:e=>{let t=t=>Math.floor(e()*t),n=1+t(8),r=Array.from({length:1+t(10)},()=>[t(2),t(n+1),t(n+1)]);return r[t(r.length)][0]=1,[n,r]}}};export{q as default};