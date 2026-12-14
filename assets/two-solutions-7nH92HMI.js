import{n as e,t}from"./index-B4U-RgwS.js";import{i as n}from"./layout-DFaYBMY_.js";import{c as r,i,l as a,r as o}from"./shared-CL29HWIp.js";var s=[14,-7,46,-33,5,-52,25,12],c=s.length,l=s.map((e,t)=>t).sort((e,t)=>s[e]-s[t]),u=l.map(e=>s[e]),d=c*(c-1)/2,f=1e5,p=f*99999/2,m={python:`def solution(liquids):
    a = sorted(liquids)               # 특성값 오름차순
    l, r = 0, len(a) - 1              # 양 끝에서 시작
    best = float('inf')               # 지금까지 가장 작은 |합|
    pair = None

    while l < r:
        s = a[l] + a[r]
        if abs(s) < best:             # 0에 더 가까우면 기록
            best = abs(s)
            pair = [a[l], a[r]]
        if s < 0:
            l += 1                    # 합이 음수면 더 큰 값이 필요
        elif s > 0:
            r -= 1                    # 합이 양수면 더 작은 값이 필요
        else:
            break                     # 합이 0이면 더 볼 것이 없음

    return pair`,javascript:`function solution(liquids) {
  const a = [...liquids].sort((x, y) => x - y); // 특성값 오름차순
  let l = 0;
  let r = a.length - 1; // 양 끝에서 시작
  let best = Infinity; // 지금까지 가장 작은 |합|
  let pair;

  while (l < r) {
    const s = a[l] + a[r];
    if (Math.abs(s) < best) { // 0에 더 가까우면 기록
      best = Math.abs(s);
      pair = [a[l], a[r]];
    }
    if (s < 0) l++; // 합이 음수면 더 큰 값이 필요
    else if (s > 0) r--; // 합이 양수면 더 작은 값이 필요
    else break; // 합이 0이면 더 볼 것이 없음
  }

  return pair;
}`},h={sort:i(m,[`a = sorted(liquids)`],[`const a = [...liquids]`]),init:i(m,[`l, r = 0, len(a) - 1`,`best = float`,`pair = None`],[`let l = 0`,`let r = a.length - 1`,`let best = Infinity`,`let pair;`]),sum:i(m,[`while l < r`,`s = a[l] + a[r]`],[`while (l < r)`,`const s = a[l] + a[r]`]),look:i(m,[`if abs(s) < best`],[`if (Math.abs(s) < best)`]),record:i(m,[`best = abs(s)`,`pair = [a[l], a[r]]`],[`best = Math.abs(s)`,`pair = [a[l], a[r]]`]),moveL:i(m,[`if s < 0`,`l += 1`],[`if (s < 0) l++`]),moveR:i(m,[`elif s > 0`,`r -= 1`],[`else if (s > 0) r--`]),stop:i(m,[`else:`,`break`],[`else break`]),done:i(m,[`while l < r`,`return pair`],[`while (l < r)`,`return pair`])},g={python:`def solution(liquids):
    a = sorted(liquids)
    n = len(a)
    best = float('inf')
    pair = None

    for i in range(n - 1):
        # i 오른쪽에서 a[i] + a[j] >= 0 이 되는 첫 자리를 이분 탐색
        lo, hi = i + 1, n
        while lo < hi:
            mid = (lo + hi) // 2
            if a[i] + a[mid] < 0:
                lo = mid + 1
            else:
                hi = mid
        # 후보: 그 자리 lo와 바로 앞 lo - 1
        for j in (lo - 1, lo):
            if i < j < n and abs(a[i] + a[j]) < best:
                best = abs(a[i] + a[j])
                pair = [a[i], a[j]]

    return pair`,javascript:`function solution(liquids) {
  const a = [...liquids].sort((x, y) => x - y);
  const n = a.length;
  let best = Infinity;
  let pair;

  for (let i = 0; i < n - 1; i++) {
    // i 오른쪽에서 a[i] + a[j] >= 0 이 되는 첫 자리를 이분 탐색
    let lo = i + 1;
    let hi = n;
    while (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (a[i] + a[mid] < 0) lo = mid + 1;
      else hi = mid;
    }
    // 후보: 그 자리 lo와 바로 앞 lo - 1
    for (const j of [lo - 1, lo]) {
      if (j > i && j < n && Math.abs(a[i] + a[j]) < best) {
        best = Math.abs(a[i] + a[j]);
        pair = [a[i], a[j]];
      }
    }
  }

  return pair;
}`},_={sort:i(g,[`a = sorted(liquids)`],[`const a = [...liquids]`]),pick:i(g,[`for i in range(n - 1)`,`lo, hi = i + 1, n`],[`for (let i = 0`,`let lo = i + 1`,`let hi = n`]),search:i(g,[`while lo < hi`,`mid = (lo + hi) // 2`,`if a[i] + a[mid] < 0`,`lo = mid + 1`,`hi = mid`],[`while (lo < hi)`,`const mid = Math.floor`,`if (a[i] + a[mid] < 0) lo = mid + 1`,`else hi = mid`]),cand:i(g,[`for j in (lo - 1, lo)`,`if i < j < n and abs(a[i] + a[j]) < best`],[`for (const j of [lo - 1, lo])`,`if (j > i && j < n && Math.abs`]),record:i(g,[`best = abs(a[i] + a[j])`,`pair = [a[i], a[j]]`],[`best = Math.abs(a[i] + a[j])`,`pair = [a[i], a[j]]`]),done:i(g,[`for i in range(n - 1)`,`return pair`],[`for (let i = 0`,`return pair`])},v={python:`# 주의: 모든 쌍을 다 합해 보는 풀이입니다. 답은 맞지만 N = 100,000이면 약 50억 쌍이라 시간 초과입니다
def solution(liquids):
    n = len(liquids)
    best = float('inf')
    pair = None

    for i in range(n - 1):
        for j in range(i + 1, n):
            s = liquids[i] + liquids[j]
            if abs(s) < best:
                best = abs(s)
                pair = sorted([liquids[i], liquids[j]])

    return pair`,javascript:`// 주의: 모든 쌍을 다 합해 보는 풀이입니다. 답은 맞지만 N = 100,000이면 약 50억 쌍이라 시간 초과입니다
function solution(liquids) {
  const n = liquids.length;
  let best = Infinity;
  let pair;

  for (let i = 0; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      const s = liquids[i] + liquids[j];
      if (Math.abs(s) < best) {
        best = Math.abs(s);
        pair = [liquids[i], liquids[j]].sort((x, y) => x - y);
      }
    }
  }

  return pair;
}`},y={init:i(v,[`n = len(liquids)`,`best = float`,`pair = None`],[`const n = liquids.length`,`let best = Infinity`,`let pair;`]),pick:i(v,[`for i in range(n - 1)`],[`for (let i = 0`]),sum:i(v,[`for j in range(i + 1, n)`,`s = liquids[i] + liquids[j]`],[`for (let j = i + 1`,`const s = liquids[i] + liquids[j]`]),look:i(v,[`if abs(s) < best`],[`if (Math.abs(s) < best)`]),record:i(v,[`best = abs(s)`,`pair = sorted(`],[`best = Math.abs(s)`,`pair = [liquids[i], liquids[j]].sort`]),done:i(v,[`for i in range(n - 1)`,`return pair`],[`for (let i = 0`,`return pair`])},b=(...e)=>({python:[...new Set(e.flatMap(e=>e.python))].sort((e,t)=>e-t),javascript:[...new Set(e.flatMap(e=>e.javascript))].sort((e,t)=>e-t)}),x=n({x:64,y:34,rows:1,cols:c,cell:50,gap:4}),S=544,C=200,w=[92,120],T={x:64,y:160,w:210,h:32},E={x:282,y:160,w:250,h:32},D=e=>`v:${e}`,O=e=>D(l[e]),k=(e,t)=>({x:x(0,t).x+7,y:w[e],w:36,h:22}),A=e=>({type:`wait`,ms:e}),j=()=>r([{type:`unfocus`},{type:`clearMarks`}]),M=(...e)=>({type:`focus`,ids:e}),N=(e,t)=>({type:`set`,id:e,patch:{tone:t}}),P=e=>e<0?`(${e})`:String(e),F=(e,t)=>`${e} + ${P(t)} = ${e+t}`,I=e=>e?`최선 ${e.pair[0]}, ${e.pair[1]}: |합| ${e.abs}`:`최선: 아직 없음`,L=e=>e?`[${e.pair[0]}, ${e.pair[1]}]`:`-`,R=(e,t,n,r)=>{let i=Math.abs(t+n);return!e||i<e.abs?{abs:i,pair:[Math.min(t,n),Math.max(t,n)],ids:r}:void 0},z=e=>e?e.abs:`∞`,B=e=>e?`good`:`seen`,V=(e,t,n)=>`|합| ${e} ${n?`<`:`≥`} ${z(t)}`;function H(e){let t=[{id:`lab:cells`,kind:`text`,rect:{x:0,y:34,w:58,h:50},text:`특성값`}];return e.forEach((e,n)=>t.push({id:`lab:ptr${n}`,kind:`text`,rect:{x:0,y:w[n],w:58,h:22},tone:`muted`,text:e})),t.push({id:`tok:sum`,kind:`token`,rect:T,tone:`plain`,text:`합: -`}),t.push({id:`tok:best`,kind:`token`,rect:E,tone:`plain`,text:I()}),s.forEach((e,n)=>t.push({id:D(n),kind:`cell`,rect:x(0,n),tone:`plain`,text:String(e)})),{width:S,height:C,items:t}}var U=(e,t,n,r)=>{let i=`ptr:${t}`,a=k(n,r);return e.has(i)?{type:`set`,id:i,patch:{rect:a}}:{type:`add`,item:{id:i,kind:`token`,rect:a,tone:`chosen`,text:t}}},W=e=>({type:`set`,id:`tok:sum`,patch:{text:e},pop:!0}),G=e=>({type:`set`,id:`tok:best`,patch:{text:I(e),tone:`chosen`},pop:!0}),K=20,q=2e3,J=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),Y=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*K-a;e.end-e.start<o&&r.phases[i].actions.push(A(Math.ceil(o-J(e))))});let i=e(r),a=i.phases.at(-1),o=q-i.total;o>0&&r.phases.at(-1).actions.push(A(a.end-a.start+o-J(a)))}return n};function X(e,t,n){e.step({title:`크기순으로 정렬: [${u.join(`, `)}]`,codeHighlights:t,...n}),e.phase(`정렬하기`,`특성값이 작은 쪽이 왼쪽에 오도록 크기순으로 정렬합니다.`),e.do(...r(l.map((e,t)=>({type:`set`,id:D(e),patch:{rect:x(0,t)}}))))}var Z=(e,t,n)=>t?n?`합의 절댓값이 ${e}입니다. 지금까지 최선 ${t.abs}보다 작아 새로 기록합니다.`:`합의 절댓값이 ${e}입니다. 지금까지 최선 ${t.abs}보다 작지 않아 그대로 둡니다.`:`합의 절댓값이 ${e}입니다. 아직 기록이 없어 이 쌍을 최선으로 기록합니다.`,Q=(e,t)=>r([...e.ids.map(e=>N(e,t)),{type:`set`,id:`tok:best`,patch:{text:`답 ${e.pair[0]}, ${e.pair[1]}`,tone:t}}]);function $(){let e=new a(H([`왼쪽 l`,`오른쪽 r`])),[t,n,i]=[0,c-1,0],s=!1,l,d,f=()=>({work:i,variables:{l:s?t:`-`,r:s?n:`-`,s:l??`-`,best:d?.abs??`-`,pair:L(d)}});for(X(e,h.sort,f()),s=!0,e.step({title:`양 끝에 포인터 놓기: l = 0, r = ${c-1}`,codeHighlights:h.init,...f()}),e.phase(`시작`,`가장 작은 값(l = 0)과 가장 큰 값(r = ${c-1})에서 시작합니다. 지금까지 가장 가까운 합은 아직 없습니다.`),e.do(...r([U(e,`l`,0,t),U(e,`r`,1,n)]));t<n;){let[a,s]=[t,n],[c,p]=[u[a],u[s]],m=d,g=R(m,c,p,[O(a),O(s)]);l=c+p,i++,g&&(d=g);let _=l<0?`l`:l>0?`r`:`stop`;_===`l`&&t++,_===`r`&&n--;let v=Math.abs(l);if(e.step({title:`합 ${l}: ${_===`l`?`l을 오른쪽으로`:_===`r`?`r을 왼쪽으로`:`바로 끝`}`,codeHighlights:b(h.sum,h.look,g?h.record:{python:[],javascript:[]},_===`l`?h.moveL:_===`r`?h.moveR:h.stop),...f()}),e.phase(`합 구하기`,`${o(c,`과`,`와`)} ${o(p,`을`,`를`)} 더하면 합은 ${l}입니다.`,h.sum),e.do(M(O(a),O(s)),W(F(c,p))),e.phase(`견주기`,Z(v,m,!!g),b(h.look,g?h.record:{python:[],javascript:[]})),e.do({type:`arrow`,from:O(s),to:O(a),verdict:B(!!g),label:V(v,m,!!g)}),g&&e.do(G(g)),_===`stop`){e.phase(`옮기기`,`합이 0이면 이보다 0에 가까운 쌍은 없어 바로 끝냅니다.`,h.stop),e.do(...j());break}e.phase(`옮기기`,_===`l`?`합이 음수라 왼쪽 값을 키워야 합니다. l을 오른쪽으로 한 칸 옮기고, ${o(c,`은`,`는`)} 후보에서 뺍니다.`:`합이 양수라 오른쪽 값을 줄여야 합니다. r을 왼쪽으로 한 칸 옮기고, ${o(p,`은`,`는`)} 후보에서 뺍니다.`,_===`l`?h.moveL:h.moveR),e.do(...j()),e.do(...r([N(O(_===`l`?a:s),`visited`),_===`l`?U(e,`l`,0,t):U(e,`r`,1,n)]))}let p=d;return e.step({title:`끝: 가장 가까운 합은 ${p.pair[0]} + ${P(p.pair[1])}`,codeHighlights:h.done,...f(),answer:p.pair,isKeyframe:!0}),e.phase(`정답`,`${t===n?`l과 r이 만나`:`합이 0이라`} 끝났습니다. 합이 0에 가장 가까운 두 용액은 ${o(p.pair[0],`과`,`와`)} ${p.pair[1]}(합 ${p.pair[0]+p.pair[1]})입니다. 양 끝에서 한 번 훑어 합을 ${i}번만 구했습니다.`),e.do(...Q(p,`path`)),Y(e.finish())}function ee(){let e=new a(H([`가운데`])),t=0,n,i,s=()=>({work:t,workNote:`이분 탐색에서 가운데를 살필 때의 합도 셉니다`,variables:{i:n?.i??`-`,lo:n?.lo??`-`,hi:n?.hi??`-`,mid:n?.mid??`-`,best:i?.abs??`-`,pair:L(i)}});X(e,_.sort,s());for(let a=0;a<c-1;a++){let l=u[a],[d,f]=[a+1,c],p=[];for(;d<f;){let e=Math.floor((d+f)/2),n=l+u[e];p.push({mid:e,sum:n}),t++,n<0?d=e+1:f=e}let m=[];for(let e of[d-1,d]){if(e<=a||e>=c)continue;let n=i,r=R(n,l,u[e],[O(a),O(e)]);t++,r&&(i=r),m.push({j:e,sum:l+u[e],prev:n,next:r})}let h=m.some(e=>e.next);n={i:a,lo:d,hi:d,mid:p.at(-1).mid},e.step({title:`i = ${a}(${l})의 짝 찾기`,codeHighlights:b(_.pick,_.search,_.cand,h?_.record:{python:[],javascript:[]}),...s()}),e.phase(`이분 탐색`,`${o(l,`과`,`와`)} 더해 처음 0 이상이 되는 자리를, 오른쪽 구간 ${a+1}~${c-1}에서 이분 탐색합니다.`,b(_.pick,_.search)),e.do(...r([M(O(a),...Array.from({length:c-1-a},(e,t)=>O(a+1+t))),N(O(a),`current`)]));for(let{mid:t}of p)e.do(...r([U(e,`mid`,0,t),W(F(l,u[t]))]));e.phase(`후보 견주기`,d>=c?`끝까지 합이 0 미만이라 lo = ${c}입니다. 맨 끝 j = ${c-1} 하나의 합만 견줍니다.`:d===a+1?`바로 다음 칸 j = ${d}부터 합이 0 이상입니다. 이 하나의 합만 견줍니다.`:`j = ${d}에서 합이 처음 0 이상이 됩니다. 이 자리와 바로 앞 j = ${d-1}의 합을 견줍니다.`,b(_.cand,h?_.record:{python:[],javascript:[]})),e.do(M(O(a),...m.map(e=>O(e.j)))),m.forEach((t,n)=>{n&&e.do({type:`clearMarks`});let i=Math.abs(t.sum);e.do(...r([{type:`arrow`,from:O(a),to:O(t.j),verdict:B(!!t.next),label:V(i,t.prev,!!t.next)},W(F(l,u[t.j]))])),t.next&&e.do(G(t.next))}),e.do(...r([{type:`unfocus`},{type:`clearMarks`},N(O(a),`visited`)]))}let l=i;return e.step({title:`끝: 가장 가까운 합은 ${l.pair[0]} + ${P(l.pair[1])}`,codeHighlights:_.done,...s(),answer:l.pair,isKeyframe:!0}),e.phase(`정답`,`모든 용액의 짝을 찾아봐서 합이 0에 가장 가까운 두 용액은 ${o(l.pair[0],`과`,`와`)} ${l.pair[1]}(합 ${l.pair[0]+l.pair[1]})입니다. 정석과 같은 답이지만 합을 ${t}번 구했습니다. N = 100,000이면 약 170만 번으로, 정석(약 10만 번)보다 많지만 모든 쌍(약 50억 번)보다는 훨씬 적습니다.`),e.do(...Q(l,`path`)),Y(e.finish())}function te(){let e=new a(H([`고른 i`,`짝 j`])),t=0,n,i,l,u=()=>({work:t,variables:{i:n?.i??`-`,j:n?.j??`-`,s:i??`-`,best:l?.abs??`-`,pair:L(l)}});n={i:0,j:1},e.step({title:`모든 쌍 비교 시작: i = 0, j = 1`,codeHighlights:y.init,...u()}),e.phase(`시작`,`정렬 없이 ${c}개에서 둘을 고르는 모든 쌍(${d}쌍)을 하나씩 합해 봅니다. i = 0, j = 1에서 시작합니다.`),e.do(...r([U(e,`i`,0,0),U(e,`j`,1,1)]));for(let a=0;a<c-1;a++){let d=s[a];if(a===0){for(let f=1;f<c;f++){let c=l,p=R(c,d,s[f],[D(a),D(f)]);i=d+s[f],t++,p&&(l=p),n={i:a,j:f};let m=Math.abs(i);e.step({title:`(i, j) = (${a}, ${f}): 합 ${i}`,codeHighlights:b(y.pick,y.sum,y.look,p?y.record:{python:[],javascript:[]}),...u()}),e.phase(`합 구하기`,`${o(d,`과`,`와`)} ${o(s[f],`을`,`를`)} 더하면 합은 ${i}입니다.`,b(y.pick,y.sum)),e.do(...r([...f>1?[U(e,`j`,1,f)]:[],M(D(a),D(f))]),W(F(d,s[f]))),e.phase(`견주기`,Z(m,c,!!p),b(y.look,p?y.record:{python:[],javascript:[]})),e.do({type:`arrow`,from:D(a),to:D(f),verdict:B(!!p),label:V(m,c,!!p)}),p&&e.do(G(p)),e.do(...j())}continue}let f=l,p,m=a+1;for(let e=a+1;e<c;e++){let n=R(l,d,s[e],[D(a),D(e)]);t++,n&&(l=n);let r=R(p,d,s[e],[D(a),D(e)]);r&&([p,m]=[r,e])}let h=c-1-a;i=d+s[c-1],n={i:a,j:c-1};let g=l!==f,_=p;e.step({title:`i = ${a}(${d}): 남은 ${h}쌍을 한 번에 비교`,codeHighlights:b(y.pick,y.sum,y.look,g?y.record:{python:[],javascript:[]}),...u()}),e.phase(`합 구하기`,`${o(d,`을`,`를`)} 오른쪽 ${h}개와 차례로 더합니다. 마지막 합은 ${i}입니다.`,b(y.pick,y.sum)),e.do(...r([U(e,`i`,0,a),M(...Array.from({length:c-a},(e,t)=>D(a+t)))]),W(F(d,s[c-1]))),e.phase(`견주기`,g?`이 줄에서 합의 절댓값이 가장 작은 쌍은 ${d}, ${s[m]}로 ${_.abs}입니다. 지금까지 최선 ${f.abs}보다 작아 기록합니다.`:`이 줄에서 합의 절댓값이 가장 작은 쌍은 ${d}, ${s[m]}로 ${_.abs}입니다. 지금까지 최선 ${f.abs}보다 작지 않아 그대로 둡니다.`,b(y.look,g?y.record:{python:[],javascript:[]})),e.do({type:`arrow`,from:D(a),to:D(m),verdict:B(g),label:V(_.abs,f,g)}),g&&e.do(G(l)),e.do(...j())}let m=l;return e.step({title:`쌍 ${d}개를 모두 봄: 합을 ${t}번 구했습니다`,codeHighlights:y.done,...u(),answer:m.pair,isKeyframe:!0}),e.phase(`정답`,`모든 쌍을 봤으니 답은 ${o(m.pair[0],`과`,`와`)} ${m.pair[1]}로 정석과 같습니다. 하지만 합을 ${t}번 구했습니다. 정석은 ${c-1}번이면 됩니다.`),e.do(...Q(m,`path`),{type:`set`,id:`tok:sum`,patch:{text:`합 ${t}번 (정석 ${c-1}번)`,tone:`bad`},together:!0}),e.phase(`최대 입력`,`N = ${f.toLocaleString(`en-US`)}이면 쌍이 ${p.toLocaleString(`en-US`)}개(약 50억)입니다. 1초 안에는 끝낼 수 없습니다.`),e.do({type:`set`,id:`tok:sum`,patch:{text:`최대 입력: 약 50억 번`,tone:`bad`},pop:!0}),Y(e.finish())}var ne=e=>{let t=e.flatMap((t,n)=>e.slice(n+1).map(e=>Math.abs(t+e))),n=Math.min(...t);return t.filter(e=>e===n).length===1},re={id:`two-solutions`,title:`두 용액`,level:`G5`,category:`two-pointer`,sourceUrl:`https://www.acmicpc.net/problem/2470`,description:{summary:`산성 용액은 양수, 알칼리성 용액은 음수의 특성값을 가집니다. 서로 다른 두 용액을 섞으면 특성값의 합이 그 용액의 특성값이 됩니다. 용액 여러 개가 주어질 때, 두 개를 골라 섞어 특성값이 0에 가장 가까운 용액을 만드는 두 용액을 찾아 작은 값부터 차례로 구합니다. 그런 쌍이 여럿이면 아무거나 하나여도 됩니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력은 첫 줄에 용액의 수 N, 둘째 줄에 N개의 특성값`,`용액의 수 N은 2 이상 100,000 이하`,`특성값은 -1,000,000,000 이상 1,000,000,000 이하의 정수이고, 모두 다름`,`산성 용액만 또는 알칼리성 용액만 주어질 수도 있음`,`서로 다른 두 용액을 골라 합이 0에 가장 가까운 쌍을 특성값 오름차순으로 출력(답이 여럿이면 아무거나)`,`시간 제한 1초(추가 시간 없음), 메모리 제한 128MB`],examples:[{input:`5
-2 4 -99 -1 98`,output:`-99 98`}]},keyIntuitions:[`합이 0에 가장 가까운 쌍을 찾는 문제입니다. 가능한 쌍은 N × (N - 1) ÷ 2개로, N = 100,000이면 약 50억 개라 모두 합해 볼 수 없습니다.`,`크기순으로 정렬하고 양 끝에서 시작합니다. 합이 음수라면 왼쪽 값은 지금 오른쪽 값보다 작은 어떤 값과 짝지어도 합이 더 작아져 0에서 더 멀어집니다. 그러니 왼쪽 값을 버리고 l을 옮기고, 합이 양수라면 오른쪽 값을 버리고 r을 옮깁니다.`,`매번 값 하나가 후보에서 빠지므로 정렬 뒤에는 N번이면 끝납니다. 전체는 정렬하는 시간 O(N log N)입니다. 합이 0이면 더 가까울 수 없어 바로 끝냅니다.`],demo:{input:[s],label:`liquids = [${s.join(`, `)}]`},workUnit:`합을 구한 횟수`,approaches:[{id:`two-solutions-two-pointer`,name:`정렬 + 양 끝 투 포인터`,rank:`BEST`,timeComplexity:`O(N log N)`,spaceComplexity:`O(N)`,verdict:`정렬한 뒤 양 끝에서 안쪽으로 포인터 둘을 좁혀 가며, 합이 음수면 왼쪽을, 양수면 오른쪽을 버리는 풀이입니다.`,pros:[`정렬한 뒤에는 포인터 둘이 한 번씩만 움직여 합을 N - 1번만 구합니다.`,`합의 부호만 보고 어느 쪽을 버릴지 정해 경계 처리가 적습니다.`,`합이 0이면 바로 끝낼 수 있습니다.`],cons:[`정렬이 필요해 입력의 원래 순서는 잃습니다(이 문제는 값만 출력하므로 문제 없습니다).`,`왜 한쪽을 버려도 되는지(그 값과 더 좋은 짝이 없다는 것)를 이해해야 합니다.`],whyThisRank:`합이 음수일 때 왼쪽 값은 더 작은 오른쪽 값과는 더 나쁜 합만 만들기 때문에 안전하게 버릴 수 있습니다. 이 한 가지 판단으로 후보가 매번 하나씩 줄어, 가장 짧고 가장 빠릅니다.`,code:m,visualize:$},{id:`two-solutions-bisect`,name:`정렬 + 짝 이분 탐색`,rank:`ALTERNATIVE`,timeComplexity:`O(N log N)`,spaceComplexity:`O(N)`,verdict:`정렬한 뒤 용액마다 합이 0이 될 자리를 이분 탐색으로 찾고, 그 자리와 바로 앞 용액을 후보로 견주는 풀이입니다.`,pros:[`용액마다 "0에 가장 가까운 짝"을 따로 찾아, 문제를 둘로 나누지 않고도 생각할 수 있습니다.`,`정석과 같은 답을 내고 N = 100,000에서도 시간 안에 끝납니다.`],cons:[`용액마다 이분 탐색을 하므로 합을 약 N log N번 구해, 정석의 N번보다 일이 많습니다.`,`자기 자신을 뺀 구간 설정과 양옆 후보(lo - 1, lo) 경계 처리가 많아 틀리기 쉽습니다.`],whyThisRank:`맞고 같은 O(N log N)이지만 용액마다 이분 탐색을 새로 하는 것이 정렬한 순서를 한 번에 훑는 투 포인터보다 손이 많이 갑니다. 이미 정렬했다면 포인터 둘로 끝낼 수 있습니다.`,code:g,visualize:ee},{id:`two-solutions-all-pairs`,name:`모든 쌍 비교`,rank:`TRAP`,trap:`slow`,timeComplexity:`O(N²)`,spaceComplexity:`O(1)`,verdict:`모든 쌍을 다 합해 가장 0에 가까운 쌍을 고르는 풀이로, 답은 맞지만 N = 100,000에서는 시간 초과입니다.`,pros:[`정렬도 이분 탐색도 필요 없어 가장 짧고 틀릴 곳이 적습니다.`,`용액이 몇 개 안 될 때는 충분히 빠릅니다.`],cons:[`N = 100,000이면 쌍이 약 50억 개라 1초 안에 끝낼 수 없습니다.`,`값이 몇 개 늘 때마다 일이 제곱으로 늘어납니다.`],whyThisRank:`답은 맞지만 시간 제한 1초에서 N²은 넘을 수 없는 벽입니다. 정렬만 해도 양 끝 투 포인터로 N번에 끝나는 문제입니다.`,code:v,visualize:te}],checks:{cases:[{args:[[-2,4,-99,-1,98]],expected:[-99,98]},{args:[[5,-3]],expected:[-3,5]},{args:[[2,1]],expected:[1,2]},{args:[[3,7,1,20]],expected:[1,3]},{args:[[-3,-7,-1,-20]],expected:[-3,-1]},{args:[[-6,10,6,-2]],expected:[-6,6]},{args:[[-1e9,1e9]],expected:[-1e9,1e9]},{args:[[1e9,999999999]],expected:[999999999,1e9]},{args:[[-1e9,-999999999,5]],expected:[-999999999,5]},{args:[s],expected:[-7,5]}],random:e=>{for(;;){let t=2+Math.floor(e()*7),n=new Set;for(;n.size<t;)n.add(Math.floor(e()*101)-50);let r=[...n];if(ne(r))return[r]}}}};export{re as default};