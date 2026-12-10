/* Moscow residential schema: one source of truth with visible project content. */
(()=>{'use strict';
 const defaults=()=>({enabled:false,url:''});
 const canonical=value=>{try{const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password)return '';u.search='';u.hash='';return u.href;}catch{return '';}};
 const normalize=(raw,strict=false)=>{const out=defaults();if(raw==null)return out;if(typeof raw!=='object'||Array.isArray(raw)){if(strict)throw Error('Некорректные настройки микроразметки.');return out;}if(typeof raw.enabled==='boolean')out.enabled=raw.enabled;else if(strict&&raw.enabled!==undefined)throw Error('Некорректное включение микроразметки.');if(typeof raw.url==='string'&&raw.url.length<=2048)out.url=raw.url.trim();else if(strict&&raw.url!==undefined)throw Error('Некорректный адрес страницы ЖК.');if(strict&&out.enabled&&!canonical(out.url))throw Error('Для микроразметки нужен полный HTTPS-адрес страницы ЖК.');return out;};
 const clean=value=>String(value??'').replace(/\s+/g,' ').trim();
 const reason=state=>{if(!state.schema?.enabled)return 'Микроразметка выключена до заполнения реального ЖК.';if(!canonical(state.schema.url))return 'Укажите полный HTTPS-адрес будущей страницы ЖК.';if(!state.blocks?.hero?.enabled||!clean(state.blocks.hero.content.heading))return 'Включите и заполните первый экран: название ЖК берётся из H1.';return '';};
 const serialize=value=>JSON.stringify(value,null,2).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
 function build(state,options={}){
  if(reason(state))return null;
  const url=canonical(state.schema.url),blocks=state.blocks,hero=blocks.hero.content,ref=s=>({'@id':url+'#'+s}),name=clean(hero.heading),description=clean(hero.body);
  const publisher={'@type':'Organization','@id':url+'#publisher',name:'BARN Estate',url:'https://barn-estate.ru/',logo:'https://daniilterekh-prog.github.io/barnes-assets/brand/barn-estate/logo.svg'};
  const residence={'@type':'ApartmentComplex','@id':url+'#residential',name,url};
  if(description)residence.description=description;
  const address=blocks.address;if(address?.enabled&&clean(address.content.address))residence.address=clean(address.content.address);
  if(options.imagePath){try{const image=new URL(options.imagePath,url);if(['https:','http:'].includes(image.protocol))residence.image=image.href;}catch{}}
  const page={'@type':'WebPage','@id':url+'#webpage',url,name,inLanguage:'ru-RU',publisher:ref('publisher'),mainEntity:ref('residential')};if(description)page.description=description;
  const graph=[publisher,page,residence];
  const developer=blocks.developer;if(developer?.enabled){const value=clean(developer.content.developerName);if(value&&value!=='Автор проекта'){graph.push({'@type':'Organization','@id':url+'#developer',name:value});residence.additionalProperty=[{'@type':'PropertyValue',name:'Девелопер',value}];}}
  const faq=blocks.faq;if(faq?.enabled){const questions=[1,2,3].map(n=>({q:clean(faq.content['q'+n]),a:clean(faq.content['a'+n])})).filter(x=>x.q&&x.a);if(questions.length){page.hasPart=ref('faq');graph.push({'@type':'FAQPage','@id':url+'#faq',url:url+'#faq',name:clean(faq.content.heading),isPartOf:ref('webpage'),mainEntity:questions.map(x=>({'@type':'Question',name:x.q,acceptedAnswer:{'@type':'Answer',text:x.a}}))});}}
  return {'@context':'https://schema.org','@graph':graph};
 }
 function render(state,view='site'){
  document.getElementById('bm-project-jsonld')?.remove();if(view!=='site')return;
  const image=document.querySelector('#hero img'),graph=build(state,{imagePath:image?.getAttribute('src')});if(!graph)return;
  const script=document.createElement('script');script.id='bm-project-jsonld';script.type='application/ld+json';script.textContent=serialize(graph);document.head.append(script);
 }
 window.BARNES_MOSCOW_SCHEMA={defaults,normalize,canonical,reason,serialize,build,render};
})();
