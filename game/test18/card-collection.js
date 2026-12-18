(() => {
 const byId=id=>document.getElementById(id);
 const creator=byId('creatorCollection'), official=byId('officialCollection');
 if(!creator)return;
 if(official){
  const a=byId('showOfficial'),b=byId('showCreator'),grid=byId('officialGrid');
  function refresh(){
   const cards=window.MARKET_CARDS;
   grid.replaceChildren();
   try{
    const {stock,error}=window.createMarketLiveData(cards,[]).account('me');
    if(error && !/^共通OCTOの保存形式を確認できません$/.test(error))throw Error();
    const owned=cards.filter(c=>stock[c.id]>0);
    byId('officialCount').textContent=owned.length?
     owned.length+'種類 ／ 合計 '+owned.reduce((n,c)=>n+stock[c.id],0)+'枚':
     'このブラウザの図鑑に第2弾の所持カードはありません。';
    for(const c of owned){
     const tile=document.createElement('button'),img=document.createElement('img');
     tile.type='button';tile.className='officialTile';
     img.src=c.img;img.loading='lazy';img.alt=c.name;
     tile.append(img,c.id+' '+c.rarity);
     if(stock[c.id]>1){
      const ribbon=document.createElement('span');
      ribbon.className='ownedRibbon';
      ribbon.textContent='×'+stock[c.id];
      tile.append(ribbon);
     }
     tile.onclick=()=>{
      byId('largeCard').src=c.img;
      byId('largeCard').alt=c.name;
      byId('cardTitle').textContent=c.name+' ×'+stock[c.id];
      byId('cardZoom').showModal();
     };
     grid.append(tile);
    }
   }catch{byId('officialCount').textContent='図鑑を読み込めませんでした。ページを再読み込みしてください。';}
  }
  function show(first){
   official.hidden=!first;creator.hidden=first;
   a.setAttribute('aria-pressed',String(first));b.setAttribute('aria-pressed',String(!first));
   if(first)refresh();
  }
  a.onclick=()=>show(true);b.onclick=()=>show(false);
  window.addEventListener('storage',e=>{if(e.key==='tf_v1_book')refresh()});
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
  show(location.hash!=='#creator');
 }
 void window.CreatorCardBook.mount(creator,[]);
})();