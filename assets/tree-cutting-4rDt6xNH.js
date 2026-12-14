import{n as e,t}from"./index-B4U-RgwS.js";import{a as n,c as r,i,l as a,r as o}from"./shared-CL29HWIp.js";var s=20,c=[4,42,40,26,46],l=c.length,u=Math.max(...c),d=e=>c.map(t=>Math.max(0,t-e)),f=e=>d(e).reduce((e,t)=>e+t,0),p=l*Math.ceil(Math.log2(l)),m={python:`def solution(m, trees):
    lo, hi = 0, max(trees)  # 톱 높이의 범위
    answer = 0              # 높이 0이면 나무를 전부 가져가니 늘 가능합니다

    while lo <= hi:
        mid = (lo + hi) // 2
        # 톱을 mid에 맞췄을 때 잘린 길이의 합
        total = sum(t - mid for t in trees if t > mid)

        if total >= m:    # 충분하다 → 답 후보로 저장하고 더 높이
            answer = mid
            lo = mid + 1
        else:             # 모자라다 → 톱을 낮춘다
            hi = mid - 1

    return answer`,javascript:`function solution(m, trees) {
  let lo = 0;
  let hi = trees.reduce((a, b) => Math.max(a, b), 0); // 톱 높이의 범위
  let answer = 0; // 높이 0이면 나무를 전부 가져가니 늘 가능합니다

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    // 톱을 mid에 맞췄을 때 잘린 길이의 합
    let total = 0;
    for (const t of trees) if (t > mid) total += t - mid;

    if (total >= m) { // 충분하다 → 답 후보로 저장하고 더 높이
      answer = mid;
      lo = mid + 1;
    } else { // 모자라다 → 톱을 낮춘다
      hi = mid - 1;
    }
  }

  return answer;
}`},h={start:i(m,[`lo, hi = 0, max(trees)`,`answer = 0`],[`let lo = 0`,`let hi = trees.reduce`,`let answer = 0`]),mid:i(m,[`while lo <= hi`,`mid = (lo + hi) // 2`],[`while (lo <= hi)`,`const mid = Math.floor`]),count:i(m,[`total = sum(`],[`let total = 0`,`for (const t of trees)`]),pass:i(m,[`if total >= m`,`answer = mid`,`lo = mid + 1`],[`if (total >= m)`,`answer = mid`,`lo = mid + 1`]),fail:i(m,[`if total >= m`,`else:`,`hi = mid - 1`],[`if (total >= m)`,`} else {`,`hi = mid - 1`]),done:i(m,[`while lo <= hi`,`return answer`],[`while (lo <= hi)`,`return answer`])},g={python:`def solution(m, trees):
    a = sorted(trees, reverse=True) + [0]  # 높은 나무부터, 맨 끝에 땅(높이 0)
    total = 0                              # 위에서 k그루의 높이 합

    for k in range(1, len(a)):
        total += a[k - 1]
        # 톱을 k+1번째 나무 높이 a[k]에 놓으면 위 k그루가 잘린다
        if total - k * a[k] >= m:
            # 위 k그루에서 잘린 길이는 total - k * H → m 이상인 가장 큰 H
            return (total - m) // k`,javascript:`function solution(m, trees) {
  const a = [...trees].sort((x, y) => y - x); // 높은 나무부터
  a.push(0); // 맨 끝에 땅(높이 0)
  let total = 0; // 위에서 k그루의 높이 합

  for (let k = 1; k < a.length; k++) {
    total += a[k - 1];
    // 톱을 k+1번째 나무 높이 a[k]에 놓으면 위 k그루가 잘린다
    if (total - k * a[k] >= m) {
      // 위 k그루에서 잘린 길이는 total - k * H → m 이상인 가장 큰 H
      return Math.floor((total - m) / k);
    }
  }
  return 0;
}`},_={sort:i(g,[`a = sorted(trees, reverse=True)`,`total = 0`],[`const a = [...trees]`,`a.push(0)`,`let total = 0`]),add:i(g,[`for k in range(1, len(a))`,`total += a[k - 1]`],[`for (let k = 1`,`total += a[k - 1]`]),judge:i(g,[`if total - k * a[k] >= m`],[`if (total - k * a[k] >= m)`]),done:i(g,[`return (total - m) // k`],[`return Math.floor((total - m) / k)`])},v={python:`def solution(m, trees):
    h = max(trees)  # 가장 높은 나무에서 시작해 1씩 낮춘다
    while h > 0:
        # 톱을 h에 맞춰 전부 잘라 본다
        total = sum(t - h for t in trees if t > h)
        if total >= m:
            return h
        h -= 1  # 높이가 10억이면 10억 번 반복
    return 0`,javascript:`function solution(m, trees) {
  let h = 0;
  for (const t of trees) if (t > h) h = t; // 가장 높은 나무에서 시작해 1씩 낮춘다
  while (h > 0) {
    // 톱을 h에 맞춰 전부 잘라 본다
    let total = 0;
    for (const t of trees) if (t > h) total += t - h;
    if (total >= m) return h;
    h--; // 높이가 10억이면 10억 번 반복
  }
  return 0;
}`},y={start:i(v,[`h = max(trees)`],[`let h = 0`,`for (const t of trees) if (t > h) h = t`]),down:i(v,[`h -= 1`],[`h--`]),cut:i(v,[`while h > 0`,`total = sum(`],[`while (h > 0)`,`let total = 0`,`total += t - h`]),check:i(v,[`if total >= m`],[`if (total >= m)`]),found:i(v,[`if total >= m`,`return h`],[`if (total >= m) return h`])},b=4,x=56,S=e=>100+e*70,C=246,w=e=>C-e*b,T=560,E=348,D=282,O=(e,t)=>({type:`set`,id:e,patch:t}),k=e=>({type:`wait`,ms:e}),A=(e,{id:t,kind:n,...r})=>e.has(t)?{type:`set`,id:t,patch:r}:{type:`add`,item:{id:t,kind:n,...r}};function j(e){let t=[{id:`head:lbl`,kind:`text`,rect:{x:8,y:252,w:88,h:22},tone:`muted`,text:`나무 높이`}];return e&&t.push({id:`head:get`,kind:`text`,rect:{x:8,y:30,w:88,h:22},tone:`muted`,text:`잘린 길이`}),c.forEach((n,r)=>{t.push({id:`keep:${r}`,kind:`cell`,rect:{x:S(r),y:w(n),w:x,h:n*b},tone:`plain`},{id:`lbl:${r}`,kind:`text`,rect:{x:S(r),y:252,w:x,h:22},text:String(n)}),e&&t.push({id:`get:${r}`,kind:`text`,rect:{x:S(r),y:30,w:x,h:22},tone:`muted`,text:`-`})}),t.push({id:`sum:lbl`,kind:`text`,rect:{x:8,y:D,w:88,h:30},text:`잘린 합`},{id:`sum`,kind:`bar`,rect:{x:100,y:D,w:336,h:30},fill:0,tone:`plain`,text:`-`},{id:`goal`,kind:`token`,rect:{x:444,y:D,w:104,h:30},tone:`plain`,text:`목표 ${s}`},{id:`note`,kind:`text`,rect:{x:0,y:324,w:T,h:22},tone:`muted`,text:``}),{width:T,height:E,items:t}}var M=(e,t,n,r=`톱 ${t}`)=>[A(e,{id:`saw`,kind:`token`,rect:{x:92,y:w(t)-2,w:348,h:4},tone:n}),A(e,{id:`saw:label`,kind:`token`,rect:{x:4,y:w(t)-12,w:84,h:24},tone:n,text:r})],N=(e,t,n,r,i)=>n>0?[A(e,{id:t,kind:`cell`,rect:r,tone:i})]:e.has(t)?[{type:`remove`,id:t}]:[],P=(e,t,n,r,i)=>c.flatMap((a,o)=>{let s=S(n[o]),[c,l]=[Math.min(a,t),Math.max(0,a-t)];return[...N(e,`keep:${o}`,c,{x:s,y:w(c),w:x,h:c*b},r(o)),...N(e,`cut:${o}`,l,{x:s,y:w(a),w:x,h:l*b},`good`),...i?[O(`get:${o}`,{text:`잘린 ${l}`,tone:l?`good`:`muted`})]:[]]}),F=e=>c.flatMap((t,n)=>t>e?[`cut:${n}`]:[]),I=e=>O(`sum`,{fill:Math.min(1,e/s),text:`${e} / ${s}`,tone:e>=s?`good`:`bad`}),L=e=>({type:`arrow`,from:`sum`,to:`goal`,verdict:e?`good`:`bad`,label:e?`충분`:`모자람`}),R=e=>O(`note`,{text:e}),z=()=>r([{type:`unfocus`},{type:`clearMarks`}]),B=e=>{let t=d(e).filter(e=>e>0);return t.length>1?`${t.join(` + `)} = ${f(e)}`:String(f(e))},V=20,H=2e3,U=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),W=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*V-a;e.end-e.start<o&&r.phases[i].actions.push(k(Math.ceil(o-U(e))))});let i=e(r),a=i.phases.at(-1),o=H-i.total;o>0&&r.phases.at(-1).actions.push(k(a.end-a.start+o-U(a)))}return n},G=(e,t)=>[{id:`range`,kind:`zone`,rect:{x:452,y:w(t+.5),w:20,h:(t-e+1)*b}},{id:`hi`,kind:`token`,rect:{x:476,y:w(t+.5)-24,w:76,h:24},tone:`plain`,text:`hi ${t}`},{id:`lo`,kind:`token`,rect:{x:476,y:w(e-.5),w:76,h:24},tone:`plain`,text:`lo ${e}`}];function K(){let e=new a(j(!0)),t=c.map((e,t)=>t),i=()=>`plain`,[d,p]=[0,u],m=0,g=0,_,v,y=()=>({work:g,variables:{lo:d,hi:p,mid:_??`-`,total:v??`-`,answer:m}});for(e.step({title:`톱 높이 범위 0 ~ ${u} 정하기`,codeHighlights:h.start,...y()}),e.phase(`시작`,`톱 높이의 답은 0과 가장 높은 나무 ${u} 사이에 있습니다. 높이 0이면 나무를 전부 가져가니 늘 가능해서 answer = 0에서 시작합니다.`,h.start),e.do(...r(G(d,p).map(t=>A(e,t))));d<=p;){let[a,c]=[d,p];_=Math.floor((d+p)/2),v=f(_);let u=v>=s;g+=l,u?[m,d]=[_,_+1]:p=_-1;let b=u?h.pass:h.fail;e.step({title:`mid = ${_}: 잘린 합 ${v} (${u?`충분`:`모자람`})`,codeHighlights:b,...y()}),e.phase(`가운데 고르기`,`mid = ⌊(${a} + ${c}) ÷ 2⌋ = ${_}. 톱을 ${n(_)} 맞춥니다.`,h.mid),e.do(...r(M(e,_,`current`))),e.phase(`잘라 보기`,v?`톱보다 높은 나무는 위로 나온 만큼 잘립니다. 잘린 길이는 ${B(_)}입니다.`:`톱보다 높은 나무가 없어 잘린 길이는 0입니다.`,h.count),e.do(...r(P(e,_,t,i,!0))),v&&e.do({type:`focus`,ids:F(_)}),e.do(I(v)),e.phase(`범위 줄이기`,u?`잘린 합 ${o(v,`이`,`가`)} 목표 ${s} 이상입니다. answer = ${n(_)} 저장하고 lo = ${n(d)} 올립니다.`:`잘린 합 ${o(v,`이`,`가`)} 목표 ${s}에 못 미칩니다. hi = ${n(p)} 낮춥니다.`,b),e.do(L(u)),e.do(...r(G(d,p).map(t=>A(e,t)))),e.do(...z())}let b=f(m);return e.step({title:`답: 톱 높이 ${m}`,codeHighlights:h.done,work:g,variables:{lo:d,hi:p,answer:m,"답에서 잘린 합":b},answer:m,isKeyframe:!0}),e.phase(`답`,`lo = ${o(d,`이`,`가`)} hi = ${p}보다 커져 탐색이 끝납니다. 답 ${m}에서 잘린 합은 ${b}이라 목표 ${s}에 닿는 가장 높은 톱입니다.`,h.done),e.do(...r([...M(e,m,`path`,`답 ${m}`),{type:`remove`,id:`range`}])),e.do(...r(P(e,m,t,i,!0))),e.do(I(b)),W(e.finish())}function q(){let e=new a(j(!1)),t=c.map((e,t)=>t).sort((e,t)=>c[t]-c[e]||e-t),n=[...t.map(e=>c[e]),0],i=c.map(()=>0);t.forEach((e,t)=>{i[e]=t});let u=p,d=0,m,h=0,g,v,y=()=>t.slice(0,m??0),b=e=>y().includes(e)?`chosen`:`plain`,x=()=>({work:u,workNote:`정렬 ${p}번 + 훑기 ${d}번`,variables:{a:`[${n.join(`, `)}]`,k:m??`-`,total:h,"a[k]":g??`-`,"잘린 합":v??`-`}});e.step({title:`높은 나무부터 줄 세우기`,codeHighlights:_.sort,...x()}),e.phase(`줄 세우기`,`나무를 높은 순서로 세우고 맨 끝에 땅(높이 0)을 붙입니다. 정렬에는 ${p}번쯤 듭니다.`,_.sort),e.do(...r(c.flatMap((t,n)=>[`keep`,`lbl`].map(t=>O(`${t}:${n}`,{rect:{...e.get(`${t}:${n}`).rect,x:S(i[n])}})))));let C;for(let a=1;a<n.length&&!C;a++){m=a,h+=n[m-1],u+=1,d+=1,g=void 0,v=void 0,e.step({title:`k = ${m}: 위 ${m}그루의 높이 더하기 → total = ${h}`,codeHighlights:_.add,...x()}),e.phase(`더하기`,`위에서 ${m}번째 나무의 높이 ${o(n[m-1],`을`,`를`)} total에 더합니다. 위 ${m}그루의 높이 합 total = ${h}입니다.`,_.add),e.do(...r([O(`keep:${t[m-1]}`,{tone:`chosen`}),R(`위 ${m}그루 높이 합 total = ${h}`)])),g=n[m],v=h-m*g;let c=v>=s;u+=1,d+=1,e.step({title:`k = ${m}: 톱을 ${g}에 놓으면 잘린 합 ${v} (${c?`충분`:`모자람`})`,codeHighlights:_.judge,...x()}),e.phase(`톱 놓기`,m<l?`${m+1}번째 나무의 높이 ${g}에 톱을 놓습니다. 그 위로 위 ${m}그루가 잘립니다.`:`맨 끝의 땅 높이 0에 톱을 놓습니다. 위 ${m}그루가 전부 잘립니다.`,_.judge),e.do(...r(M(e,g,`current`))),e.phase(`잘린 합 계산`,`잘린 합은 total − k × a[k] = ${h} − ${m} × ${g} = ${v}입니다.`,_.judge),e.do(...r(P(e,g,i,b,!1))),e.do(...r([I(v),R(`total − k × a[k] = ${h} − ${m} × ${g} = ${v}`)])),e.phase(`판정`,c?`잘린 합 ${o(v,`이`,`가`)} 목표 ${s} 이상입니다. 답은 이 구간 안에 있습니다.`:`잘린 합 ${o(v,`이`,`가`)} 목표 ${s}에 못 미칩니다. 다음 나무로 넘어가 한 그루 더 더합니다.`,_.judge),e.do(L(c)),e.do({type:`clearMarks`}),c&&(C={k:m,saw:g})}let{k:w}=C,T=Math.floor((h-s)/w),E=f(T);return g=T,v=E,e.step({title:`답: ⌊(${h} − ${s}) ÷ ${w}⌋ = ${T}`,codeHighlights:_.done,...x(),variables:{a:`[${n.join(`, `)}]`,k:w,total:h,"a[k]":n[w],"잘린 합":E},answer:T,isKeyframe:!0}),e.phase(`높이 계산`,`위 ${w}그루에서 잘린 길이는 total − k × H입니다. 이것이 ${s} 이상인 가장 큰 H는 ⌊(${h} − ${s}) ÷ ${w}⌋ = ${T}입니다.`,_.done),e.do(...r(M(e,T,`current`))),e.do(...r(P(e,T,i,b,!1))),e.do(...r([I(E),R(`H = ⌊(${h} − ${s}) ÷ ${w}⌋ = ${T}`)])),e.phase(`답`,`답은 ${T}입니다. 정렬 ${p}번과 훑기 ${d}번으로 이분 탐색 없이 높이를 바로 구했습니다.`,_.done),e.do(...r(M(e,T,`path`,`답 ${T}`))),W(e.finish())}function J(){let e=new a(j(!0)),t=c.map((e,t)=>t),i=()=>`plain`,d=u,p,m=0,h=0,g=()=>({work:m,variables:{h:d,total:p??`-`}});for(;;){p=f(d);let a=p>=s;if(m+=l,h+=1,e.step({title:`h = ${d}: 잘린 합 ${p} (${a?`충분`:`모자람`})`,codeHighlights:a?y.found:y.check,...g()}),e.phase(`톱 놓기`,d===u?`톱을 가장 높은 나무의 높이 ${u}에 놓고 시작합니다. 여기서부터 1씩 낮춥니다.`:`톱을 1 낮춰 h = ${n(d)} 맞춥니다.`,d===u?y.start:y.down),e.do(...r(M(e,d,`current`))),e.phase(`잘라 보기`,p?`톱보다 높은 나무를 모두 잘라 더합니다. 잘린 길이는 ${B(d)}입니다.`:`톱보다 높은 나무가 없어 잘린 길이는 0입니다.`,y.cut),e.do(...r(P(e,d,t,i,!0))),p&&e.do({type:`focus`,ids:F(d)}),e.do(I(p)),e.phase(`판정`,a?`잘린 합 ${o(p,`이`,`가`)} 목표 ${s} 이상입니다. h = ${o(d,`을`,`를`)} 돌려줍니다.`:`잘린 합 ${o(p,`이`,`가`)} 목표 ${s}에 못 미칩니다. 한 칸 더 낮춰 다시 잘라 봅니다.`,a?y.found:y.check),e.do(L(a)),e.do(...z()),a)break;--d}let _=d;return e.step({title:`답 ${_}: ${h}번 시험하며 ${m}번 확인`,codeHighlights:y.found,...g(),answer:_,isKeyframe:!0}),e.phase(`답`,`답 ${_}은 맞게 찾았습니다. 하지만 톱 높이를 ${h}번 시험하며 나무를 ${m}번 살폈습니다.`,y.found),e.do(...r(M(e,_,`path`,`답 ${_}`))),e.phase(`최대 입력`,`최대 입력은 높이 10억, 나무 100만 그루라 높이를 1씩 내리면 최악에 10억 × 100만 = 10¹⁵번 확인합니다. 1초 안에 끝나지 않습니다.`,y.cut),e.do(R(`최대 입력: 10억 × 100만 = 10¹⁵번 (지금은 ${m}번)`)),W(e.finish())}var Y={id:`tree-cutting`,title:`나무 자르기`,level:`S2`,category:`binary-search`,sourceUrl:`https://www.acmicpc.net/problem/2805`,description:{summary:`한 줄로 선 나무들에서 필요한 길이 M만큼 나무를 가져가려 합니다. 절단기를 땅에서 H만큼 올려 두면 H보다 높은 나무는 H 위로 나온 만큼 잘리고, H 이하인 나무는 그대로 남습니다. 잘린 길이를 모두 합쳐 가져갈 때, 적어도 M을 가져가는 절단기 높이 H 중 가장 높은 값을 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력은 첫 줄에 나무 수 N과 가져갈 길이 M, 둘째 줄에 나무 높이 N개`,`나무 수 N은 1 이상 1,000,000 이하, 가져갈 길이 M은 1 이상 2,000,000,000 이하`,`나무 높이는 0 이상 1,000,000,000 이하의 정수이고, 높이의 합은 항상 M 이상`,`절단기 높이 H는 0 이상의 정수이고, H보다 높은 나무만 높은 만큼 잘림`,`적어도 M을 가져가는 H의 최댓값을 출력`,`시간 제한 1초, 메모리 제한 256MB`],examples:[{input:`4 7
20 15 10 17`,output:`15`},{input:`5 20
4 42 40 26 46`,output:`36`}]},keyIntuitions:[`톱을 높이면 가져가는 길이는 줄고 낮추면 늘어납니다. 그래서 "M 이상 가져가는 H 중 가장 높은 값"은 H를 이분 탐색하면 찾을 수 있습니다.`,`H를 하나 정하면 나무를 한 번 훑어 잘린 합을 바로 셀 수 있습니다. H의 범위가 0~10억이라 30번쯤만 시험하면 됩니다.`,`합이 M 이상이면 답 후보로 저장하고 더 높은 쪽을, 모자라면 낮은 쪽을 봅니다. 잘린 합은 최대 10¹⁵이라 Python과 JavaScript는 그대로 담기지만 C++이나 Java는 64비트 정수가 필요합니다.`],demo:{input:[s,c],label:`M = 20, 나무 높이 [4, 42, 40, 26, 46]`},workUnit:`나무 높이를 살펴본 횟수`,approaches:[{id:`tree-cutting-binary`,name:`높이를 이분 탐색`,rank:`BEST`,timeComplexity:`O(N log maxH)`,spaceComplexity:`O(1)`,verdict:`톱 높이를 반씩 줄여 가며 나무를 한 번 훑어 잘린 합을 세는 풀이로, 최대 입력에서도 30번쯤의 훑기로 끝납니다.`,pros:[`"이 높이로 M만큼 가져가나"를 한 번 훑어 판정하고, 높이 범위 10억을 약 30번의 판정으로 좁힙니다.`,`추가 메모리가 필요 없고 나무를 정렬하지 않아도 됩니다.`,`판정 식만 바꾸면 "~를 만족하는 최댓값·최솟값" 문제에 그대로 쓰는 일반적인 틀입니다.`],cons:[`"답이 높을수록 가져가는 길이가 줄어든다"는 단조성을 알아채야 합니다.`,`조건을 만족하는 마지막 값을 놓치지 않도록 lo = mid + 1, hi = mid - 1과 answer 저장을 짝지어야 합니다.`,`Python은 나무 100만 그루를 30번 훑어 시간 제한(5초)에 비교적 가깝습니다.`],whyThisRank:`답의 범위(0~10억)가 입력 크기보다 훨씬 크다는 것이 이분 탐색의 신호입니다. 높이 하나를 판정하는 비용이 나무 수 N뿐이라 가장 안전합니다.`,code:m,visualize:K},{id:`tree-cutting-sweep`,name:`높은 나무부터 정렬해 훑기`,rank:`ALTERNATIVE`,timeComplexity:`O(N log N)`,spaceComplexity:`O(N)`,verdict:`나무를 높은 순서로 세우고 위에서 k그루가 잘릴 때의 합을 식으로 풀어, 이분 탐색 없이 높이를 계산으로 구하는 풀이입니다.`,pros:[`정렬 한 번과 한 번의 훑기뿐이라 판정을 여러 번 되풀이하지 않습니다.`,`높이의 범위(10억)에 상관없이 나무 수 N만으로 시간이 정해집니다.`],cons:[`잘린 길이가 H에 대해 직선 조각이라는 이 문제만의 성질에 기대서, 판정 함수를 갈아 끼우는 일반적인 틀로 쓸 수 없습니다.`,`맨 끝의 땅(높이 0), 같은 높이 나무, 나누어떨어지지 않을 때의 내림 같은 경계를 직접 챙겨야 합니다.`,`정렬한 복사본이 필요해 메모리를 N만큼 더 씁니다.`],whyThisRank:`맞고 이론상 더 빠르지만, 경계 계산을 한 번 틀리면 답이 1씩 어긋납니다. 어떤 문제에도 쓰이는 이분 탐색 틀이 더 안전해서 정석 자리를 내줍니다.`,code:g,visualize:q},{id:`tree-cutting-linear`,name:`높이를 1씩 낮추며 전부 잘라 보기`,rank:`TRAP`,trap:`slow`,timeComplexity:`O(maxH × N)`,spaceComplexity:`O(1)`,verdict:`가장 높은 나무에서 톱을 1씩 낮추며 매번 모든 나무를 잘라 보는 풀이로, 답은 맞지만 최대 입력에서 끝나지 않습니다.`,pros:[`코드가 짧고 문제 그대로라 이해하기 쉽습니다.`,`높이가 작은 입력에서는 정확한 답을 냅니다.`],cons:[`높이가 최대 10억이면 톱을 10억 번까지 내릴 수 있습니다.`,`내릴 때마다 나무 100만 그루를 다시 훑어 최악에 10¹⁵번쯤 계산합니다.`],whyThisRank:`톱이 낮을수록 잘린 합이 늘어난다는 성질을 쓰지 않고 높이를 하나씩 확인합니다. 같은 판정을 이분 탐색으로 감싸기만 하면 정석 풀이가 됩니다.`,code:v,visualize:J}],checks:{cases:[{args:[7,[20,15,10,17]],expected:15},{args:[s,c],expected:36},{args:[3,[10]],expected:7},{args:[10,[4,6]],expected:0},{args:[6,[5,5,5]],expected:3},{args:[7,[10,10]],expected:6},{args:[5,[0,0,5]],expected:0},{args:[1,[1e9]],expected:999999999},{args:[2e9,[1e9,1e9]],expected:0}],random:e=>{for(;;){let t=Array.from({length:1+Math.floor(e()*8)},()=>Math.floor(e()*31)),n=t.reduce((e,t)=>e+t,0);if(n>0)return[1+Math.floor(e()*n),t]}}}};export{Y as default};