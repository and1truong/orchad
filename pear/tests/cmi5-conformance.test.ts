// Regressions for rules taken from the published texts: xAPI 1.0.3 (Data,
// Communication), cmi5 Quartz and its CourseStructure.xsd (ADR-195).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cmi5Fixture,cmi5XML,cmi5ZIP} from './cmi5-fixture.ts';
import {cmi5Category,cmi5MoveCategory} from '../src/server/cmi5.ts';
import {parseCMI5Multipart,attachmentHash} from '../src/server/cmi5-attachments.ts';
import {inspectCMI5Package} from '../src/server/cmi5-package.ts';

test('every 1.0.x version header is accepted, other versions are rejected and About ignores the header',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),r=f.runtime(f.launch(pkg.packageId)),base={host:new URL(f.contentOrigin).host,authorization:r.header};
    const get=(url:string,version?:string)=>f.content.inject({url,headers:version===undefined?base:{...base,'x-experience-api-version':version}});
    for(const version of ['1.0','1.0.0','1.0.1','1.0.2','1.0.3','1.0.9'])assert.equal((await get('/cmi5/xapi/statements',version)).statusCode,200,version);
    for(const version of [undefined,'0.95','1.1.0','2.0.0','1.0.3x']) {
      const response=await get('/cmi5/xapi/statements',version);assert.equal(response.statusCode,400,String(version));
      assert.equal(response.headers['x-experience-api-version'],'1.0.3');assert.ok(response.headers['x-experience-api-consistent-through']);
    }
    for(const version of [undefined,'0.9'])assert.equal((await get('/cmi5/xapi/about',version)).statusCode,200);
    const denied=await f.content.inject({url:'/cmi5/xapi/statements',headers:{host:base.host,'x-experience-api-version':'1.0.3'}});
    assert.equal(denied.statusCode,401);assert.equal(denied.headers['x-experience-api-version'],'1.0.3');
  }finally{await f.close();}
});

test('client version, stored and authority, high-precision UTC timestamps and null results follow xAPI',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),r=f.runtime(f.launch(pkg.packageId)),now=()=>new Date().toISOString();
    const init=r.statement('initialized',undefined,{timestamp:now().replace('Z','456789Z'),version:'1.0.2',stored:'2000-01-01T00:00:00Z',authority:{objectType:'Agent',mbox:'mailto:forged@example.test'}});
    f.cmi5.write(r.header,init);
    const saved=f.cmi5.read(r.header,{statementId:init.id});
    assert.equal(saved.version,'1.0.2');assert.equal(saved.timestamp,init.timestamp);assert.notEqual(saved.stored,init.stored);assert.notEqual(saved.authority.mbox,'mailto:forged@example.test');
    // Retries differing only in the LRS-owned properties are the same statement.
    const {version,stored,authority,...retry}=init;assert.deepEqual(f.cmi5.write(r.header,retry),[init.id]);
    const allowed=(extra:object)=>{const s=r.statement('experienced',undefined,extra);s.context.contextActivities.category=[];return s;};
    for(const suffix of ['+00:00','+0000','+00']){const s=allowed({timestamp:now().replace('Z',suffix)});f.cmi5.write(r.header,s);assert.equal(f.cmi5.read(r.header,{statementId:s.id}).version,'1.0.0');}
    const local=new Date(Date.now()+7*3600e3).toISOString().replace('Z','+07:00');
    for(const timestamp of [local,now().replace('Z','-00:00')])assert.throws(()=>f.cmi5.write(r.header,allowed({timestamp})),/UTC timestamp/,timestamp);
    assert.throws(()=>f.cmi5.write(r.header,allowed({timestamp:'2026-13-01T00:00:00Z'})),/ISO 8601 timestamp/);
    assert.throws(()=>f.cmi5.read(r.header,{since:now().replace('Z','-00:00')}),/ISO 8601 timestamp/);
    const linked=(fileUrl:unknown)=>({attachments:[{usageType:'urn:original:file',display:{en:'File'},contentType:'text/plain',length:1,sha2:'a'.repeat(64),fileUrl}]});
    for(const extra of [{timestamp:now().replace('Z','4567890Z')},linked(null),linked(5),{version:'0.95'},{version:'1.1.0'},{version:1},{stored:'yesterday'},{authority:{}},{result:null}])assert.throws(()=>f.cmi5.write(r.header,allowed(extra)),/Invalid cmi5/,JSON.stringify(extra));
    const since=new Date(Date.now()-60000).toISOString();
    for(const value of [since,since.replace('Z','999999+0000'),since.replace('Z','+00')])assert.ok(f.cmi5.read(r.header,{since:value}).statements.length>0,value);
  }finally{await f.close();}
});

test('LMS waived statements report success and completion in the moveOn category',async()=>{
  const f=await cmi5Fixture();try {
    const pkg=await f.publish(),launch=f.launch(pkg.packageId);
    const waived=f.cmi5.waive(f.admin,{...f.args(),registrationId:launch.registrationId,auId:launch.auId,reason:'Administrative'});
    const statement=f.cmi5.evidence(f.admin,launch.registrationId,{},true).statements.find((v:any)=>v.context.extensions['https://w3id.org/xapi/cmi5/context/extensions/sessionid']===waived.sessionId);
    assert.equal(statement.result.success,true);assert.equal(statement.result.completion,true);
    assert.deepEqual(statement.context.contextActivities.category,[{id:cmi5Category},{id:cmi5MoveCategory}]);
  }finally{await f.close();}
});

test('multipart preambles, epilogues, transport padding and extra media type parameters are accepted',()=>{
  const bytes=Buffer.from([0,255,13,10]),hash=attachmentHash(bytes,'a'.repeat(64));
  const packet=Buffer.concat([Buffer.from('Ignored preamble\r\n--b \t\r\nContent-Type: application/json\r\nContent-Transfer-Encoding: Binary\r\n\r\n{}\r\n--b \r\nContent-Transfer-Encoding: binary\r\nX-Experience-API-Hash: '+hash+'\r\n\r\n'),bytes,Buffer.from('\r\n--b-- \r\nIgnored epilogue\r\n')]);
  for(const type of ['multipart/mixed; boundary=b','multipart/mixed; charset=UTF-8; boundary="b"','Multipart/Mixed; boundary=b; charset=utf-8'])assert.deepEqual(parseCMI5Multipart(packet,type).parts.get(hash)!.bytes,bytes,type);
  for(const type of ['multipart/mixed','multipart/mixed; boundary=b; boundary=c','multipart/mixed; xboundary=b'])assert.throws(()=>parseCMI5Multipart(packet,type),/boundary/,type);
  assert.throws(()=>parseCMI5Multipart(Buffer.from('preamble--b\r\n\r\n{}\r\n--b--'),'multipart/mixed; boundary=b'),/multipart/);
});

test('XSD-valid course structures may omit langstring lang, pad attributes and write .5 mastery',async()=>{
  const xml=cmi5XML().replace('<langstring lang="en">Introduction</langstring>','<langstring>Introduction</langstring>').replace('masteryScore="0.75"','masteryScore=" .5 "').replace('id="https://content.example.test/au/intro" moveOn="CompletedAndPassed"','id=" https://content.example.test/au/intro " moveOn=" CompletedAndPassed "').replace('idref="https://content.example.test/objective"','idref=" https://content.example.test/objective "');
  const au=(await inspectCMI5Package(cmi5ZIP(xml))).manifest.aus[0]!;
  assert.deepEqual({...au.names},{und:'Introduction'});assert.equal(au.masteryScore,0.5);assert.equal(au.id,'https://content.example.test/au/intro');assert.equal(au.moveOn,'CompletedAndPassed');
  const names=async(title:string)=>({...(await inspectCMI5Package(cmi5ZIP(cmi5XML().replace('<langstring lang="en">Introduction</langstring>',title)))).manifest.aus[0]!.names});
  assert.deepEqual(await names('<langstring xml:lang="fr">Entrée</langstring>'),{fr:'Entrée'});
  assert.deepEqual(await names('<langstring>First</langstring><langstring>Second</langstring>'),{und:'First'});
  await assert.rejects(names('<langstring lang="en">One</langstring><langstring lang="EN">Two</langstring>'),/unique language tags/);
});
