'use strict';
/* Only RaporFlow and its original report-panel keys. Never clear an entire origin. */
(function(root){
 const prefixes=['report-v2:','raporflow-demo-v32:'];
 const legacy=new Set(['pe_records','pe_models_custom','pe_profile_1','pe_profile_2']);
 function isWorkspaceKey(key){return typeof key==='string'&&(prefixes.some(p=>key.startsWith(p))||legacy.has(key));}
 function resetWorkspace(storage){const keys=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(isWorkspaceKey(key))keys.push(key);}for(const key of keys)storage.removeItem(key);if(keys.some(k=>storage.getItem(k)!==null))throw Error('Reset incomplete');return keys.length;}
 const api={isWorkspaceKey,resetWorkspace};if(typeof module==='object'&&module.exports)module.exports=api;else root.RFReset=api;
})(typeof globalThis==='object'?globalThis:this);
