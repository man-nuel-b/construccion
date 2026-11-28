/* INGEBAM Muebles360 V4.0 — Edición semántica de módulos y vista explotada.
 * La vista explotada NO altera cortes, costos ni taladros. No genera CNC.
 */
(function(root){'use strict';
const C=root.MueblesCore||(typeof require==='function'?require('./furnitureCore.js'):null);
function assertModule(p,index){if(!Number.isInteger(index)||index<0||index>=p.modules)throw Error('Módulo seleccionado fuera de rango');}
function applyModuleEdits(raw,index,edits={}){
 const p=C.normalize(raw);assertModule(p,index);let next={...p};
 if(edits.width!==undefined){
  if(!Number.isFinite(Number(edits.width)))throw Error('Ancho inválido');
  next=C.resizeModule(next,index,Math.round(Number(edits.width)));
 }
 const editArr=(field,key,lower,upper,integer=true)=>{
  if(edits[key]===undefined)return;
  const v=Number(edits[key]);if(!Number.isFinite(v))throw Error(`Valor inválido: ${key}`);
  const arr=[...next[field]];arr[index]=integer?Math.round(Math.max(lower,Math.min(upper,v))):Math.max(lower,Math.min(upper,v));next[field]=arr;
 };
 editArr('moduleShelfInserts','shelfInset',0,150);
 editArr('moduleShelves','shelves',0,5);
 editArr('moduleDrawers','drawers',1,5);
 if(edits.hingeSide!==undefined){if(!['left','right'].includes(edits.hingeSide))throw Error('Sentido de apertura inválido');const sides=[...next.moduleHingeSides];sides[index]=edits.hingeSide;next.moduleHingeSides=sides;}
 return C.normalize(next);
}
function explodedOffset(part,params){
 const side=part.x>0?1:part.x<0?-1:0;
 const mod=Number.isInteger(part.moduleIndex);
 if(part.kind==='countertop')return{x:0,y:160,z:0};
 if(part.kind==='back')return{x:mod?side*32:0,y:0,z:-145};
 if(part.kind==='front')return{x:mod?side*50:0,y:0,z:part.motion==='drawer'?190:155};
 if(part.name==='Costado izquierdo')return{x:-120,y:0,z:0};
 if(part.name==='Costado derecho')return{x:120,y:0,z:0};
 if(part.name==='Techo de casco')return{x:0,y:95,z:0};
 if(part.name==='Piso de casco')return{x:0,y:-80,z:0};
 if(part.name==='División vertical')return{x:side*65,y:0,z:-35};
 if(part.kind==='interior')return{x:mod?side*40:0,y:0,z:mod?-60:-35};
 return{x:side*35,y:-30,z:side?0:45};
}
const api={applyModuleEdits,explodedOffset};
root.MueblesProfessional=api;
if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
