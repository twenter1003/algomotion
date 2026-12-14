import{n as e,t}from"./index-B4U-RgwS.js";import{a as n,c as r,i,l as a,r as o}from"./shared-CL29HWIp.js";var s=[5,8,2,6,3,6,9,7],c=s.length,l=s.map(()=>1);s.forEach((e,t)=>s.slice(0,t).forEach((n,r)=>{n<e&&(l[t]=Math.max(l[t],l[r]+1))}));var u=Math.max(...l),d=[];for(let e=l.indexOf(u);e>=0;e=s.findLastIndex((t,n)=>n<e&&t<s[e]&&l[n]===l[e]-1))d.unshift(e);var f=[];s.forEach((e,t)=>{(!f.length||e>s[f.at(-1)])&&f.push(t)});var p={python:`def solution(a):
    n = len(a)
    dp = [1] * n  # dp[i] = a[i]로 끝나는 가장 긴 증가 부분 수열의 길이 (혼자만 고르면 1)

    for i in range(n):
        for j in range(i):
            if a[j] < a[i]:  # 더 작은 앞쪽 수에만 이어 붙일 수 있음 (같은 값은 안 됨)
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)`,javascript:`function solution(a) {
  const n = a.length;
  const dp = Array(n).fill(1); // dp[i] = a[i]로 끝나는 가장 긴 증가 부분 수열의 길이 (혼자만 고르면 1)

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (a[j] < a[i]) { // 더 작은 앞쪽 수에만 이어 붙일 수 있음 (같은 값은 안 됨)
        dp[i] = Math.max(dp[i], dp[j] + 1);
      }
    }
  }

  return Math.max(...dp);
}`},m={start:i(p,[`n = len(a)`,`dp = [1] * n`],[`const n = a.length`,`const dp = Array(n)`]),init:i(p,[`dp = [1] * n`],[`const dp = Array(n)`]),head:i(p,[`for i in range(n)`],[`for (let i = 0; i < n`]),look:i(p,[`for j in range(i)`,`if a[j] < a[i]`],[`for (let j = 0`,`if (a[j] < a[i])`]),put:i(p,[`dp[i] = max(dp[i], dp[j] + 1)`],[`dp[i] = Math.max(dp[i], dp[j] + 1)`]),done:i(p,[`return max(dp)`],[`return Math.max(...dp)`])},h={python:`def solution(a):
    tails = []  # tails[k] = 길이 k + 1짜리 증가 부분 수열이 끝날 수 있는 가장 작은 값

    for v in a:
        lo, hi = 0, len(tails)  # tails에서 v 이상인 첫 자리를 이분 탐색
        while lo < hi:
            mid = (lo + hi) // 2
            if tails[mid] < v:
                lo = mid + 1
            else:
                hi = mid
        if lo == len(tails):
            tails.append(v)  # 모두 v보다 작음: 더 긴 수열이 생김
        else:
            tails[lo] = v  # 같은 길이를 더 작은 끝값으로 만들 수 있음

    return len(tails)`,javascript:`function solution(a) {
  const tails = []; // tails[k] = 길이 k + 1짜리 증가 부분 수열이 끝날 수 있는 가장 작은 값

  for (const v of a) {
    let lo = 0;
    let hi = tails.length; // tails에서 v 이상인 첫 자리를 이분 탐색
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < v) {
        lo = mid + 1;
      } else {
        hi = mid;
      }
    }
    if (lo === tails.length) {
      tails.push(v); // 모두 v보다 작음: 더 긴 수열이 생김
    } else {
      tails[lo] = v; // 같은 길이를 더 작은 끝값으로 만들 수 있음
    }
  }

  return tails.length;
}`},g={start:i(h,[`tails = []`],[`const tails = []`]),empty:i(h,[`for v in a`,`lo, hi = 0, len(tails)`],[`for (const v of a)`,`let hi = tails.length`]),search:i(h,[`lo, hi = 0, len(tails)`,`while lo < hi`,`mid = (lo + hi) // 2`,`if tails[mid] < v`],[`let hi = tails.length`,`while (lo < hi)`,`const mid = (lo + hi) >> 1`,`if (tails[mid] < v)`]),push:i(h,[`if lo == len(tails)`,`tails.append(v)`],[`if (lo === tails.length)`,`tails.push(v)`]),swap:i(h,[`tails[lo] = v`],[`tails[lo] = v`]),done:i(h,[`return len(tails)`],[`return tails.length`])},_={python:`# 주의: 먼저 만난 큰 수를 바로 붙이면 뒤에 오는 더 긴 수열을 놓쳐 답이 틀립니다
def solution(a):
    count, last = 0, 0  # 고른 개수, 마지막으로 고른 수 (a[i] ≥ 1이라 0이면 아직 없음)

    for v in a:
        if v > last:  # 마지막에 고른 수보다 크면 바로 붙임
            count += 1
            last = v

    return count`,javascript:`// 주의: 먼저 만난 큰 수를 바로 붙이면 뒤에 오는 더 긴 수열을 놓쳐 답이 틀립니다
function solution(a) {
  let count = 0; // 고른 개수
  let last = 0; // 마지막으로 고른 수 (a[i] ≥ 1이라 0이면 아직 없음)

  for (const v of a) {
    if (v > last) { // 마지막에 고른 수보다 크면 바로 붙임
      count += 1;
      last = v;
    }
  }

  return count;
}`},v={start:i(_,[`count, last = 0, 0`],[`let count = 0`,`let last = 0`]),cmp:i(_,[`for v in a`,`if v > last`],[`for (const v of a)`,`if (v > last)`]),skip:i(_,[`if v > last`],[`if (v > last)`]),take:i(_,[`count += 1`,`last = v`],[`count += 1`,`last = v`]),done:i(_,[`return count`],[`return count`])},y=62,b=62,x=24,S=100,C=156,w=180,T=208,E=y+c*b-8,D=e=>`a:${e}`,O=e=>`b:${e}`,k=e=>({type:`wait`,ms:e}),A=()=>r([{type:`clearMarks`},{type:`unfocus`}]),j=e=>({type:`set`,id:`calc`,patch:{text:e}}),M=(e,t,n=!1)=>({type:`set`,id:e,patch:t,...n?{pop:n}:{}}),N=(e,t)=>M(e,{tone:t}),P=(...e)=>({type:`focus`,ids:e}),F=(e,t,n,r)=>({type:`arrow`,from:e,to:t,verdict:n,label:r}),I=(e,t)=>M(`len`,{text:e,...t?{tone:t}:{}},!0),L=20,R=2e3,z=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),B=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*L-a;e.end-e.start<o&&r.phases[i].actions.push(k(Math.ceil(o-z(e))))});let i=e(r),a=i.phases.at(-1),o=R-i.total;o>0&&r.phases.at(-1).actions.push(k(a.end-a.start+o-z(a)))}return n};function V(e,t,n){let r=[{id:`label:a`,kind:`text`,rect:{x:0,y:x,w:56,h:54},tone:`muted`,text:`A`},{id:`label:b`,kind:`text`,rect:{x:0,y:S,w:56,h:54},tone:`muted`,text:e}];for(let e=0;e<c;e++)r.push({id:D(e),kind:`cell`,rect:{x:y+e*b,y:x,w:54,h:54},tone:`plain`,text:String(s[e])},{id:O(e),kind:`cell`,rect:{x:y+e*b,y:S,w:54,h:54},tone:`plain`,text:``},{id:`under:${e}`,kind:`text`,rect:{x:y+e*b,y:C,w:54,h:16},tone:`muted`,text:t[e]});return r.push({id:`calc`,kind:`text`,rect:{x:0,y:w,w:E-136,h:28},text:``},{id:`len`,kind:`token`,rect:{x:E-128,y:w,w:128,h:28},tone:`chosen`,text:n}),{width:E,height:T,items:r}}var H=s.map((e,t)=>`${t}번`),U=e=>e.join(`, `);function W(){let e=new a(V(`dp`,H,`최대 길이 0`)),t=0,i=0,u={i:`-`,v:`-`,base:`-`,dp:`-`},f=()=>({work:i,variables:{i:u.i,"A[i]":u.v,"앞쪽 최대 dp":u.base,"dp[i]":u.dp,"최대 길이":t}}),p=[],h=()=>p.map(e=>N(e,`visited`));return e.step({title:`dp를 모두 1로 시작`,codeHighlights:m.start,...f()}),e.phase(`시작`,`길이 ${c}의 수열에서 값이 계속 커지는 부분 수열 중 가장 긴 것의 길이를 구합니다. 몇 칸을 건너뛰어도 되지만 순서는 지킵니다.`),e.do(j(`A에서 가장 긴 증가 부분 수열의 길이`)),e.phase(`규칙`,`dp[i]는 i번 수에서 끝나는 가장 긴 길이입니다. 앞쪽에서 더 작은 수를 찾아 그 dp에 1을 더하고, 없으면 혼자라 1입니다.`,m.init),e.do(j(`dp[i] = 1 + (더 작은 앞쪽 수의 dp 중 최댓값)`)),s.forEach((a,c)=>{let d=Array.from({length:c},(e,t)=>t),g=d.filter(e=>s[e]<a),_=d.filter(e=>s[e]===a),v=Math.max(0,...g.map(e=>l[e]));i+=c,u.i=c,u.v=a,u.base=v,u.dp=l[c];let y=l[c]>t;if(y&&(t=l[c]),e.step({title:`dp[${c}] = 1 + ${v} = ${l[c]}`,codeHighlights:c?m.put:m.init,...f()}),!c)e.phase(`앞쪽 보기`,`${c}번 수 ${o(a,`은`,`는`)} 맨 앞이라 앞쪽에 수가 없습니다.`,m.head),e.do(...r([...h(),N(D(c),`current`),N(O(c),`current`),P(D(c),O(c)),j(`${c}번 수 ${a}: 맨 앞`)]));else{let t=_.length?` 같은 값 ${a}에는 이어 붙일 수 없습니다.`:``;e.phase(`앞쪽 보기`,g.length?`앞쪽에서 ${a}보다 작은 수 ${U(g.map(e=>s[e]))}에 이어 붙일 수 있고, 그 칸의 길이는 ${U(g.map(e=>l[e]))}입니다.${t}`:`앞쪽에 ${a}보다 작은 수가 없어 ${a}에서 새로 시작합니다.${t}`,m.look),e.do(...r([...h(),N(D(c),`current`),N(O(c),`current`),P(D(c),O(c),...[...g,..._].flatMap(e=>[D(e),O(e)])),j(g.length?`${a}보다 작은 앞쪽 dp: ${U(g.map(e=>l[e]))}`:`${a}보다 작은 앞쪽 수 없음`)])),(g.length||_.length)&&e.do(...r([...g.map(e=>F(D(c),O(e),`good`,String(l[e]))),..._.map(e=>F(D(c),O(e),`bad`,`같음`))]))}e.phase(`길이 적기`,g.length?`가장 긴 길이 ${v}에 ${a} 하나를 붙여 ${o(l[c],`을`,`를`)} dp[${c}]에 적습니다.${y?` 가장 긴 길이도 ${n(l[c])} 늘어납니다.`:``}`:`이어 붙일 곳이 없어 처음 적어 둔 ${l[c]} 그대로입니다.${y?` 가장 긴 길이는 ${l[c]}입니다.`:``}`,g.length?m.put:m.init),e.do(...r([M(O(c),{text:String(l[c])},!0),j(`dp[${c}] = 1 + ${v} = ${l[c]}`)]),...y?[I(`최대 길이 ${t}`)]:[],k(300),...A()),p=[D(c),O(c)]}),u.i=u.v=u.base=u.dp=`-`,e.step({title:`답: dp의 최댓값 ${t}`,codeHighlights:m.done,...f(),answer:t,isKeyframe:!0}),e.phase(`답`,`답은 마지막 칸이 아니라 dp 전체의 최댓값 ${t}입니다. 어느 칸에서 끝나는 수열이 가장 길지는 모르기 때문입니다. 그림은 그 수열 하나입니다.`),e.do(...r([...h(),...d.flatMap(e=>[N(D(e),`path`),N(O(e),`path`)]),I(`최대 길이 ${t}`,`path`),j(`${d.map(e=>s[e]).join(` → `)}: 길이 ${t}`)])),B(e.finish())}function G(){let e=new a(V(`tails`,s.map((e,t)=>`길이 ${t+1}`),`최대 길이 0`)),t=[],i=0,l={i:`-`,v:`-`},u=()=>({work:i,variables:{i:l.i,v:l.v,tails:`[${U(t)}]`,"최대 길이":t.length}}),d=[],f=()=>d.map(e=>N(e,`visited`));return e.step({title:`tails를 비워 시작`,codeHighlights:g.start,...u()}),e.phase(`시작`,`길이 ${c}의 수열에서 값이 계속 커지는 부분 수열 중 가장 긴 것의 길이를 구합니다. 표를 칸마다 채우는 대신 길이별 끝값 표 하나만 관리합니다.`),e.do(j(`A에서 가장 긴 증가 부분 수열의 길이`)),e.phase(`규칙`,`tails[k]는 길이 k + 1짜리 증가 수열이 끝날 수 있는 가장 작은 값입니다. tails는 늘 오름차순이라 새 수의 자리를 이분 탐색으로 찾습니다.`,g.start),e.do(j(`tails = 길이별로 가장 작은 끝값`)),s.forEach((a,s)=>{let c=[],p=0,m=t.length;for(;p<m;){let e=p+m>>1;c.push({mid:e,t:t[e]}),t[e]<a?p=e+1:m=e}let h=t.length,_=t[p],v=p===h;t[p]=a,i+=c.length,l.i=s,l.v=a,e.step({title:v?`${a}: 길이 ${p+1} 자리에 새로 붙이기`:_===a?`${a}: 길이 ${p+1} 자리는 이미 ${a}`:`${a}: 길이 ${p+1} 끝값 ${_} → ${a}`,codeHighlights:v?g.push:g.swap,...u()}),e.phase(`자리 찾기`,c.length?`tails에서 ${a} 이상인 첫 자리를 이분 탐색으로 찾습니다. 길이 ${c.map(e=>e.mid+1).join(` → `)}의 끝값을 차례로 봅니다.`:`tails가 비어 있어 ${o(a,`을`,`를`)} 길이 1 자리에 놓습니다.`,c.length?g.search:g.empty),e.do(...r([...f(),N(D(s),`current`),P(D(s),...Array.from({length:h},(e,t)=>O(t))),j(c.length?`${a} 이상인 첫 자리 찾기`:`tails가 비었음`)])),c.forEach(t=>e.do(F(D(s),O(t.mid),t.t<a?`seen`:`good`,t.t<a?`${t.t} < ${a}`:`${t.t} ≥ ${a}`))),e.phase(v?`붙이기`:`바꿔 놓기`,v?`${h?`모든 끝값이 ${a}보다 작아 `:``}${o(a,`을`,`를`)} 길이 ${p+1} 자리에 새로 붙입니다.${h?` 가장 긴 길이가 ${n(p+1)} 늘어납니다.`:``}`:_===a?`길이 ${p+1} 자리의 끝값이 이미 ${a}라 그대로입니다.`:`길이 ${p+1} 자리의 ${_}보다 ${o(a,`이`,`가`)} 작아 ${_} 대신 ${o(a,`을`,`를`)} 둡니다. 같은 길이를 더 작은 끝값으로 만들 수 있게 됩니다.`,v?g.push:g.swap),e.do(...r([M(O(p),{text:String(a),tone:`current`},!0),j(v?`tails[${p}] = ${a}`:`tails[${p}]: ${_} → ${a}`)]),...v?[I(`최대 길이 ${t.length}`)]:[],k(300),...A()),d=[D(s),O(p)]}),l.i=l.v=`-`,e.step({title:`답: tails의 길이 ${t.length}`,codeHighlights:g.done,...u(),answer:t.length,isKeyframe:!0}),e.phase(`답`,`답은 tails의 길이 ${t.length}입니다. tails는 길이별 가장 작은 끝값을 모은 표라 일반적으로 실제 수열과 다를 수 있어, 수열 자체는 알 수 없고 길이만 얻습니다.`),e.do(...r([...f(),I(`최대 길이 ${t.length}`,`path`),j(`tails = [${U(t)}]: 길이 ${t.length}`)])),B(e.finish())}function K(){let e=new a(V(`count`,H,`고른 개수 0`)),t=0,i=0,l=-1,p=0,m={i:`-`,v:`-`},h=()=>({work:p,variables:{i:m.i,v:m.v,last:i||`-`,count:t}}),g=[],_=()=>g.map(e=>N(e,`visited`));e.step({title:`count = 0, last = 0으로 시작`,codeHighlights:v.start,...h()}),e.phase(`시작`,`수열을 앞에서부터 보며 마지막에 고른 수보다 큰 수가 나오면 바로 고르는 방법입니다. 길이 ${c}의 수열입니다.`),e.do(j(`마지막에 고른 수보다 크면 고른다`)),e.phase(`규칙`,`빠르고 간단해 보이지만, 지금 고른 수가 뒤의 더 긴 수열을 막을 수도 있습니다. 끝까지 해 봅니다.`,v.start),e.do(j(`고른 수 count, 마지막 수 last`)),s.forEach((a,s)=>{let c=a>i,u=i,d=l;p++,m.i=s,m.v=a,c&&(t++,i=a,l=s),e.step({title:c?u?`${u} < ${a}: 고르기`:`${a}: 첫 수라 고르기`:`${a} ≤ ${u}: 넘기기`,codeHighlights:c?v.take:v.skip,...h()}),e.phase(`비교하기`,u?`마지막에 고른 ${o(u,`과`,`와`)} ${o(s+`번 수 `+a,`을`,`를`)} 비교합니다.`:`${s}번 수 ${o(a,`은`,`는`)} 첫 수라 마지막으로 고른 수가 없어 바로 고릅니다.`,v.cmp),e.do(...r([..._(),N(D(s),`current`),P(D(s),...u?[D(d)]:[]),j(u?`${a} > ${u}?`:`${a} > 0 (고른 수 없음)`)])),u&&e.do(F(D(s),D(d),c?`good`:`bad`,c?`${a} > ${u}`:`${a} ≤ ${u}`)),e.phase(c?`고르기`:`넘기기`,c?`${o(a,`을`,`를`)} 고르고 마지막 수를 ${n(a)} 바꿉니다. 고른 개수는 ${t}개입니다.`:`${o(a,`은`,`는`)} ${u}보다 크지 않아 넘어갑니다. 고른 개수는 ${t}개 그대로입니다.`,c?v.take:v.skip),e.do(...r([N(D(s),c?`chosen`:`muted`),M(O(s),{text:String(t),tone:`visited`},!0),j(c?`last = ${a}, count = ${t}`:`넘김, count = ${t}`)]),...c?[I(`고른 개수 ${t}`)]:[],k(300),...A()),g=[]}),m.i=m.v=`-`;let y=d.filter(e=>!f.includes(e));return e.step({title:`답: ${t} (정답은 ${u})`,codeHighlights:v.done,...h(),answer:t,isKeyframe:!0}),e.phase(`답 확인`,`그리디의 답은 고른 ${U(f.map(e=>s[e]))}의 ${t}개입니다.`),e.do(j(`그리디: ${f.map(e=>s[e]).join(` → `)}, ${t}개`)),e.phase(`정답과 비교`,`${o(U(d.map(e=>s[e])),`을`,`를`)} 고르면 ${u}개입니다. 그리디는 이 수열에서 ${o(U(y.map(e=>s[e])),`을`,`를`)} 놓쳤습니다.`),e.do(...r([...f.filter(e=>!d.includes(e)).map(e=>N(D(e),`bad`)),...d.map(e=>N(D(e),`path`)),I(`정답은 ${u}`,`bad`),j(`그리디 ${t} ≠ 정답 ${u}`)])),e.phase(`이유`,`${o(s[f[1]],`을`,`를`)} 잡자 그보다 큰 수만 붙일 수 있어 ${n(U(y.map(e=>s[e])))} 이어지는 수열을 쓰지 못했습니다. 지금 붙이는 것이 늘 최선은 아닙니다.`),e.do(j(`${o(s[f[1]],`을`,`를`)} 잡아 뒤의 긴 수열을 놓침`)),B(e.finish())}var q={id:`lis`,title:`가장 긴 증가하는 부분 수열`,level:`S2`,category:`dp`,sourceUrl:`https://www.acmicpc.net/problem/11053`,description:{summary:`수열에서 몇 개를 골라 원래 순서대로 늘어놓았을 때 값이 계속 커지는 것을 증가하는 부분 수열이라 하고, 그중 가장 긴 것의 길이를 구합니다. 예를 들어 10, 20, 10, 30, 20, 50에서는 10, 20, 30, 50을 골라 길이 4입니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`수열의 크기 N은 1 이상 1,000 이하`,`수열의 원소는 1 이상 1,000 이하의 정수`,`부분 수열은 원래 순서를 지키되 붙어 있지 않아도 됨`,`값이 같은 수는 이어 붙일 수 없음 (순증가)`,`가장 긴 증가하는 부분 수열의 길이를 출력`,`시간 제한 1초, 메모리 제한 256MB`],examples:[{input:`6
10 20 10 30 20 50`,output:`4`}]},keyIntuitions:[`어느 수에서 끝나는 가장 긴 수열은, 그 앞에서 더 작은 수로 끝나는 수열 중 가장 긴 것에 자기 자신을 하나 붙인 것입니다. 그래서 dp[i] = 1 + (더 작은 앞쪽 수의 dp 중 최댓값)이고, 그런 수가 없으면 1입니다.`,`답은 마지막 칸의 dp가 아니라 dp 전체의 최댓값입니다. 가장 긴 수열이 어느 칸에서 끝날지는 알 수 없습니다.`,`앞에서부터 큰 수를 바로 붙이는 방법은 지금의 선택이 뒤를 막는 것을 놓쳐 틀립니다. N이 1,000이라 칸마다 앞쪽을 모두 보는 O(N²)이면 충분합니다.`],demo:{input:[s],label:`A = [${U(s)}]`},workUnit:`값을 비교한 횟수`,approaches:[{id:`lis-end-table`,name:`끝나는 칸별 길이 표`,rank:`BEST`,timeComplexity:`O(N²)`,spaceComplexity:`O(N)`,verdict:`칸마다 그 수에서 끝나는 가장 긴 길이를 표에 적고, 더 작은 앞쪽 수의 길이에 1을 더해 가는 풀이입니다.`,pros:[`점화식 dp[i] = 1 + max(dp[j])을 두 겹 반복문으로 그대로 옮깁니다.`,`N ≤ 1,000이라 비교가 50만 번 남짓이라 1초 안에 충분히 끝납니다.`,`표가 남아 있어 어느 수들이 수열을 이루는지 거슬러 올라가며 복원할 수 있습니다.`],cons:[`N이 100,000처럼 커지면 O(N²)은 너무 느립니다.`,`답이 마지막 칸이 아니라 dp 전체의 최댓값이고, 같은 값은 이어 붙이면 안 된다는 점(a[j] < a[i])을 놓치기 쉽습니다.`],whyThisRank:`이 제한에서는 가장 짧고 틀릴 곳이 적습니다. 뜻이 분명해서 수열 복원이나 변형 문제로 넓히기도 쉬워 정석으로 둡니다.`,code:p,visualize:W},{id:`lis-tails-search`,name:`이분 탐색으로 끝값 표 관리하기`,rank:`ALTERNATIVE`,timeComplexity:`O(N log N)`,spaceComplexity:`O(N)`,verdict:`길이별 가장 작은 끝값 tails를 오름차순으로 유지하고, 새 수의 자리를 이분 탐색으로 찾아 O(N log N)에 끝내는 풀이입니다.`,pros:[`N이 100,000 이상으로 커져도 풀립니다(백준 12015번).`,`비교 횟수가 칸마다 log N번이라 적습니다.`],cons:[`tails는 실제 부분 수열이 아니라서 왜 맞는지 이해하기 어렵고, 수열을 복원하려면 따로 기록이 더 필요합니다.`,`이 문제는 N이 1,000이라 O(N²)로 충분해, 이분 탐색의 경계(lo, hi, 같은 값 처리)를 실수할 위험만 늘어납니다.`],whyThisRank:`더 빠르지만 이 제한에서는 이득이 없습니다. tails의 뜻이 직관적이지 않고 경계 실수가 잦아서, 뜻이 드러나는 표 채우기를 정석으로 둡니다.`,code:h,visualize:G},{id:`lis-greedy`,name:`먼저 만난 큰 수 바로 붙이기`,rank:`TRAP`,trap:`wrong`,timeComplexity:`O(N)`,spaceComplexity:`O(1)`,verdict:`앞에서부터 마지막에 고른 수보다 큰 수를 바로 붙이면 빠르지만, 앞쪽의 큰 수를 잡으면 뒤의 더 긴 수열을 놓쳐 답이 틀립니다.`,pros:[`한 번만 훑어 O(N)이고 코드가 아주 짧습니다.`,`값이 계속 커지는 수열에서는 정답과 같습니다.`],cons:[`앞쪽의 큰 수를 잡으면 그보다 작은 수들을 모두 놓칩니다. 예를 들어 2, 9, 3, 4, 5에서는 2, 9로 2개지만 정답은 2, 3, 4, 5로 4개입니다.`,`원문 예제처럼 우연히 답이 맞는 입력이 있어 제출 전에 틀린 것을 알아채기 어렵습니다.`],whyThisRank:`지금 붙이는 것이 가장 좋다는 보장이 없는데도 그렇게 고르는 풀이입니다. 어느 수에서 끝나는 길이를 칸마다 따로 기억하는 DP가 필요한 문제입니다.`,code:_,visualize:K}],checks:{cases:[{args:[[10,20,10,30,20,50]],expected:4},{args:[s],expected:u},{args:[[1]],expected:1},{args:[[5,4,3,2,1]],expected:1},{args:[[3,3,3]],expected:1},{args:[[1,2,3,4,5]],expected:5},{args:[[2,9,3,4,5]],expected:4},{args:[Array.from({length:1e3},(e,t)=>t+1)],expected:1e3}],random:e=>[Array.from({length:1+Math.floor(e()*10)},()=>1+Math.floor(e()*20))]}};export{q as default};