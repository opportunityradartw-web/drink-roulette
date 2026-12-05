const {readFileSync}=require('node:fs');const {test}=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const html=readFileSync('index.html','utf8');const js=html.split('<script>')[1].split('const $=id=>')[0];const ctx=vm.createContext({});vm.runInContext(js,ctx);const {targetAngle,sectorAtPointer,pick,loadState}=ctx;
test('all sectors 1–30 shops align with pointer across repeated spins',()=>{for(let n=1;n<=30;n++){let angle=0;for(let i=0;i<n;i++){const next=targetAngle(i,n,angle);assert.ok(next-angle>=1440);assert.equal(sectorAtPointer(next,n),i);angle=next}}});
test('invalid selection rejects',()=>{assert.throws(()=>targetAngle(-1,8,0),/Invalid/);assert.throws(()=>pick(0,()=>{}),/Invalid/)});
test('random selection rejects biased upper range',()=>{let calls=0;assert.equal(pick(3,u=>{u[0]=calls++===0?4294967295:5}),2);assert.equal(calls,2)});
test('invalid storage falls back to eight shops',()=>{assert.equal(loadState('broken').shops.length,8)});
test('empty list remains empty',()=>{assert.equal(loadState('{"shops":[]}').shops.length,0)});
test('invalid history rejected',()=>{assert.equal(loadState('{"history":[{"name":"test","at":"invalid"}]}').history.length,0)});
