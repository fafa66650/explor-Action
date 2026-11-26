(function(){
'use strict';
function read(){const u=new URL(location.href);const hash=new URLSearchParams((location.hash||'').replace(/^#/,''));return {access:u.searchParams.get('access')||hash.get('access'),mission:u.searchParams.get('mission')||hash.get('mission'),territory:u.searchParams.get('territory')||hash.get('territory')};}
function clean(){try{const u=new URL(location.href);['access','mission','territory'].forEach(k=>u.searchParams.delete(k));const h=new URLSearchParams(u.hash.slice(1));if(['access','mission','territory'].some(k=>h.has(k))){['access','mission','territory'].forEach(k=>h.delete(k));u.hash=h.toString();}history.replaceState({},'',u.pathname+u.search+u.hash);}catch{}}
window.ExplorDeepLink={read,clean};
})();
