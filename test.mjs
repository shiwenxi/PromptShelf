// Run with Node.js 22+ using node --test test.mjs
import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const html=readFileSync(new URL('./index.html', import.meta.url),'utf8');
const src=html.split('<script>')[1].split('</script>')[0];
new Function(src);
const f=(from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)));
const {starter,validate,selected,mergePlan}=new Function([
 f('const samples=', 'const palette='),
 f('function validate(', 'function warn('),
 f('function selected(', 'function render('),
 f('function mergePlan(', "$('file').onchange="),
 'return {starter,validate,selected,mergePlan}'
].join('\n'))();
const base=starter();
const pack=items=>JSON.parse(JSON.stringify({app:'PromptShelf',version:1,items}));
test('默认库与备份往返一致',()=>assert.deepEqual(mergePlan([],pack(base)).add,base));
test('组合关键词跨标题、正文和分类匹配',()=>{
 assert.equal(selected(base,'c:编程开发','需求   验收 开发','updated').length,1);
 assert.equal(selected(base,'c:写作润色','需求 验收','updated').length,0);
});
test('收藏、忽略大小写和按复制次数排序',()=>{
 const items=base.map((x,i)=>({...x,title:'Test'+i,used:i}));
 assert.deepEqual(selected(items,'fav','TEST','used').map(x=>x.used),[3,0]);
});
test('不覆盖已有数据，跳过内容相同的条目',()=>{
 const changed={...base[0],body:'另一版本'};
 const {add,skipped}=mergePlan(base,pack([changed,...base.slice(1)]));
 assert.equal(skipped,5);assert.equal(add.length,1);assert.notEqual(add[0].id,base[0].id);
 assert.equal(mergePlan(base.concat(add),pack([changed])).add.length,0);
});
test('拒绝结构异常、编号重复和空白标题',()=>{
 assert.throws(()=>mergePlan(base,{items:[]}));
 assert.throws(()=>validate([base[1],base[1]]));
 assert.throws(()=>validate([{...base[0],title:'  '}]));
 assert.throws(()=>validate([{...base[0],used:-1}]));
});
