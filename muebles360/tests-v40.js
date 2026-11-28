'use strict';
const assert=require('node:assert/strict');
const C=require('./furnitureCore.js'),P=require('./professionalTools.js');
let count=0;
function test(name,fn){fn();count++;console.log('OK',name)}
const base=C.normalize({category:'closet',width:2400,height:2200,modules:3,moduleTypes:['puerta','abierto','cajones']});
function getShelf(p,i){return C.generate(p).parts.find(x=>x.name==='Repisa interior'&&x.moduleIndex===i)}
test('Normalización mantiene retiro de profundidad con un valor por módulo',()=>{
 assert.deepEqual(base.moduleShelfInserts,[25,25,25]);assert.equal(base.moduleShelfInserts.length,base.modules);
});
test('Cambiar retiro altera pieza y despiece del mismo módulo',()=>{
 const before=getShelf(base,1),changed=P.applyModuleEdits(base,1,{shelfInset:115}),after=getShelf(changed,1);
 assert.equal(changed.moduleShelfInserts[1],115);assert.equal(before.dz-after.dz,90);
 assert.equal(after.width,before.width-90);
 assert.equal(getShelf(changed,0).dz,getShelf(base,0).dz);
});
test('El ancho total y la suma de cuerpos se conservan al editar un módulo',()=>{
 const p=P.applyModuleEdits(base,1,{width:940});const original=base.moduleWidths.reduce((a,b)=>a+b,0);
 assert.equal(p.width,base.width);assert.equal(p.moduleWidths.reduce((a,b)=>a+b,0),original);assert.equal(p.moduleWidths[1],940);assert.ok(p.moduleWidths.every(x=>x>=260));
});
test('Las bisagras cambian de lado sin alterar la cantidad de piezas',()=>{
 const p=P.applyModuleEdits(base,0,{hingeSide:'right'}),a=C.estimate(base),b=C.estimate(p);
 assert.equal(p.moduleHingeSides[0],'right');assert.equal(a.model.parts.length,b.model.parts.length);assert.equal(a.total,b.total);
});
test('Cajones y repisas se restringen a sus rangos válidos',()=>{
 const changed=P.applyModuleEdits(base,2,{drawers:7,shelves:-4});assert.equal(changed.moduleDrawers[2],5);assert.equal(changed.moduleShelves[2],0);
});
test('Entrada inválida o módulo ausente no altera configuración',()=>{
 assert.throws(()=>P.applyModuleEdits(base,12,{shelfInset:20}),/fuera de rango/);
 assert.throws(()=>P.applyModuleEdits(base,0,{width:'n/a'}),/inválido/);
 assert.deepEqual(C.normalize(base),base);
});
test('Vista explotada es pura y devuelve offsets finitos',()=>{
 const before=JSON.stringify(base),m=C.generate(base);for(const part of m.parts){const o=P.explodedOffset(part,base);
  assert.ok([o.x,o.y,o.z].every(Number.isFinite));assert.ok([o.x,o.y,o.z].some(x=>x!==0));
 }assert.equal(JSON.stringify(base),before);
});
test('Cálculo de corte y presupuesto cambia al modificar repisas',()=>{
 const altered=P.applyModuleEdits(base,1,{shelfInset:100,shelves:4});const a=C.estimate(base),b=C.estimate(altered);
 assert.ok(a.model.parts.length!==b.model.parts.length);assert.equal(b.model.params.moduleShelfInserts[1],100);
 assert.ok(b.nesting && Number.isFinite(b.total));
});
test('Proyecto JSON preserva la edición de cada módulo',()=>{
 const params=P.applyModuleEdits(base,1,{shelfInset:65,shelves:2,width:850});
 const reloaded=C.normalize(JSON.parse(JSON.stringify({params})).params);
 assert.deepEqual(reloaded.moduleShelfInserts,params.moduleShelfInserts);
 assert.deepEqual(reloaded.moduleWidths,params.moduleWidths);
});
test('No se modifican datos del plano al calcular la vista explotada',()=>{
 const model=C.generate(base);const copy=JSON.stringify(model);model.parts.forEach(p=>P.explodedOffset(p,base));assert.equal(JSON.stringify(model),copy);
});
console.log(`V4.0: ${count} pruebas del módulo profesional superadas.`);
