import{i as e,t}from"./layout-DFaYBMY_.js";import{c as n,i as r,l as i,n as a,r as o}from"./shared-CL29HWIp.js";import{t as s}from"./lane-BzDhdR3X.js";import{t as c}from"./pacing-CCzsDwcJ.js";var l=[[1,0,0,0],[0,0,-1,0],[0,0,0,1]],u=l.length,d=l[0].length,f=[[-1,0],[1,0],[0,-1],[0,1]],p=([e,t])=>`${e},${t}`,m=(e,t)=>e[0]===t[0]&&e[1]===t[1],h=e=>`cell:${p(e)}`,g=([e,t])=>f.map(([n,r])=>[e+n,t+r]).filter(([e,t])=>e>=0&&e<u&&t>=0&&t<d),_=e=>e.map(a).join(`, `),v=l.flatMap((e,t)=>e.flatMap((e,n)=>e===1?[[t,n]]:[])),y=(()=>{let e=l.map(e=>e.map(e=>e===1?0:-1)),t=[...v];for(let n=0;n<t.length;n++){let r=t[n];for(let[n,i]of g(r))l[n][i]===0&&e[n][i]===-1&&(e[n][i]=e[r[0]][r[1]]+1,t.push([n,i]))}return Math.max(...e.flat())})(),b={python:`from collections import deque

def solution(box):
    n, m = len(box), len(box[0])
    dx = [-1, 1, 0, 0]  # 상, 하, 좌, 우
    dy = [0, 0, -1, 1]

    day = [[-1] * m for _ in range(n)]
    queue = deque()
    for i in range(n):
        for j in range(m):
            if box[i][j] == 1:
                day[i][j] = 0  # 처음 익은 토마토는 0일째
                queue.append((i, j))  # 모두 한꺼번에 큐에 넣고 시작

    while queue:
        x, y = queue.popleft()
        for k in range(4):
            nx, ny = x + dx[k], y + dy[k]
            if 0 <= nx < n and 0 <= ny < m:
                if box[nx][ny] == 0 and day[nx][ny] == -1:
                    day[nx][ny] = day[x][y] + 1
                    queue.append((nx, ny))

    answer = 0
    for i in range(n):
        for j in range(m):
            if box[i][j] == 0 and day[i][j] == -1:
                return -1  # 끝내 익지 못한 토마토
            answer = max(answer, day[i][j])
    return answer`,javascript:`function solution(box) {
  const n = box.length;
  const m = box[0].length;
  const dx = [-1, 1, 0, 0]; // 상, 하, 좌, 우
  const dy = [0, 0, -1, 1];

  const day = Array.from({ length: n }, () => Array(m).fill(-1));
  const queue = [];
  let head = 0; // shift() 대신 머리 인덱스로 꺼냅니다
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 1) {
        day[i][j] = 0; // 처음 익은 토마토는 0일째
        queue.push([i, j]); // 모두 한꺼번에 큐에 넣고 시작
      }
    }
  }

  while (head < queue.length) {
    const [x, y] = queue[head++];
    for (let k = 0; k < 4; k++) {
      const nx = x + dx[k];
      const ny = y + dy[k];
      if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0 && day[nx][ny] === -1) {
        day[nx][ny] = day[x][y] + 1;
        queue.push([nx, ny]);
      }
    }
  }

  let answer = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 0 && day[i][j] === -1) return -1; // 끝내 익지 못한 토마토
      answer = Math.max(answer, day[i][j]);
    }
  }
  return answer;
}`},x={mark0:r(b,[`if box[i][j] == 1`,`day[i][j] = 0`],[`if (box[i][j] === 1)`,`day[i][j] = 0`]),enqueue0:r(b,[`queue.append((i, j))`],[`queue.push([i, j])`]),run:r(b,[`queue = deque()`],[`const queue = []`]),start:r(b,[`if box[i][j] == 1`,`day[i][j] = 0`,`queue.append((i, j))`],[`if (box[i][j] === 1)`,`day[i][j] = 0`,`queue.push([i, j])`]),pop:r(b,[`while queue:`,`x, y = queue.popleft()`],[`while (head < queue.length)`,`const [x, y] = queue[head++]`]),look:r(b,[`for k in range(4)`,`nx, ny = x + dx[k]`,`if 0 <= nx < n and 0 <= ny < m`,`if box[nx][ny] == 0 and day[nx][ny] == -1`],[`for (let k = 0; k < 4; k++)`,`const nx = x + dx[k]`,`if (nx >= 0 && nx < n && ny >= 0 && ny < m`]),mark:r(b,[`for k in range(4)`,`if 0 <= nx < n and 0 <= ny < m`,`if box[nx][ny] == 0 and day[nx][ny] == -1`,`day[nx][ny] = day[x][y] + 1`],[`for (let k = 0; k < 4; k++)`,`if (nx >= 0 && nx < n && ny >= 0 && ny < m`,`day[nx][ny] = day[x][y] + 1`]),push:r(b,[`queue.append((nx, ny))`],[`queue.push([nx, ny])`]),next:r(b,[`while queue:`],[`while (head < queue.length)`]),result:r(b,[`answer = max(answer, day[i][j])`,`return answer`],[`answer = Math.max(answer, day[i][j])`,`return answer`])},S={python:`def solution(box):
    n, m = len(box), len(box[0])
    box = [row[:] for row in box]  # 입력을 고치지 않도록 복사
    today = [(i, j) for i in range(n) for j in range(m) if box[i][j] == 1]
    days = 0

    while True:
        tomorrow = []
        for x, y in today:
            for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1)):  # 상, 하, 좌, 우
                nx, ny = x + dx, y + dy
                if 0 <= nx < n and 0 <= ny < m and box[nx][ny] == 0:
                    box[nx][ny] = 1  # 내일 익을 칸
                    tomorrow.append((nx, ny))
        if not tomorrow:
            break  # 더 익을 토마토가 없음
        today = tomorrow
        days += 1

    if any(0 in row for row in box):
        return -1  # 끝내 익지 못한 토마토
    return days`,javascript:`function solution(box) {
  const n = box.length;
  const m = box[0].length;
  box = box.map((row) => row.slice()); // 입력을 고치지 않도록 복사
  let today = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 1) today.push([i, j]);
    }
  }
  let days = 0;

  while (true) {
    const tomorrow = [];
    for (const [x, y] of today) {
      for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { // 상, 하, 좌, 우
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0) {
          box[nx][ny] = 1; // 내일 익을 칸
          tomorrow.push([nx, ny]);
        }
      }
    }
    if (tomorrow.length === 0) break; // 더 익을 토마토가 없음
    today = tomorrow;
    days++;
  }

  if (box.some((row) => row.includes(0))) return -1; // 끝내 익지 못한 토마토
  return days;
}`},C={start:r(S,[`today = [(i, j)`,`days = 0`],[`let today = []`,`let days = 0`]),look:r(S,[`tomorrow = []`,`for x, y in today`,`if 0 <= nx < n and 0 <= ny < m and box[nx][ny] == 0`],[`const tomorrow = []`,`for (const [x, y] of today)`,`if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0)`]),mark:r(S,[`for x, y in today`,`box[nx][ny] == 0`,`box[nx][ny] = 1`,`tomorrow.append((nx, ny))`],[`for (const [x, y] of today)`,`box[nx][ny] === 0`,`box[nx][ny] = 1`,`tomorrow.push([nx, ny])`]),ripen:r(S,[`today = tomorrow`,`days += 1`],[`today = tomorrow`,`days++`]),stop:r(S,[`if not tomorrow`,`break  # 더 익을 토마토가 없음`],[`if (tomorrow.length === 0) break`]),done:r(S,[`if any(0 in row for row in box)`,`return days`],[`if (box.some((row) => row.includes(0)))`,`return days`])},w={python:`# 주의: 오답이 나오는 풀이입니다 (익은 토마토마다 BFS를 따로 돌려서, 먼저 돈 BFS가 다른 토마토 가까운 칸까지 늦은 날짜로 차지합니다)
from collections import deque

def solution(box):
    n, m = len(box), len(box[0])
    dx = [-1, 1, 0, 0]  # 상, 하, 좌, 우
    dy = [0, 0, -1, 1]

    day = [[-1] * m for _ in range(n)]
    ripe = []
    for i in range(n):
        for j in range(m):
            if box[i][j] == 1:
                day[i][j] = 0
                ripe.append((i, j))

    for sx, sy in ripe:  # 익은 토마토 하나씩 차례로 BFS
        queue = deque([(sx, sy)])
        while queue:
            x, y = queue.popleft()
            for k in range(4):
                nx, ny = x + dx[k], y + dy[k]
                if 0 <= nx < n and 0 <= ny < m:
                    if box[nx][ny] == 0 and day[nx][ny] == -1:  # 먼저 적힌 날짜는 고치지 않음
                        day[nx][ny] = day[x][y] + 1
                        queue.append((nx, ny))

    answer = 0
    for i in range(n):
        for j in range(m):
            if box[i][j] == 0 and day[i][j] == -1:
                return -1  # 끝내 익지 못한 토마토
            answer = max(answer, day[i][j])
    return answer`,javascript:`// 주의: 오답이 나오는 풀이입니다 (익은 토마토마다 BFS를 따로 돌려서, 먼저 돈 BFS가 다른 토마토 가까운 칸까지 늦은 날짜로 차지합니다)
function solution(box) {
  const n = box.length;
  const m = box[0].length;
  const dx = [-1, 1, 0, 0]; // 상, 하, 좌, 우
  const dy = [0, 0, -1, 1];

  const day = Array.from({ length: n }, () => Array(m).fill(-1));
  const ripe = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 1) {
        day[i][j] = 0;
        ripe.push([i, j]);
      }
    }
  }

  for (const [sx, sy] of ripe) { // 익은 토마토 하나씩 차례로 BFS
    const queue = [[sx, sy]];
    let head = 0; // shift() 대신 머리 인덱스로 꺼냅니다
    while (head < queue.length) {
      const [x, y] = queue[head++];
      for (let k = 0; k < 4; k++) {
        const nx = x + dx[k];
        const ny = y + dy[k];
        if (nx >= 0 && nx < n && ny >= 0 && ny < m && box[nx][ny] === 0 && day[nx][ny] === -1) { // 먼저 적힌 날짜는 고치지 않음
          day[nx][ny] = day[x][y] + 1;
          queue.push([nx, ny]);
        }
      }
    }
  }

  let answer = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (box[i][j] === 0 && day[i][j] === -1) return -1; // 끝내 익지 못한 토마토
      answer = Math.max(answer, day[i][j]);
    }
  }
  return answer;
}`},T={...x,mark0:r(w,[`if box[i][j] == 1`,`day[i][j] = 0`,`ripe.append((i, j))`],[`if (box[i][j] === 1)`,`day[i][j] = 0`,`ripe.push([i, j])`]),run:r(w,[`for sx, sy in ripe`,`queue = deque([(sx, sy)])`],[`for (const [sx, sy] of ripe)`,`const queue = [[sx, sy]]`]),pop:r(w,[`while queue:`,`x, y = queue.popleft()`],[`while (head < queue.length)`,`const [x, y] = queue[head++]`]),look:r(w,[`for k in range(4)`,`nx, ny = x + dx[k]`,`if 0 <= nx < n and 0 <= ny < m`,`if box[nx][ny] == 0 and day[nx][ny] == -1`],[`for (let k = 0; k < 4; k++)`,`const nx = x + dx[k]`,`if (nx >= 0 && nx < n && ny >= 0 && ny < m`]),mark:r(w,[`for k in range(4)`,`if 0 <= nx < n and 0 <= ny < m`,`if box[nx][ny] == 0 and day[nx][ny] == -1`,`day[nx][ny] = day[x][y] + 1`],[`for (let k = 0; k < 4; k++)`,`if (nx >= 0 && nx < n && ny >= 0 && ny < m`,`day[nx][ny] = day[x][y] + 1`]),push:r(w,[`queue.append((nx, ny))`],[`queue.push([nx, ny])`]),next:r(w,[`while queue:`],[`while (head < queue.length)`]),result:r(w,[`answer = max(answer, day[i][j])`,`return answer`],[`answer = Math.max(answer, day[i][j])`,`return answer`])},E=352,D=292,O={id:`lane`,x:40,y:5,slotW:58,slotH:30,gap:4,max:5},k=e({x:56,y:58,rows:u,cols:d,cell:54,gap:8}),A={x:56,y:252,w:117,h:30},j={x:179,y:252,w:117,h:30},M={x:40,y:5,w:100,h:30},N=e=>({id:`tok:${p(e)}`,text:a(e)}),P={wall:`빈칸`,seen:`날짜 있음`,new:`익음`};function F(e,...t){let n=[{id:`lane:label`,kind:`text`,rect:{x:0,y:0,w:34,h:40},text:e},{id:`lane:bg`,kind:`zone`,rect:{x:34,y:0,w:318,h:40}}];return l.forEach((e,t)=>e.forEach((e,r)=>{let i=e===-1?`wall`:e===1?`visited`:`plain`;n.push({id:h([t,r]),kind:`cell`,rect:k(t,r),tone:i,...e===1?{tag:`익음`}:e===-1?{tag:`빈칸`}:{}})})),n.push({id:`ans`,kind:`token`,rect:A,tone:`muted`,text:`답 ?`},...t),{width:E,height:D,items:n}}var I=(e,t,n=!1)=>({type:`set`,id:h(e),patch:t,...n?{pop:n}:{}}),L=(e,n)=>{let r=t(k(...n),5);return e.has(`ring`)?{type:`set`,id:`ring`,patch:{rect:r}}:{type:`add`,item:{id:`ring`,kind:`ring`,rect:r}}},R=(e,t)=>({type:`set`,id:`ans`,patch:{text:e,tone:t},pop:!0});function z(e){let t=e?T:x,r=new i(F(`큐`)),u=new s(r,O),d=l.map(e=>e.map(e=>e===1?0:-1)),f=l.map(e=>e.map(()=>-1)),p=[],b=0,S=0,C,w,E=([e,t])=>d[e][t],D=(t,n=[])=>({work:b,variables:{...e?{"(sx, sy)":C?a(C):`-`}:{},"(x, y)":t?a(t):`-`,"day[x][y]":t?E(t):`-`,"새로 넣은 칸":n.length?_(n):`없음`,queue:`[${_(p)}]`}});(e?v.map(e=>[e]):[v]).forEach((i,s)=>{if(S=s,C=e?i[0]:void 0,p.push(...i),e)s?(r.step({title:`다음 토마토 ${a(i[0])}에서 BFS 다시 시작`,codeHighlights:t.run,...D(w,i)}),r.phase(`시작`,`큐가 비어 앞의 BFS가 끝났습니다. 다음 익은 토마토 ${a(i[0])}에서 BFS를 새로 시작합니다. 날짜 표는 그대로 이어 씁니다.`,t.run),r.do(...n([...w?[I(w,{tone:`visited`})]:[],{type:`remove`,id:`ring`},I(i[0],{tone:`queued`},!0)])),u.push(N(i[0]),h(i[0])),w=void 0):(r.step({title:`첫 토마토 ${a(i[0])}에서 BFS 시작`,codeHighlights:t.run,...D(void 0,i)}),r.phase(`시작`,`익은 토마토 ${_(v)}의 날짜를 0으로 적고, 이번에는 ${a(i[0])} 하나만 큐에 넣어 BFS를 시작합니다.`,t.run),r.do(...n([...v.map(e=>I(e,m(e,i[0])?{tone:`queued`,text:`0`}:{text:`0`},!0))])),u.push(N(i[0]),h(i[0])));else{r.step({title:`익은 토마토를 모두 큐에 넣기`,codeHighlights:t.start,...D(void 0,i)}),r.phase(`시작`,`익은 토마토 ${_(i)}의 날짜를 0으로 적습니다.`,t.mark0),r.do(...n(i.map(e=>I(e,{tone:`queued`,text:`0`},!0)))),r.phase(`넣기`,`익은 토마토 ${i.length}개를 큐에 한꺼번에 넣습니다. 하나씩 따로 돌리지 않고 함께 시작하는 것이 핵심입니다.`,t.enqueue0);for(let e of i)u.push(N(e),h(e))}for(;p.length;){let i=p.shift();b++;let s=g(i).map(([t,n])=>({to:[t,n],verdict:l[t][n]===-1?`wall`:d[t][n]===-1?`new`:e&&l[t][n]===0&&f[t][n]!==S?`bad`:`seen`})),c=s.filter(e=>e.verdict===`new`).map(e=>e.to),m=s.filter(e=>e.verdict===`bad`).map(e=>e.to);for(let[e,t]of c)d[e][t]=E(i)+1,f[e][t]=S,p.push([e,t]);r.step({title:c.length?`${a(i)} 꺼내고 ${c.length}칸 익히기`:`${a(i)} 꺼내기 — 새로 익을 칸 없음`,codeHighlights:c.length?t.push:t.next,...D(i,c)}),r.phase(`꺼내기`,`큐 맨 앞에서 ${o(a(i),`을`,`를`)} 꺼냅니다. ${E(i)?`${E(i)}일째에 익은 토마토입니다.`:`처음부터 익어 있던 토마토입니다.`}`,t.pop),u.shift(h(i)),r.do(...n([I(i,{tone:`current`}),L(r,i),...w?[I(w,{tone:`visited`})]:[]])),r.phase(`살피기`,m.length?`${o(_(m),`은`,`는`)} 앞서 돈 BFS가 이미 늦은 날짜를 적어 둔 칸이라, 가까운 토마토가 와도 고치지 못하고 건너뜁니다.`:`상하좌우 칸을 하나씩 확인합니다. 빈칸이나 날짜가 이미 적힌 칸은 건너뛰고${c.length?`, 안 익은 칸에는 ${E(i)+1}일째를 적습니다.`:` 넘어갑니다.`}`,c.length?t.mark:t.look),r.do({type:`focus`,ids:[h(i),`ring`,...s.map(e=>h(e.to))]});for(let{to:e,verdict:t}of s){let n=t===`bad`?`이미 ${E(e)}일`:P[t];r.do({type:`arrow`,from:h(i),to:h(e),verdict:t,label:n}),t===`new`&&r.do({...I(e,{tone:`queued`,text:String(E(e))},!0),together:!0})}r.phase(`넣기`,c.length?`새로 날짜를 적은 ${o(_(c),`을`,`를`)} 큐 뒤에 넣습니다.`:`큐에 넣을 칸이 없어 그대로 넘어갑니다.`),c.length?c.forEach((e,t)=>{u.push(N(e),h(e)),t||r.do({type:`unfocus`,together:!0},{type:`clearMarks`,together:!0})}):r.do({type:`unfocus`},{type:`clearMarks`,together:!0}),w=i}});let k=Math.max(...d.flat()),A=l.flatMap((e,t)=>e.flatMap((e,n)=>d[t][n]===k?[[t,n]]:[])),M=[w,...A.filter(e=>!m(e,w))].map(t=>I(t,{tone:d[t[0]][t[1]]===k?e?`bad`:`path`:`visited`},!0));return r.step({title:`${k}일째에 모두 익음 — 답 ${k}`,codeHighlights:t.result,...D(w),variables:{...D(w).variables,answer:k},answer:k,isKeyframe:!0}),e?(r.phase(`결과`,`큐가 비어 BFS가 모두 끝났습니다. 가장 늦게 적힌 날짜 ${k}일을 답으로 냅니다. 칸을 ${b}번 살폈습니다.`),r.do(...n([...M,{type:`remove`,id:`ring`},R(`답 ${k}일`,`bad`)])),r.phase(`비교`,`${_(A)} 바로 옆에 익은 토마토 ${a(v[1])}이 있는데도 앞서 돈 BFS가 ${k}일째로 먼저 차지했습니다. 정답은 ${y}일이라 ${k}일은 틀린 답입니다.`),r.do({type:`add`,item:{id:`truth`,kind:`token`,rect:j,tone:`good`,text:`정답 ${y}일`},from:`ans`})):(r.phase(`결과`,`큐가 비었습니다. 안 익은 토마토는 남지 않았고, 가장 늦게 익은 날인 ${k}일이 답입니다. 칸을 ${b}번 살폈습니다.`),r.do(...n([...M,{type:`remove`,id:`ring`},R(`답 ${k}일`,`good`)]))),c(r.finish())}function B(){let e=new i(F(`날짜`,{id:`day`,kind:`token`,rect:M,tone:`plain`,text:`0일째`})),t=l.map(e=>e.map(e=>e===0)),r=v,a=[],o=0,s=0,u=()=>({work:s,variables:{days:o,today:`[${_(r)}]`,tomorrow:`[${_(a)}]`,"안 익은 칸 수":t.flat().filter(Boolean).length}});for(e.step({title:`0일째 — today에 익은 토마토 담기`,codeHighlights:C.start,...u()}),e.phase(`시작`,`익은 토마토 ${v.length}개를 today에 담고 날짜를 0으로 둡니다.`,C.start),e.do({type:`focus`,ids:v.map(h)},...n(v.map(e=>I(e,{text:`1`},!0)),!0)),e.phase(`준비`,`오늘 익어 있는 칸만 살피고, 거기서 번진 칸을 tomorrow에 모아 하루씩 끊어 나갑니다.`,C.start),e.do({type:`unfocus`});;){let i=[];for(let e of r)for(let[n,r]of g(e))t[n][r]&&(t[n][r]=!1,i.push({cell:[n,r],src:e}));s+=r.length;let c=r;if(a=i.map(e=>e.cell),!a.length){e.step({title:`today ${c.length}칸을 살폈지만 tomorrow가 빔`,codeHighlights:C.stop,...u()}),e.phase(`살피기`,`today의 ${c.length}칸을 모두 살피지만 상하좌우에 안 익은 칸이 없어 tomorrow가 비어 있습니다.`,C.look),e.do({type:`focus`,ids:c.map(h)}),e.phase(`멈춤`,`tomorrow가 비었으니 days를 올리지 않고 여기서 반복을 멈춥니다.`,C.stop),e.do({type:`unfocus`},...n(c.map(e=>I(e,{tone:`visited`})),!0));break}o++;let l=r;r=a,e.step({title:`${o}일째 — ${c.length}칸에서 ${r.length}칸 익힘`,codeHighlights:C.ripen,...u()}),e.phase(`살피기`,`today의 ${c.length}칸에서 상하좌우를 살핍니다. 안 익은 칸 ${r.length}개를 바로 익은 칸으로 바꾸고 tomorrow에 모읍니다.`,C.mark),e.do({type:`focus`,ids:[...c.map(h),...i.map(e=>h(e.cell))]},...n(i.map(e=>({type:`arrow`,from:h(e.src),to:h(e.cell),verdict:`new`,label:`익음`})))),e.phase(`익히기`,`tomorrow가 비어 있지 않으니 today로 옮기고 ${o}일째로 넘어갑니다.`,C.ripen),e.do({type:`unfocus`},{type:`clearMarks`,together:!0}),e.do(...n([...l.map(e=>I(e,{tone:`visited`})),...r.map(e=>I(e,{tone:`current`,text:`1`},!0)),{type:`set`,id:`day`,patch:{text:`${o}일째`},pop:!0}]))}return e.step({title:`안 익은 칸 확인 — 답 ${o}`,codeHighlights:C.done,...u(),variables:{...u().variables,answer:o},answer:o,isKeyframe:!0}),e.phase(`결과`,`안 익은 토마토가 남았는지 보니 하나도 없습니다. 걸린 날은 ${o}일이고, 칸을 ${s}번 살폈습니다.`,C.done),e.do(...n([...r.map(e=>I(e,{tone:`path`},!0)),R(`답 ${o}일`,`good`)])),c(e.finish())}var V=(e,t,n)=>`${e} ${t}\n${n.join(`
`)}`,H={id:`tomato`,title:`토마토`,level:`G5`,category:`dfs-bfs`,sourceUrl:`https://www.acmicpc.net/problem/7576`,description:{summary:`창고의 상자 칸마다 익은 토마토, 안 익은 토마토, 빈칸 중 하나가 들어 있습니다. 하루가 지나면 익은 토마토의 상하좌우에 붙은 안 익은 토마토가 익습니다. 모든 토마토가 익을 때까지 걸리는 최소 일수를 구합니다. 처음부터 다 익어 있으면 0, 끝내 다 익지 못하면 -1입니다. 코드는 입력을 읽은 뒤 부르는 solution 함수만 보여 줍니다. 백준에 낼 때는 입력 읽기와 출력을 붙여 주세요.`,rules:[`입력의 첫 줄에 가로 칸 수 M과 세로 칸 수 N이 오고, 2 이상 1,000 이하`,`이어지는 N줄에 M개씩 상자의 상태: 1은 익은 토마토, 0은 안 익은 토마토, -1은 토마토가 없는 칸`,`토마토는 하나 이상 있음`,`하루에 한 칸씩, 상하좌우로만 번짐(대각선은 아님). 저절로 익는 일은 없음`,`처음부터 모두 익어 있으면 0, 다 익지 못하는 토마토가 남으면 -1 출력`,`시간 제한 1초, 메모리 제한 256MB`,`solution(box)의 box는 입력 줄 순서 그대로 N행 × M열 정수 2차원 배열`],examples:[{input:V(6,4,[`0 0 0 0 0 0`,`0 0 0 0 0 0`,`0 0 0 0 0 0`,`0 0 0 0 0 1`]),output:`8`},{input:V(6,4,[`0 -1 0 0 0 0`,`-1 0 0 0 0 0`,`0 0 0 0 0 0`,`0 0 0 0 0 1`]),output:`-1`},{input:V(6,4,[`1 -1 0 0 0 0`,`0 -1 0 0 0 0`,`0 0 0 0 -1 0`,`0 0 0 0 -1 1`]),output:`6`},{input:V(5,5,[`-1 1 0 0 0`,`0 -1 -1 -1 0`,`0 -1 -1 -1 0`,`0 -1 -1 -1 0`,`0 0 0 0 0`]),output:`14`},{input:V(2,2,[`1 -1`,`-1 1`]),output:`0`}]},keyIntuitions:[`익은 토마토가 여러 개여도 모두 처음에 한꺼번에 큐에 넣고 0일째부터 BFS를 시작합니다. 그러면 큐가 날짜 순서로 돌아서 칸마다 가장 빠른 날짜가 단번에 정해집니다.`,`익은 토마토마다 BFS를 따로 돌리면 먼저 돈 쪽이 다른 토마토 가까운 칸까지 늦은 날짜로 차지해 버려, 날짜가 부풀고 답이 커집니다. 한편 날마다 상자 전체를 다시 훑으면, 1000×1000 상자 귀퉁이 하나에서 시작할 때 1,998일 동안 100만 칸씩, 약 20억 칸을 보게 되어 시간 초과가 납니다.`,`BFS가 끝난 뒤에도 안 익은 토마토가 남아 있으면 -1, 아니면 가장 늦게 익은 날짜가 답입니다. 처음부터 다 익어 있으면 날짜가 모두 0이라 0이 나옵니다.`],demo:{input:[l],label:`box = 3×4 상자 (익은 토마토 2개, 빈칸 1개)`},workUnit:`칸을 살핀 횟수`,approaches:[{id:`tomato-multi-bfs`,name:`다중 출발점 BFS`,rank:`BEST`,timeComplexity:`O(N × M)`,spaceComplexity:`O(N × M)`,verdict:`익은 토마토를 모두 큐에 넣고 시작하는 한 번의 BFS로 끝납니다.`,pros:[`여러 출발점에서 동시에 퍼져 나가므로 칸마다 가장 가까운 토마토의 날짜가 한 번에 정해집니다.`,`각 칸을 한 번만 큐에 넣고 꺼내 1,000×1,000 상자도 100만 번 안팎의 연산으로 끝납니다.`,`큐에서 꺼낸 순서가 곧 날짜 순서라 날짜별로 따로 묶을 필요가 없습니다.`],cons:[`날짜 표와 큐에 상자 크기만큼 메모리가 필요합니다.`],whyThisRank:`출발점이 여럿인 최단 거리는 출발점을 모두 큐에 넣고 시작하는 BFS가 가장 단순하고 빠릅니다. 입력이 커도 칸 수에 비례해서만 일합니다.`,code:b,visualize:()=>z(!1)},{id:`tomato-level-bfs`,name:`하루치씩 끊어 도는 BFS`,rank:`ALTERNATIVE`,timeComplexity:`O(N × M)`,spaceComplexity:`O(N × M)`,verdict:`맞고 빠르지만 하루 경계를 today·tomorrow 목록으로 직접 끊어 관리해야 합니다.`,pros:[`오늘 익은 칸(today)만 살피므로 정석과 같이 칸마다 한 번씩만 일합니다.`,`날짜 표 없이 상자 하나와 날짜 하나로 풀어 메모리 구조가 단순합니다.`],cons:[`칸마다 날짜를 적지 않아 언제 익었는지 되짚을 수 없습니다.`,`today와 tomorrow로 하루 경계를 직접 관리해야 하고, 익은 칸이 없을 때 days를 늘리면 하루가 더 세지는 실수가 쉽습니다.`],whyThisRank:`맞고 빠르지만 정석은 큐 하나로 날짜를 칸마다 적어 하루 경계를 따로 관리하지 않아도 됩니다. 이 풀이는 같은 일을 하면서 하루 단위를 손으로 끊어야 해서 덜 일반적입니다.`,code:S,visualize:B},{id:`tomato-one-by-one`,name:`익은 토마토마다 BFS 따로`,rank:`TRAP`,trap:`wrong`,timeComplexity:`O(N × M)`,spaceComplexity:`O(N × M)`,verdict:`빠르지만 먼저 돈 BFS가 날짜를 늦게 적어 오답이 나옵니다.`,pros:[`단일 출발점 BFS를 그대로 반복하면 돼서 떠올리기 쉽습니다.`],cons:[`먼저 돈 BFS가 다른 토마토 가까운 칸까지 큰 날짜로 먼저 차지하고, 날짜가 적힌 칸은 고치지 않아 더 빠른 날짜로 바뀌지 않습니다.`,`익은 토마토가 하나뿐일 때만 맞고, 둘 이상이면 답이 커질 수 있습니다.`],whyThisRank:`날짜는 가장 가까운 익은 토마토 기준이어야 하는데, 이 풀이는 먼저 시작한 토마토 기준으로 적습니다. 출발점을 모두 한꺼번에 큐에 넣어야 맞습니다.`,code:w,visualize:()=>z(!0)}],checks:{cases:[{args:[[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,1]]],expected:8},{args:[[[0,-1,0,0,0,0],[-1,0,0,0,0,0],[0,0,0,0,0,0],[0,0,0,0,0,1]]],expected:-1},{args:[[[1,-1,0,0,0,0],[0,-1,0,0,0,0],[0,0,0,0,-1,0],[0,0,0,0,-1,1]]],expected:6},{args:[[[-1,1,0,0,0],[0,-1,-1,-1,0],[0,-1,-1,-1,0],[0,-1,-1,-1,0],[0,0,0,0,0]]],expected:14},{args:[[[1,-1],[-1,1]]],expected:0},{args:[l],expected:2},{args:[[[1,1],[1,1]]],expected:0},{args:[[[0,-1],[-1,1]]],expected:-1},{args:[[[1,0,0,0],[-1,-1,-1,-1]]],expected:3},{args:[[[0,0],[0,1]]],expected:2}],random:e=>{let t=()=>2+Math.floor(e()*4),[n,r]=[t(),t()],i=Array.from({length:n},()=>Array.from({length:r},()=>{let t=e();return t<.25?-1:t<.7?0:1}));return Math.max(...i.flat())===-1&&(i[Math.floor(e()*n)][Math.floor(e()*r)]=0),[i]}}};export{H as default};