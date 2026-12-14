import{n as e,t}from"./index-B4U-RgwS.js";import{n}from"./layout-DFaYBMY_.js";import{a as r,c as i,i as a,l as o,r as s}from"./shared-CL29HWIp.js";var c=4,l=[48,9,71,54,16,63,42],u=[...l].sort((e,t)=>e-t),d=u.length,f=u[0],p=u[d-1],m=p-f,h=e=>e.join(`, `),g=e=>String(Number(e.toFixed(1))),_=e=>{let t=[0];for(let n=1;n<d;n++)u[n]-u[t[t.length-1]]>=e&&t.push(n);return t},v=(e,t)=>{let[n,r,i]=[t,d,0];for(;n<r;){let t=Math.floor((n+r)/2);i++,u[t]<e?n=t+1:r=t}return{index:n,probes:i}},y=e=>{let t=[0],n=[];for(;t.length<c;){let r=t[t.length-1],i=u[r]+e,{index:a,probes:o}=v(i,r+1);if(n.push({from:r,target:i,index:a,probes:o}),a===d)break;t.push(a)}return{routers:t,jumps:n,ok:t.length>=c}};function b(){let[e,t,n]=[1,m,0];for(;e<=t;){let r=Math.floor((e+t)/2);_(r).length>=c?[n,e]=[r,r+1]:t=r-1}return n}var x=b(),S=_(x).slice(0,c),C=e=>e.slice(1).map((t,n)=>u[t]-u[e[n]]),w={python:`def solution(c, houses):
    xs = sorted(houses)

    def can_place(d):
        count, last = 1, xs[0]  # 맨 앞 집에 하나 놓는다
        for x in xs[1:]:
            if x - last >= d:  # 앞 공유기와 d 이상 떨어진 집이면 놓는다
                count += 1
                last = x
        return count >= c

    lo, hi = 1, xs[-1] - xs[0]
    answer = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if can_place(mid):  # 거리 mid로 c개를 놓을 수 있다 → 더 넓게
            answer = mid
            lo = mid + 1
        else:  # 못 놓는다 → 더 좁게
            hi = mid - 1
    return answer`,javascript:`function solution(c, houses) {
  const xs = [...houses].sort((a, b) => a - b);

  const canPlace = (d) => {
    let count = 1;
    let last = xs[0]; // 맨 앞 집에 하나 놓는다
    for (let i = 1; i < xs.length; i++) {
      if (xs[i] - last >= d) { // 앞 공유기와 d 이상 떨어진 집이면 놓는다
        count++;
        last = xs[i];
      }
    }
    return count >= c;
  };

  let lo = 1;
  let hi = xs[xs.length - 1] - xs[0];
  let answer = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (canPlace(mid)) { // 거리 mid로 c개를 놓을 수 있다 → 더 넓게
      answer = mid;
      lo = mid + 1;
    } else { // 못 놓는다 → 더 좁게
      hi = mid - 1;
    }
  }
  return answer;
}`},T={sort:a(w,[`xs = sorted(houses)`],[`const xs = [...houses]`]),start:a(w,[`lo, hi = 1,`,`answer = 0`],[`let lo = 1`,`let hi = `,`let answer = 0`]),mid:a(w,[`while lo <= hi`,`mid = (lo + hi) // 2`],[`while (lo <= hi)`,`const mid = Math.floor`]),place:e=>a(w,[`count, last = 1, xs[0]`,`for x in xs[1:]`,`if x - last >= d`,...e?[`count += 1`,`last = x`]:[],`return count >= c`],[`let count = 1`,`let last = xs[0]`,`for (let i = 1`,`if (xs[i] - last >= d)`,...e?[`count++`,`last = xs[i]`]:[],`return count >= c`]),pass:a(w,[`if can_place(mid)`,`answer = mid`,`lo = mid + 1`],[`if (canPlace(mid))`,`answer = mid`,`lo = mid + 1`]),fail:a(w,[`if can_place(mid)`,`else:`,`hi = mid - 1`],[`if (canPlace(mid))`,`} else {`,`hi = mid - 1`]),done:a(w,[`while lo <= hi`,`return answer`],[`while (lo <= hi)`,`return answer`])},E={python:`from bisect import bisect_left

def solution(c, houses):
    xs = sorted(houses)
    n = len(xs)

    def can_place(d):
        count, i = 1, 0  # 맨 앞 집(i번)에 하나 놓는다
        while count < c:
            # xs[i] + d 이상인 첫 집으로 곧장 건너뛴다 (이분 탐색)
            i = bisect_left(xs, xs[i] + d, i + 1)
            if i == n:  # 그런 집이 없다
                return False
            count += 1
        return True

    lo, hi = 1, xs[-1] - xs[0]
    answer = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        if can_place(mid):  # 거리 mid로 c개를 놓을 수 있다 → 더 넓게
            answer = mid
            lo = mid + 1
        else:  # 못 놓는다 → 더 좁게
            hi = mid - 1
    return answer`,javascript:`function solution(c, houses) {
  const xs = [...houses].sort((a, b) => a - b);
  const n = xs.length;

  // from번 집부터 target 이상인 첫 집 번호 (없으면 n)
  const firstAtLeast = (target, from) => {
    let lo = from;
    let hi = n;
    while (lo < hi) {
      const m = Math.floor((lo + hi) / 2);
      if (xs[m] < target) lo = m + 1;
      else hi = m;
    }
    return lo;
  };

  const canPlace = (d) => {
    let count = 1;
    let i = 0; // 맨 앞 집(i번)에 하나 놓는다
    while (count < c) {
      i = firstAtLeast(xs[i] + d, i + 1); // xs[i] + d 이상인 첫 집으로 곧장 건너뛴다
      if (i === n) return false; // 그런 집이 없다
      count++;
    }
    return true;
  };

  let lo = 1;
  let hi = xs[n - 1] - xs[0];
  let answer = 0;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (canPlace(mid)) { // 거리 mid로 c개를 놓을 수 있다 → 더 넓게
      answer = mid;
      lo = mid + 1;
    } else { // 못 놓는다 → 더 좁게
      hi = mid - 1;
    }
  }
  return answer;
}`},D={sort:a(E,[`xs = sorted(houses)`],[`const xs = [...houses]`]),start:a(E,[`lo, hi = 1,`,`answer = 0`],[`let lo = 1`,`let hi = `,`let answer = 0`]),mid:a(E,[`while lo <= hi`,`mid = (lo + hi) // 2`],[`while (lo <= hi)`,`const mid = Math.floor`]),place:e=>a(E,[`count, i = 1, 0`,`while count < c`,`i = bisect_left(`,`if i == n`,...e?[`count += 1`,`return True`]:[`return False`]],[`let count = 1`,`let i = 0`,`while (count < c)`,`i = firstAtLeast(`,`if (i === n)`,...e?[`count++`,`return true`]:[`return false`]]),pass:a(E,[`if can_place(mid)`,`answer = mid`,`lo = mid + 1`],[`if (canPlace(mid))`,`answer = mid`,`lo = mid + 1`]),fail:a(E,[`if can_place(mid)`,`else:`,`hi = mid - 1`],[`if (canPlace(mid))`,`} else {`,`hi = mid - 1`]),done:a(E,[`while lo <= hi`,`return answer`],[`while (lo <= hi)`,`return answer`])},O={python:`# 주의: 양 끝에 놓고 균등 간격 자리에 가까운 집에 놓는 직관 풀이는 틀립니다
def solution(c, houses):
    xs = sorted(houses)
    n = len(xs)
    used = [False] * n
    used[0] = used[n - 1] = True  # 양 끝 집에 먼저 놓는다

    for k in range(1, c - 1):
        target = xs[0] + k * (xs[-1] - xs[0]) / (c - 1)  # 균등 간격 자리
        near = -1
        for i in range(n):
            if not used[i] and (near < 0 or abs(xs[i] - target) < abs(xs[near] - target)):
                near = i
        used[near] = True  # 그 자리에 가장 가까운 안 쓴 집에 놓는다

    spots = [x for x, u in zip(xs, used) if u]
    return min(b - a for a, b in zip(spots, spots[1:]))`,javascript:`// 주의: 양 끝에 놓고 균등 간격 자리에 가까운 집에 놓는 직관 풀이는 틀립니다
function solution(c, houses) {
  const xs = [...houses].sort((a, b) => a - b);
  const n = xs.length;
  const used = Array(n).fill(false);
  used[0] = used[n - 1] = true; // 양 끝 집에 먼저 놓는다

  for (let k = 1; k <= c - 2; k++) {
    const target = xs[0] + (k * (xs[n - 1] - xs[0])) / (c - 1); // 균등 간격 자리
    let near = -1;
    for (let i = 0; i < n; i++) {
      if (!used[i] && (near < 0 || Math.abs(xs[i] - target) < Math.abs(xs[near] - target))) near = i;
    }
    used[near] = true; // 그 자리에 가장 가까운 안 쓴 집에 놓는다
  }

  const spots = xs.filter((_, i) => used[i]);
  let gap = Infinity;
  for (let i = 1; i < spots.length; i++) gap = Math.min(gap, spots[i] - spots[i - 1]);
  return gap;
}`},k={sort:a(O,[`xs = sorted(houses)`],[`const xs = [...houses]`]),ends:a(O,[`used = [False] * n`,`used[0] = used[n - 1]`],[`const used = Array(n)`,`used[0] = used[n - 1]`]),target:a(O,[`for k in range(1, c - 1)`,`target = xs[0]`],[`for (let k = 1`,`const target = xs[0]`]),find:a(O,[`near = -1`,`for i in range(n)`,`if not used[i]`],[`let near = -1`,`for (let i = 0; i < n`,`if (!used[i]`]),put:a(O,[`used[near] = True`],[`used[near] = true`]),pick:a(O,[`for k in range(1, c - 1)`,`target = xs[0]`,`near = -1`,`for i in range(n)`,`if not used[i]`,`used[near] = True`],[`for (let k = 1`,`const target = xs[0]`,`let near = -1`,`for (let i = 0; i < n`,`if (!used[i]`,`used[near] = true`]),gap:a(O,[`spots = [x for`,`return min(`],[`const spots = xs.filter`,`let gap = Infinity`,`for (let i = 1; i < spots.length`,`gap = Math.min`]),done:a(O,[`return min(`],[`return gap`])},A=720,ee=80,te=540,j=n({x:ee,w:te,min:f,max:p}),M=n({x:ee,w:te,min:0,max:m}),N=36,P=70,ne=e=>({house:t=>({x:j(t)-N/2,y:e,w:N,h:N}),label:t=>({x:j(t)-N/2,y:e+N+10,w:N,h:18}),groundY:e+N+4,calc:{x:0,y:e+N+40,w:A,h:26},height:e+N+72}),F=170,re=44,I=e=>`house:${e}`,ie=e=>`no:${e}`,L=e=>e.map(I);function R(e,t){let n=ne(e),r=[],i={x:0,y:0,w:A,h:n.height};t&&r.push({id:`track`,kind:`line`,rect:i,tone:`trail`,points:[[M(1),106],[M(m),106]]},{id:`axis:label`,kind:`text`,rect:{x:6,y:94,w:64,h:24},tone:`muted`,text:`거리 눈금`}),r.push({id:`ground`,kind:`line`,rect:i,tone:`trail`,points:[[j(f)-30,n.groundY],[j(p)+30,n.groundY]]});for(let e of l){let t=u.indexOf(e);r.push({id:I(t),kind:`cell`,rect:n.house(e),tone:`plain`,text:String(e)}),r.push({id:ie(t),kind:`text`,rect:n.label(e),tone:`muted`,text:``})}return r.push({id:`calc`,kind:`text`,rect:n.calc,text:`입력 순서: ${h(l)}`}),{width:A,height:n.height,items:r}}var z=e=>({type:`wait`,ms:e}),B=(e,t,n=!1)=>({type:`set`,id:e,patch:t,...n?{pop:n}:{}}),V=(e,t)=>B(e,{tone:t}),H=e=>B(`calc`,{text:e}),U=(...e)=>({type:`focus`,ids:e}),W=(e,t,n,r)=>({type:`arrow`,from:e,to:t,verdict:n,label:r}),G=()=>i([{type:`unfocus`},{type:`clearMarks`}]),K=()=>Array.from({length:d},(e,t)=>V(I(t),`plain`)),q=(e,{id:t,kind:n,...r})=>e.has(t)?{type:`set`,id:t,patch:r}:{type:`add`,item:{id:t,kind:n,...r}},ae=20,oe=2e3,J=e=>Math.max(0,...e.actions.map(t=>t.start+t.duration-e.start)),Y=n=>{for(let r of n.steps){let{phases:n}=e(r);n.forEach((e,i)=>{let a=i<n.length-1?140:r.isKeyframe?t:320,o=[...r.phases[i].caption].length*ae-a;e.end-e.start<o&&r.phases[i].actions.push(z(Math.ceil(o-J(e))))});let i=e(r),a=i.phases.at(-1),o=oe-i.total;o>0&&r.phases.at(-1).actions.push(z(a.end-a.start+o-J(a)))}return n},X=()=>i([...u.map((e,t)=>B(ie(t),{text:`${t+1}번`})),H(`정렬한 좌표: ${h(u)}`)]),Z=`집 좌표가 뒤섞여 들어옵니다. 이웃한 집을 바로 알 수 있도록 왼쪽부터 오른쪽으로 정렬해 번호를 붙입니다.`,Q=(e,t)=>[{id:`range`,kind:`zone`,rect:{x:M(e-.5),y:94,w:M(t+.5)-M(e-.5),h:24}},{id:`lo`,kind:`token`,rect:{x:M(e-.5)-P,y:30,w:P,h:24},tone:`plain`,text:`lo ${e}`},{id:`hi`,kind:`token`,rect:{x:M(t+.5),y:30,w:P,h:24},tone:`plain`,text:`hi ${t}`}],se=e=>({id:`answer`,kind:`token`,rect:{x:M(e)-44,y:0,w:88,h:24},tone:`path`,text:`answer ${e}`}),ce=(e,t,n)=>[q(e,{id:`probe`,kind:`token`,rect:{x:M(t)-2,y:88,w:4,h:30},tone:n}),q(e,{id:`probe:label`,kind:`token`,rect:{x:M(t)-44,y:62,w:88,h:26},tone:n,text:`mid ${t}`})],le=(e,t,n,r,a)=>{let[o,s,c]=Q(n,r);e.do(...i([q(e,o),q(e,t?s:c),...t?[q(e,se(a))]:[]]))},$=(e,t,n,i,a)=>(e?`${n}개 ≥ ${c}개라 거리 ${s(t,`은`,`는`)} 됩니다. answer를 ${r(t)}, lo를 ${r(i)} 바꿉니다.`:`${n}개 < ${c}개라 거리 ${s(t,`은`,`는`)} 안 됩니다. hi를 ${r(a)} 줄입니다.`)+(i>a?` lo가 hi보다 커져 탐색이 끝납니다.`:``),ue=(e,t)=>{let n=C(t);e.do(...i([{type:`remove`,id:`range`},{type:`remove`,id:`probe`},{type:`remove`,id:`probe:label`},V(`lo`,`muted`),V(`hi`,`muted`),...t.map(e=>V(I(e),`path`)),...n.map((e,n)=>W(I(t[n]),I(t[n+1]),`good`,`거리 ${e}`)),H(`이웃한 거리 ${h(n)} 중 가장 작은 값 = ${Math.min(...n)}`)]))},de=(e,t,n)=>`거리 ${r(t)} 놓은 공유기 ${c}개입니다. 이웃한 거리는 ${h(C(e))}이고 가장 가까운 거리가 답 ${t}입니다.`+(n?` 거리 ${s(t+1,`은`,`는`)} 앞에서 놓을 수 없는 것으로 확인했습니다.`:``);function fe(){let e=new o(R(F,!0)),[t,n,r]=[1,m,0],a=0,l={xs:`-`,lo:`-`,hi:`-`,mid:`-`,count:`-`,last:`-`,answer:`-`},f=()=>({work:a,variables:{...l}}),p=[];for(l.xs=`[${h(u)}]`,e.step({title:`집을 좌표 순서로 정렬`,codeHighlights:T.sort,...f()}),e.phase(`정렬`,Z),e.do(...X()),Object.assign(l,{lo:t,hi:n,answer:r}),e.step({title:`거리의 범위 1 ~ ${m}`,codeHighlights:T.start,...f()}),e.phase(`범위 정하기`,`이웃한 두 공유기 사이 거리는 작아도 1, 커도 맨 끝 두 집 사이의 ${m}입니다. 답은 이 안에 있습니다.`),e.do(...i([...Q(t,n).map(t=>q(e,t)),H(`거리의 범위 1 ~ ${m}`)]));t<=n;){let[o,m]=[t,n],h=Math.floor((t+n)/2),g=_(h),v=g.length,y=v>=c;y?[r,t]=[h,h+1]:n=h-1,y||p.push(h),a+=d-1,Object.assign(l,{lo:t,hi:n,mid:h,count:v,last:u[g[v-1]],answer:r}),e.step({title:`거리 ${h}: ${y?`놓을 수 있음, 더 넓게`:`못 놓음, 더 좁게`}`,codeHighlights:y?T.pass:T.fail,...f()}),e.phase(`가운데 고르기`,`mid = ⌊(${o} + ${m}) ÷ 2⌋ = ${h}입니다. 공유기 ${c}개를 ${h} 이상 띄울 수 있을까요?`,T.mid),e.do(...i([...ce(e,h,`current`),H(`거리 ${h} 이상으로 ${c}개를 놓을 수 있을까?`)])),e.phase(`공유기 놓기`,`${u[0]}에 먼저 놓고, 앞 공유기와 ${h} 이상 떨어진 집마다 놓습니다(가까운 집은 주황). 모두 ${v}개를 놓았습니다.`,T.place(v>1)),e.do(...i([V(I(0),`chosen`),H(`맨 왼쪽 집 ${u[0]}에 먼저 놓음 · 설치 1개`)])),g.slice(1).forEach((t,n)=>{let r=g[n],a=Array.from({length:t-r-1},(e,t)=>r+1+t);e.do(...i([W(I(r),I(t),`good`,`거리 ${u[t]-u[r]}`),V(I(t),`chosen`),...a.map(e=>V(I(e),`bad`)),H(`설치 ${n+2}개 · 마지막 공유기 ${u[t]}`)]))});let b=Array.from({length:d-1-g[v-1]},(e,t)=>g[v-1]+1+t);b.length&&e.do(...i([...b.map(e=>V(I(e),`bad`)),H(`설치 ${v}개 · 남은 집은 모두 너무 가까움`)])),e.phase(`범위 줄이기`,$(y,h,v,t,n),y?T.pass:T.fail),le(e,y,t,n,r),e.do(...i([...G(),...K(),H(y?`설치 ${v}개 ≥ ${c}개 → 거리 ${s(h,`은`,`는`)} 가능`:`설치 ${v}개 < ${c}개 → 거리 ${s(h,`은`,`는`)} 불가능`)]))}let g=S;return Object.assign(l,{mid:`-`,count:c,last:u[g[3]]}),e.step({title:`가장 인접한 거리의 최댓값 ${r}`,codeHighlights:T.done,...f(),answer:r,isKeyframe:!0}),e.phase(`정답`,de(g,r,p.includes(r+1))),ue(e,g),Y(e.finish())}function pe(){let e=new o(R(F,!0)),[t,n,r]=[1,m,0],a=0,l={xs:`-`,lo:`-`,hi:`-`,mid:`-`,count:`-`,i:`-`,answer:`-`},f=()=>({work:a,variables:{...l}}),p=[];for(l.xs=`[${h(u)}]`,e.step({title:`집을 좌표 순서로 정렬`,codeHighlights:D.sort,...f()}),e.phase(`정렬`,Z),e.do(...X()),Object.assign(l,{lo:t,hi:n,answer:r}),e.step({title:`거리의 범위 1 ~ ${m}`,codeHighlights:D.start,...f()}),e.phase(`범위 정하기`,`이웃한 두 공유기 사이 거리는 작아도 1, 커도 맨 끝 두 집 사이의 ${m}입니다. 정석과 같은 범위에서 시작합니다.`),e.do(...i([...Q(t,n).map(t=>q(e,t)),H(`거리의 범위 1 ~ ${m}`)]));t<=n;){let[o,m]=[t,n],h=Math.floor((t+n)/2),{routers:g,jumps:_,ok:v}=y(h),b=g.length,x=_.reduce((e,t)=>e+t.probes,0);v?[r,t]=[h,h+1]:n=h-1,v||p.push(h),a+=x,Object.assign(l,{lo:t,hi:n,mid:h,count:b,i:g[b-1],answer:r}),e.step({title:`거리 ${h}: ${v?`놓을 수 있음, 더 넓게`:`못 놓음, 더 좁게`}`,codeHighlights:v?D.pass:D.fail,...f()}),e.phase(`가운데 고르기`,`mid = ⌊(${o} + ${m}) ÷ 2⌋ = ${h}입니다. 공유기 ${c}개를 ${h} 이상 띄울 수 있을까요?`,D.mid),e.do(...i([...ce(e,h,`current`),H(`거리 ${h} 이상으로 ${c}개를 놓을 수 있을까?`)])),e.phase(`건너뛰며 놓기`,`집을 하나씩 안 보고 이분 탐색으로 "${h} 이상 떨어진 첫 집"에 곧장 건너뜁니다(안 본 집은 흐리게). 비교 ${x}번에 ${b}개를 놓았습니다.`,D.place(v)),e.do(...i([V(I(0),`chosen`),H(`맨 왼쪽 집 ${u[0]}에 먼저 놓음 · 설치 1개`)])),_.forEach((t,n)=>{let r=g.slice(0,n+1);t.index===d?e.do(...i([U(...L(r)),H(`${u[t.from]} + ${h} = ${t.target} 이상인 집이 없음 (비교 ${t.probes}번)`)])):e.do(...i([U(...L([...r,t.index])),W(I(t.from),I(t.index),`good`,`${t.target} 이상`),V(I(t.index),`chosen`),H(`${u[t.from]} + ${h} = ${t.target} 이상인 첫 집은 ${u[t.index]} (비교 ${t.probes}번)`)]))}),e.phase(`범위 줄이기`,$(v,h,b,t,n),v?D.pass:D.fail),le(e,v,t,n,r),e.do(...i([...G(),...K(),H(v?`설치 ${b}개 ≥ ${c}개 → 거리 ${s(h,`은`,`는`)} 가능`:`설치 ${b}개 < ${c}개 → 거리 ${s(h,`은`,`는`)} 불가능`)]))}let g=S;return Object.assign(l,{mid:`-`,count:c,i:g[3]}),e.step({title:`가장 인접한 거리의 최댓값 ${r}`,codeHighlights:D.done,...f(),answer:r,isKeyframe:!0}),e.phase(`정답`,de(g,r,p.includes(r+1))),ue(e,g),Y(e.finish())}function me(){let e=Array(d).fill(!1);e[0]=e[d-1]=!0;let t=[];for(let n=1;n<=2;n++){let r=u[0]+n*m/3,i=Array.from({length:d},(e,t)=>t).filter(t=>!e[t]),a=-1;for(let e of i)(a<0||Math.abs(u[e]-r)<Math.abs(u[a]-r))&&(a=e);e[a]=!0,t.push({k:n,target:r,unused:i,near:a})}let n=Array.from({length:d},(e,t)=>t).filter(t=>e[t]);return{picks:t,spots:n,gap:Math.min(...C(n))}}function he(){let e=new o(R(re,!1)),t=me(),n=e=>`target:${e}`,r=0,a={xs:`-`,k:`-`,target:`-`,near:`-`,"놓은 집":`-`},c=()=>({work:r,variables:{...a}}),l=[];a.xs=`[${h(u)}]`,e.step({title:`집을 좌표 순서로 정렬`,codeHighlights:k.sort,...c()}),e.phase(`정렬`,Z),e.do(...X()),l.push(0,d-1),a[`놓은 집`]=h(l.map(e=>u[e])),e.step({title:`양 끝 집 ${u[0]}, ${u[d-1]}에 먼저 놓기`,codeHighlights:k.ends,...c()}),e.phase(`양 끝 놓기`,`가장 멀리 떨어진 맨 왼쪽 집 ${s(u[0],`과`,`와`)} 맨 오른쪽 집 ${u[d-1]}에 공유기를 먼저 놓습니다.`),e.do(...i([V(I(0),`chosen`),V(I(d-1),`chosen`),H(`양 끝 ${u[0]}, ${u[d-1]}에 설치 · 남은 공유기 2개`)]));for(let{k:o,target:f,unused:p,near:_}of t.picks){let t=Math.abs(u[_]-f);r+=p.length,a.k=o,a.target=g(f),a.near=u[_],l.push(_),a[`놓은 집`]=h(l.map(e=>u[e]).sort((e,t)=>e-t)),e.step({title:`${o}번째 등분점 ${g(f)} → 가장 가까운 집 ${u[_]}`,codeHighlights:k.pick,...c()}),e.phase(`등분점 구하기`,`${o}번째 공유기는 ${s(u[0],`과`,`와`)} ${u[d-1]} 사이를 3등분한 자리 ${u[0]} + ${o} × ${m} ÷ 3 = ${g(f)}에 놓으려 합니다.`,k.target),e.do(...i([{type:`add`,item:{id:n(o),kind:`token`,rect:{x:j(f)-28,y:0,w:56,h:26},tone:`queued`,text:g(f)}},H(`${o}번째 등분점 = ${g(f)}`)])),e.phase(`가까운 집 찾기`,`등분점 ${g(f)}에서 아직 안 쓴 집 ${p.length}곳까지 거리를 재 봅니다. 가장 가까운 집은 ${u[_]}(거리 ${g(t)})입니다.`,k.find),e.do(...i([U(n(o),...L(p)),H(`안 쓴 집 ${h(p.map(e=>u[e]))}까지 거리를 잼`)]),W(n(o),I(_),`good`,`거리 ${g(t)}`)),e.phase(`놓기`,`${u[_]}에 놓습니다. 이 집은 이제 안 쓴 집이 아닙니다.`,k.put),e.do(...i([V(I(_),`chosen`),V(n(o),`muted`),...G(),H(`놓은 집: ${a[`놓은 집`]}`)]))}let{spots:f}=t,p=C(f),_=p.indexOf(t.gap),[v,y]=[f[_],f[_+1]];r+=p.length,Object.assign(a,{k:`-`,target:`-`,near:`-`,"놓은 집":h(f.map(e=>u[e]))}),e.step({title:`놓은 공유기 ${h(f.map(e=>u[e]))} 사이 거리 재기`,codeHighlights:k.gap,...c()}),e.phase(`거리 재기`,`이웃한 공유기 사이 거리는 ${h(p)}입니다. 가장 가까운 ${s(u[v],`과`,`와`)} ${u[y]}의 거리 ${s(t.gap,`이`,`가`)} 그리디의 답입니다.`,k.gap),e.do(...i([...p.map((e,t)=>W(I(f[t]),I(f[t+1]),t===_?`bad`:`good`,`거리 ${e}`)),V(I(v),`bad`),V(I(y),`bad`),H(`그리디: 이웃한 거리 ${h(p)} 중 가장 작은 값 = ${t.gap}`)]));let b=C(S),w=e=>S.includes(e)?`good`:f.includes(e)?`bad`:`plain`;return e.step({title:`그리디 답 ${t.gap}, 정답은 ${x}`,codeHighlights:k.done,...c(),answer:t.gap,isKeyframe:!0}),e.phase(`정답과 비교`,`공유기를 ${h(S.map(e=>u[e]))}에 놓으면 이웃한 거리 ${h(b)} 중 가장 작은 값이 ${x}입니다. 그리디는 ${s(u[v],`과`,`와`)} ${s(u[y],`이`,`가`)} 붙는 것을 막지 못해 ${x-t.gap}만큼 손해를 봅니다.`),e.do(...i([{type:`clearMarks`},...Array.from({length:d},(e,t)=>V(I(t),w(t))),...b.map((e,t)=>W(I(S[t]),I(S[t+1]),`good`,`거리 ${e}`)),H(`그리디 ${t.gap} < 정답 ${x}`)])),Y(e.finish())}var ge={id:`router-install`,title:`공유기 설치`,level:`G4`,category:`binary-search`,sourceUrl:`https://www.acmicpc.net/problem/2110`,description:{summary:`수직선 위에 집이 여러 채 있고 집마다 좌표가 다릅니다(입력 순서는 정렬되어 있지 않을 수 있습니다). 이 중 C채에 공유기를 한 대씩 설치하려 합니다. 이웃한 두 공유기 사이 거리 가운데 가장 짧은 거리를 최대한 길게 만들도록 설치할 때, 그 거리를 구합니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력은 첫 줄에 집의 수 N과 공유기의 수 C, 다음 N줄에 집의 좌표 xi(정렬되어 있지 않을 수 있음)`,`집의 수 N은 2 이상 200,000 이하, 공유기의 수 C는 2 이상 N 이하`,`좌표 xi는 0 이상 1,000,000,000 이하의 정수이고 서로 다름`,`한 집에는 공유기를 하나만 설치할 수 있음`,`출력은 가장 인접한 두 공유기 사이의 거리의 최댓값`,`시간 제한 2초, 메모리 제한 128MB`],examples:[{input:`5 3
1
2
8
4
9`,output:`3`}]},keyIntuitions:[`공유기를 놓는 모든 경우를 따지면 너무 많습니다. 양 끝에 먼저 놓고 균등 간격 자리에 가까운 집을 고르는 직관도, 고른 집이 서로 붙어 버려 틀립니다.`,`질문을 뒤집어 "가장 가까운 거리를 d 이상으로 C개를 놓을 수 있나?"를 묻습니다. 정렬한 뒤 맨 왼쪽 집부터 앞 공유기와 d 이상 떨어진 집마다 놓으면 가장 많이 놓을 수 있어서, 판정은 집을 한 번 훑으면 끝납니다.`,`d가 커질수록 놓기 어려워지는 한쪽 방향이라서, 놓을 수 있는 가장 큰 d를 이분 탐색합니다. 정렬 O(N log N)에 판정 O(N)을 좌표 범위의 log(약 30)번 하면 최대 입력도 순식간입니다.`],demo:{input:[c,l],label:`C = ${c}, 집 좌표 = [${h(l)}]`},workUnit:`집을 비교한 횟수`,approaches:[{id:`router-binary`,name:`거리를 이분 탐색`,rank:`BEST`,timeComplexity:`O(N log N + N log X)`,spaceComplexity:`O(N)`,verdict:`거리 d를 이분 탐색하고, d마다 왼쪽 집부터 d 이상 떨어진 집에 차례로 놓아 보며 C개가 되는지 확인하는 풀이입니다.`,pros:[`판정이 "앞 공유기와 d 이상 떨어졌나?" 한 번의 훑기라 코드가 짧고 틀릴 곳이 적습니다.`,`확인 횟수가 log₂(좌표 범위) ≈ 30번이라 집 20만 채도 판정 600만 번 남짓이면 끝납니다.`,`맨 왼쪽 집부터 되도록 일찍 놓는 것이 가장 많이 놓는 방법이라서, 판정이 정확합니다.`],cons:[`"d를 정해 놓고 놓을 수 있나?"로 질문을 뒤집는 발상이 필요합니다.`,`입력이 정렬되어 있다는 보장이 없어 먼저 정렬해야 하고, C개가 넘게 놓여도 통과(count >= c)임을 놓치기 쉽습니다.`],whyThisRank:`거리가 커질수록 놓기 어려워지는 단조성이 있어 최대 거리를 이분 탐색할 수 있고, 판정은 집을 한 번 훑는 그리디라 가장 단순하고 안전합니다.`,code:w,visualize:fe},{id:`router-jump`,name:`건너뛰며 확인하는 이분 탐색`,rank:`ALTERNATIVE`,timeComplexity:`O(N log N + C log N log X)`,spaceComplexity:`O(N)`,verdict:`같은 이분 탐색이지만 판정할 때 집을 하나씩 보지 않고, 공유기마다 "앞 공유기 + d 이상인 첫 집"을 이분 탐색으로 곧장 찾아 건너뜁니다.`,pros:[`C가 작으면 판정이 집 수 N이 아니라 C번의 이분 탐색(C log N)이라, 집이 20만 채여도 훨씬 적게 비교합니다.`,`공유기를 C개 놓으면 바로 멈춰 남은 집을 볼 필요가 없습니다.`],cons:[`C가 N에 가까우면 공유기마다 이분 탐색을 해서 오히려 정석보다 비교가 늘어납니다(그림의 7채, 4개도 그렇습니다).`,`이분 탐색 안에 이분 탐색이 들어가 코드가 더 길고, 경계(건너뛸 집이 없는 경우)를 하나 더 챙겨야 합니다.`],whyThisRank:`답은 정석과 같고 C가 작을 때는 빠르지만, 정석의 한 번 훑기도 이미 충분히 빨라서 얻는 것이 적습니다. 코드가 복잡해지는 만큼 대안입니다.`,code:E,visualize:pe},{id:`router-even`,name:`균등 간격 자리에 놓기`,rank:`TRAP`,trap:`wrong`,timeComplexity:`O(N log N + N × C)`,spaceComplexity:`O(N)`,verdict:`양 끝 집에 먼저 놓고 남은 공유기를 균등 간격 자리에 가장 가까운 집에 놓는 직관 풀이로, 빠르지만 가까운 집이 붙어 정답을 놓칩니다.`,pros:[`이분 탐색 없이 정렬과 몇 번의 훑기뿐이라 코드가 짧고 빠릅니다.`,`공유기를 2개만 놓는 경우(C = 2)는 양 끝에 놓는 것이 정답이라 맞습니다.`],cons:[`집이 균등하게 있지 않으면 등분점에 가까운 집이 서로 붙어서, 가장 가까운 거리가 정답보다 작아집니다.`,`그림의 7채에서는 등분점 29.7, 50.3에 가까운 42와 48을 골라 거리 6에 그치지만, 정답은 9, 42, 54, 71에 놓은 12입니다.`],whyThisRank:`공유기끼리의 거리가 아니라 "등분점과의 거리"를 줄이는 방법이라, 목표(가장 가까운 거리를 최대로)와 다릅니다. "d 이상으로 놓을 수 있나?"를 묻는 이분 탐색이 필요합니다.`,code:O,visualize:he}],checks:{cases:[{args:[3,[1,2,8,4,9]],expected:3},{args:[2,[7,3]],expected:4},{args:[2,[5,1,9]],expected:8},{args:[3,[1,2,3]],expected:1},{args:[4,[10,1,5,3]],expected:2},{args:[2,[0,1e9]],expected:1e9},{args:[3,[1,5e8,0,1e9]],expected:5e8},{args:[c,l],expected:12}],random:e=>{let t=2+Math.floor(e()*7),n=Array.from({length:41},(e,t)=>t),r=Array.from({length:t},()=>n.splice(Math.floor(e()*n.length),1)[0]);return[2+Math.floor(e()*(t-1)),r]}}};export{ge as default};