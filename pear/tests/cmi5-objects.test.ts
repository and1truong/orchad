import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cmi5Fixture} from './cmi5-fixture.ts';
import {xapiDuration} from '../src/server/cmi5-xapi.ts';

test('allowed Agent, identified/anonymous Group and SubStatement objects retain exact metadata and cannot grant AU outcomes',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),launch=f.launch(pkg.packageId),r=f.runtime(launch),init=r.statement('initialized');f.cmi5.write(r.header,init);
    const agent={objectType:'Agent',name:'Original participant',account:{homePage:'https://original.example.test',name:'opaque-participant'}},objects=[agent,{objectType:'Agent',mbox:'mailto:original@example.test'},{objectType:'Agent',mbox_sha1sum:'a'.repeat(40)},{objectType:'Agent',openid:'https://identity.example.test/original'},{objectType:'Group',name:'Original group',account:{homePage:'https://original.example.test',name:'opaque-group'},member:[agent]},{objectType:'Group',name:'Original anonymous group',member:[agent]},{objectType:'SubStatement',actor:agent,verb:{id:'http://adlnet.gov/expapi/verbs/passed',display:{en:'Passed',vi:'Đã đạt'}},object:{id:'urn:original:question',definition:{name:{en:'Question',vi:'Câu hỏi'}}},result:{success:true,score:{scaled:1},duration:'P1Y2M3DT4H5M6.25S'},timestamp:'2026-10-13T19:00:00+07:00',context:{language:'vi',contextActivities:{other:[{id:'urn:original:related'}]}}}];
    for(const object of objects){const s=r.statement('experienced');s.context.contextActivities.category=[];s.object=object;s.context.instructor=agent;s.context.team={objectType:'Group',member:[JSON.parse(r.query.agent)]};s.context.statement={objectType:'StatementRef',id:init.id};f.cmi5.write(r.header,s);const exact=f.cmi5.read(r.header,{statementId:s.id});assert.deepEqual(exact.object,object);assert.deepEqual(exact.context.team,s.context.team);}
    const report=f.cmi5.report(f.learner,launch.registrationId);assert.equal(report.aus[0].completed,false);assert.equal(report.aus[0].passed,false);assert.equal(report.officialLearningChanged,false);
    const sub=f.cmi5.read(r.header,{activity:'urn:original:question',related_activities:'true'}).statements[0];assert.equal(sub.object.objectType,'SubStatement');assert.equal(f.cmi5.read(r.header,{activity:'urn:original:question'}).statements.length,0);assert.equal(f.cmi5.read(r.header,{activity:'urn:original:related',related_activities:'true'}).statements.length,1);
    const canonical=f.cmi5.read(r.header,{statementId:sub.id,format:'canonical'},'vi');assert.deepEqual(canonical.object.object.definition.name,{vi:'Câu hỏi'});assert.deepEqual(canonical.object.verb.display,{vi:'Đã đạt'});const ids=f.cmi5.read(r.header,{statementId:sub.id,format:'ids'});assert.equal(ids.object.actor.name,undefined);assert.equal(ids.object.object.definition,undefined);
    const groups=f.cmi5.read(r.header,{limit:'0'}).statements.filter((v:any)=>v.object.objectType==='Group');const minimal=groups.map((v:any)=>f.cmi5.read(r.header,{statementId:v.id,format:'ids'}));assert.equal(minimal[0].object.name,undefined);assert.ok(minimal[0].object.member);assert.equal(minimal[1].object.member,undefined);
    for(const value of ['P1Y2M3DT4H5M6.25S','P1W','PT0,5S','P0D'])assert.doesNotThrow(()=>xapiDuration(value));for(const value of ['P','PT','P1','P1.5Y2M','P1WT1H','PT-1S'])assert.throws(()=>xapiDuration(value));
  }finally{await f.close();}
});
test('StatementRefs inherit each non-time filter recursively but remain registration-scoped and use their own stored-time boundaries',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),r=f.runtime(f.launch(pkg.packageId));f.cmi5.write(r.header,r.statement('initialized'));
    const target=r.statement('experienced');target.object.id='urn:original:target';const one=r.statement('confirmed'),two=r.statement('acknowledged');one.object={objectType:'StatementRef',id:target.id.toUpperCase()};two.object={objectType:'StatementRef',id:one.id};for(const s of [target,one,two])s.context.contextActivities.category=[];
    f.cmi5.write(r.header,[two,one,target]);assert.deepEqual(new Set(f.cmi5.read(r.header,{activity:target.object.id}).statements.map((v:any)=>v.id)),new Set([target.id,one.id,two.id]));
    assert.deepEqual(new Set(f.cmi5.read(r.header,{verb:one.verb.id,activity:target.object.id}).statements.map((v:any)=>v.id)),new Set([one.id,two.id]));assert.equal(f.cmi5.read(r.header,{verb:target.verb.id}).statements.length,3);
    for(const [i,s] of [target,one,two].entries())f.db.prepare('UPDATE cmi5_statements SET stored=? WHERE id=?').run(`2026-10-13T0${i+1}:00:00.000Z`,s.id);
    assert.deepEqual(f.cmi5.read(r.header,{activity:target.object.id,since:'2026-10-13T01:00:00Z',until:'2026-10-13T02:00:00Z'}).statements.map((v:any)=>v.id),[one.id]);
    const contextual=r.statement('experienced');contextual.context.contextActivities.category=[];contextual.object.id='urn:original:unrelated';contextual.context.statement={objectType:'StatementRef',id:target.id};f.cmi5.write(r.header,contextual);assert.equal(f.cmi5.read(r.header,{activity:target.object.id}).statements.length,3);
    const other=f.runtime(f.launch(pkg.packageId)),bad=other.statement('experienced');bad.context.contextActivities.category=[];bad.object={objectType:'StatementRef',id:target.id};f.cmi5.write(other.header,other.statement('initialized'));assert.throws(()=>f.cmi5.write(other.header,bad),/Scoped StatementRef/);assert.throws(()=>f.cmi5.write(other.header,{...bad,object:{objectType:'StatementRef',id:crypto.randomUUID()}}),/Scoped StatementRef/);
    const a=other.statement('experienced'),b=other.statement('confirmed');a.context.contextActivities.category=[];b.context.contextActivities.category=[];a.object={objectType:'StatementRef',id:b.id};b.object={objectType:'StatementRef',id:a.id};f.cmi5.write(other.header,[a,b]);assert.equal(f.cmi5.read(other.header,{verb:a.verb.id}).statements.length,2);assert.equal(f.cmi5.read(other.header,{activity:'urn:no-match'}).statements.length,0);
  }finally{await f.close();}
});
test('invalid identities, nested SubStatements, forbidden properties and forged defined objects reject the entire batch atomically',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),r=f.runtime(f.launch(pkg.packageId));f.cmi5.write(r.header,r.statement('initialized'));const agent=JSON.parse(r.query.agent),sub={objectType:'SubStatement',actor:agent,verb:{id:'urn:original:verb'},object:{id:'urn:original:activity'}},before=f.db.prepare('SELECT COUNT(*) AS n FROM cmi5_statements').get()!.n;
    const invalid=[{objectType:'Agent'},{objectType:'Agent',account:agent.account,mbox:'mailto:original@example.test'},{objectType:'Agent',account:{homePage:'relative',name:'x'}},{objectType:'Group'},{objectType:'Group',member:[{objectType:'Group',member:[agent]}]},{objectType:'Person',account:agent.account},{objectType:'StatementRef',id:'not-uuid'},{...sub,id:crypto.randomUUID()},{...sub,attachments:[]},{objectType:null,account:agent.account},{objectType:'Group',member:[{...agent,objectType:null}]},{...sub,actor:{...agent,objectType:null}},...['not-an-address','a@','@example.test','a@b@example.test','a@example.test?subject=x'].map(mbox=>({objectType:'Agent',mbox:'mailto:'+mbox})),{...sub,context:{contextActivities:{parent:null}}},{...sub,object:sub},{...sub,verb:{id:'http://adlnet.gov/expapi/verbs/voided'}},{...sub,result:{score:{scaled:2}}},{...sub,context:{platform:'Original',statement:{objectType:'StatementRef',id:crypto.randomUUID()}}}];
    for(const object of invalid){const good=r.statement('experienced'),bad=r.statement('experienced');good.context.contextActivities.category=[];bad.context.contextActivities.category=[];bad.object=object;assert.throws(()=>f.cmi5.write(r.header,[good,bad]));assert.equal(f.db.prepare('SELECT COUNT(*) AS n FROM cmi5_statements').get()!.n,before);}
    const forged=r.statement('completed',{completion:true,duration:'PT1M'});forged.object={...agent,id:r.query.activityId};assert.throws(()=>f.cmi5.write(r.header,forged));const duplicate=r.statement('experienced');duplicate.context.contextActivities.category=[];assert.throws(()=>f.cmi5.write(r.header,[duplicate,duplicate]),/duplicate statement ID/);
  }finally{await f.close();}
});
test('actual HTTP transports allowed SubStatements, scoped context and ISO duration without weakening the launch actor or context template',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),launch=f.launch(pkg.packageId),r=f.runtime(launch);f.cmi5.write(r.header,r.statement('initialized'));const s=r.statement('experienced',{duration:'P1Y'});s.context.contextActivities.category=[];s.object={objectType:'SubStatement',actor:JSON.parse(r.query.agent),verb:{id:'urn:original:verb'},object:{objectType:'Group',member:[JSON.parse(r.query.agent)]}};
    const headers={host:new URL(f.contentOrigin).host,authorization:r.header,'x-experience-api-version':'1.0.3'};assert.equal((await f.content.inject({method:'POST',url:'/cmi5/xapi/statements',headers,payload:s})).statusCode,200);const get=await f.content.inject({url:'/cmi5/xapi/statements?statementId='+s.id+'&format=ids',headers});assert.equal(get.statusCode,200);assert.equal(get.json().object.object.objectType,'Group');assert.equal(get.json().result.duration,'P1Y');
    assert.equal((await f.content.inject({method:'POST',url:'/cmi5/xapi/statements',headers,payload:{...s,id:crypto.randomUUID(),actor:{objectType:'Agent',account:{homePage:f.origin,name:'foreign'}}}})).statusCode,403);
    const wrong=structuredClone(s);wrong.id=crypto.randomUUID();delete wrong.context.extensions;assert.equal((await f.content.inject({method:'POST',url:'/cmi5/xapi/statements',headers,payload:wrong})).statusCode,403);assert.equal(f.cmi5.report(f.learner,launch.registrationId).officialLearningChanged,false);
  }finally{await f.close();}
});
test('single context Activity values are accepted and returned as arrays',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),r=f.runtime(f.launch(pkg.packageId));f.cmi5.write(r.header,r.statement('initialized'));
    const s=r.statement('experienced'),parent={id:'urn:original:course'},grouping=s.context.contextActivities.grouping;s.context.contextActivities={grouping:grouping[0],parent};s.object={objectType:'SubStatement',actor:JSON.parse(r.query.agent),verb:{id:'urn:original:verb'},object:{id:'urn:original:activity'},context:{contextActivities:{parent}}};
    const retry=structuredClone(s);f.cmi5.write(r.header,s);const exact=f.cmi5.read(r.header,{statementId:s.id});assert.deepEqual(exact.context.contextActivities,{grouping,parent:[parent]});assert.deepEqual(exact.object.context.contextActivities,{parent:[parent]});
    assert.doesNotThrow(()=>f.cmi5.write(r.header,retry));
  }finally{await f.close();}
});
test('SubStatement timestamps take any ISO 8601 precision and offset form, and null results or missing IDs are named as such',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),r=f.runtime(f.launch(pkg.packageId));f.cmi5.write(r.header,r.statement('initialized'));
    const make=(extra:any={})=>{const s=r.statement('experienced');s.context.contextActivities.category=[];return Object.assign(s,extra);};
    const sub=(timestamp:any)=>make({object:{objectType:'SubStatement',actor:JSON.parse(r.query.agent),verb:{id:'urn:original:verb'},object:{id:'urn:original:activity'},timestamp}});
    for(const time of ['2026-10-13T12:00:00.123456789Z','2026-10-13T12:00:00+0700','2026-10-13T12:00:00.1234-07','2026-10-13T12:00:00+05:30']){const s=sub(time);f.cmi5.write(r.header,s);assert.equal(f.cmi5.read(r.header,{statementId:s.id}).object.timestamp,time);}
    for(const time of [null,'2026-10-13T12:00:00','2026-10-13T12:00:00.1234567890Z','2026-10-13T12:00:00+7','2026-10-13T12:00:00+2500','2026-02-30T12:00:00.123456Z'])assert.throws(()=>f.cmi5.write(r.header,sub(time)),/timestamp|calendar|offset/,String(time));
    assert.throws(()=>f.cmi5.write(r.header,make({result:null})),/JSON property/);
    assert.throws(()=>f.cmi5.write(r.header,[make({id:undefined}),make({id:undefined})]),/UUID/);
  }finally{await f.close();}
});
