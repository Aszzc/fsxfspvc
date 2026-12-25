import assert from 'node:assert/strict';
import test from 'node:test';
import {answerSupport, KNOWLEDGE} from '../src/lib/material-guide.mjs';
import {onRequestPost} from '../functions/api/material-guide.js';

test('contact replies give the international phone number and localised factory address', () => {
  const zh = answerSupport('电话和工厂地址', 'zh').answer;
  const en = answerSupport('Phone and factory address', 'en').answer;
  for (const reply of [zh, en]) assert.ok(reply.includes('+86 134 5085 3338'));
  assert.ok(zh.includes('广东省佛山市三水区裕曦工业园 A 栋 1 楼'));
  assert.ok(zh.includes('L13450853338'));
  assert.ok(en.includes('1st Floor, Building A, Yuxi Industrial Park'));
});

test('local classifier handles applications without explicit product names', () => {
  const samples = [
    ['想生产吸尘器管子','tubing'], ['我想做电缆外层','sheath'], ['表面不反光','matte'],
    ['I make vacuum cleaner hoses','tubing'], ['prevent winter cracking','cold'],
    ['power cable covering','sheath'], ['wire should have a low gloss','matte']
  ];
  for (const [q,id] of samples) {
    const a = answerSupport(q,'en');
    assert.equal(a.mode,'local_classifier',q);
    assert.equal(a.sources[0].id,id,q);
  }
  assert.equal(answerSupport('how to bake bread','en').sources.length,0);
});

test('nine product categories, follow-up, switch and handoff', () => {
  assert.equal(new Set(KNOWLEDGE.map(k=>k.product).filter(Boolean)).size,9);
  const first = answerSupport('线缆护套','zh');
  const next = answerSupport('可以先拿样试机吗？','zh',first.sources[0].product);
  assert.doesNotMatch(next.answer,/外皮料用于/);
  assert.deepEqual(next.sources.map(s=>s.id),['sheath','sample']);
  assert.equal(answerSupport('透明料','zh','sheath').sources[0].product,'transparent');
  assert.match(answerSupport('报价','zh','modified').answer,/人工确认/);
  assert.equal(answerSupport('how much','en','plug').needsHuman,true);
  assert.equal(answerSupport('医疗用透明管','zh','transparent').sources.length,0);
  assert.equal(answerSupport('客户名单','zh').sources.length,0);
});

const call = async (question,env={},origin='https://xfspvc.com') =>
  onRequestPost({env,request:new Request('https://xfspvc.com/api/material-guide',{
    method:'POST',headers:{origin,'Content-Type':'application/json'},body:JSON.stringify({question})
  })});

test('Pages API preserves the local response when inference is unavailable', async () => {
  assert.equal((await call('a'.repeat(401))).status,400);
  assert.equal((await call('test',{},'https://example.org')).status,403);
  assert.equal((await (await call('吸尘器管子')).json()).classifier,'local');
  const env = {
    XFS_AI_ENABLED:'true',XFS_AI_MODEL:'mock',
    GUIDE_RATE_LIMIT:{limit:async()=>({success:true})},
    AI:{run:async()=>({response:'["missing"]'})}
  };
  const invalid = await (await call('wire',env)).json();
  assert.equal(invalid.notice,'model_output_invalid');
  env.AI.run = async()=>({response:'["sheath"]'});
  const valid = await (await call('wire',env)).json();
  assert.equal(valid.mode,'ai_assisted_retrieval');
  assert.equal(valid.sources[0].product,'sheath');
  assert.equal((await (await call('price',env)).json()).mode,'knowledge');
  env.GUIDE_RATE_LIMIT.limit = async()=>({success:false});
  assert.equal((await (await call('wire',env)).json()).notice,'model_rate_limited');
});
