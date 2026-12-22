// A grade-specific lesson can be opened directly, previewed or saved as a single file.
const firstYear=new URL(location.href).searchParams.get('grade')==='1'||
 location.protocol==='file:'&&decodeURIComponent(location.pathname.split('/').pop()).includes('小一');
if(firstYear&&info.primary1){
 Object.assign(info,info.primary1,{junior:true,years:[1],units:info.units.filter(k=>k[0]==='1')});
 const home=$('#home');
 home.href=home.getAttribute('href')+'?grade=1';
 document.body.dataset.grade='1';
 document.addEventListener('click',ev=>{
  if(ev.target.closest('#teacher')){
   const link=$('#modalContent a[download]');
   if(link)link.download=info.title+'-小一.html'
  }
 })
}

