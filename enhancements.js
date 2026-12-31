'use strict';
(()=>{
 const pageSize=12;window.EKPageLimit=pageSize;
 let storedSales=read('sales-v2',{}),sales=Object.create(null);
 for(const p of products){const n=storedSales?.[p.id];if(Number.isSafeInteger(n)&&n>=0)sales[p.id]=n}
 window.EKRecordDemo=xs=>{for(const x of xs)sales[x.id]=Math.min(Number.MAX_SAFE_INTEGER,(sales[x.id]||0)+x.qty);write('sales-v2',sales)};
 const oldRender=render;
 render=function(){oldRender();document.querySelectorAll('.card').forEach(el=>{const b=el.querySelector('button[data-detail]'),p=products.find(x=>x.id===Number(b?.dataset.detail));if(p&&sales[p.id]>0){const l=document.createElement('span');l.className='demo-sales';l.textContent='Демо-покупок: '+sales[p.id];el.querySelector('.cardbody').append(l)}})};
 const originalArt=art;cardArt=function(p,c){if(c===p.colors[0]&&['hood','pants','body','tee'].includes(p.type))return '<img class="product-photo" src="look-'+p.type+'.webp" alt="Редакционная фотоиллюстрация категории"><span class="photo-note">Иллюстрация образа</span>';return originalArt(p,c)};
 document.addEventListener('click',e=>{if(e.target.id==='moreProducts'){window.EKPageLimit+=pageSize;render()}});
 const oldDetail=detail;detail=function(id){oldDetail(id);const p=products.find(x=>x.id===id);if(!p)return;const d=$('dialogBody').querySelector('.detail>div:last-child');
 const meta=document.createElement('div');meta.className='subtle';meta.innerHTML='<p><b>Характеристики и документы (демо)</b></p>'+['Производитель','Страна','Уход','Состав','Документ соответствия','ТН ВЭД / ОКПД2','Маркировка'].map(k=>'<p>'+k+': не заполнено</p>').join('');d.append(meta);
 const zoom=document.createElement('button');zoom.textContent='Увеличить изображение';zoom.type='button';zoom.onclick=()=>{const content=$('detailArt').innerHTML,z=document.createElement('div');z.className='zoomoverlay';z.innerHTML='<button aria-label="Закрыть увеличенное фото">×</button><div class="art">'+content+'</div><label class="zoom-slider">Масштаб<input aria-label="Масштаб изображения" type="range" min=".6" max="3" value="1" step=".1"></label>';$('modal').append(z);z.querySelector('button').onclick=()=>z.remove();z.querySelector('input').oninput=e=>{const img=z.querySelector('.art img,.art svg');if(img)img.style.transform='scale('+e.target.value+')'};z.onclick=e=>{if(e.target===z)z.remove()}};d.append(zoom)};
 $('legal').onclick=()=>{open('Документы и контакты · черновик','<p class="notice">Магазин не принимает реальные заказы, оплату или персональные данные. Ни один реквизит ниже не подтверждён.</p><h3>Сведения о продавце</h3><p>Наименование, ИНН, ОГРН, адрес, телефон и электронная почта — не заполнены.</p><h3>Доставка, оплата, возврат</h3><p>Только демонстрационная стоимость. Перед началом торговли необходимо оформить условия дистанционной продажи, порядок оплаты, доставки и возврата.</p><h3>Публичная оферта и конфиденциальность</h3><p>Документы ещё не утверждены. Реальная обработка персональных данных и отправка заказов отключены; отдельно потребуется согласие, проверка локализации и правовой документации.</p><h3>Документы соответствия и маркировка</h3><p>Сведения о соответствии и маркировке товаров подлежат проверке перед публикацией реального каталога.</p>');$('dialogBody').onclick=null};

 let prompt=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e});$('install').onclick=async()=>{if(prompt){prompt.prompt();await prompt.userChoice;prompt=null}else{open('EagleKids на телефоне','<p>На Android в Chrome: меню браузера → «Установить приложение» или «Добавить на главный экран» (если доступно).</p><p>На iPhone в Safari: «Поделиться» → «На экран Домой».</p><p class="notice">Открывается публичная демонстрация. Поддержка установки зависит от браузера. Для просмотра нужен интернет; офлайн-режим не включён.</p>');$('dialogBody').onclick=null}};

 $('modal').addEventListener('close',()=>document.querySelectorAll('.zoomoverlay').forEach(z=>z.remove()));
 render();
})();
