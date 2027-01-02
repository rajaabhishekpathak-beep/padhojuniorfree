// Bihar government textbooks (Classes 1-5) tab for Padho Junior
(function () {
'use strict';
var style = document.createElement('style');
style.textContent = [
'#gov-books{max-width:900px;margin:0 auto;padding:16px 14px 110px}',
'#gov-books h2{font-size:1.5rem;margin:8px 0 6px}',
'#gov-books .gb-sub{opacity:.85;margin:0 0 14px;line-height:1.5}',
'#gov-books .gb-classes{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}',
'#gov-books .gb-class-btn{border:2px solid #f59e0b;background:#fff7e6;border-radius:999px;padding:9px 18px;font-size:1rem;cursor:pointer;font-weight:700}',
'#gov-books .gb-class-btn.gb-on{background:#f59e0b;color:#fff}',
'#gov-books .gb-search{width:100%;box-sizing:border-box;padding:12px 14px;border:2px solid #ddd;border-radius:12px;font-size:1rem;margin:4px 0 8px}',
'#gov-books .gb-count{opacity:.8;margin:6px 0 14px}',
'#gov-books .gb-subject{background:#fff;border:1px solid #eee;border-radius:16px;padding:14px;margin:0 0 16px;box-shadow:0 2px 8px rgba(0,0,0,.06)}',
'#gov-books .gb-subject h3{margin:2px 0 4px;font-size:1.2rem}',
'#gov-books .gb-book{opacity:.85;margin:0 0 10px}',
'#gov-books .gb-open{display:inline-block;background:#16a34a;color:#fff;text-decoration:none;font-weight:700;padding:10px 16px;border-radius:999px;margin:0 0 12px}',
'#gov-books details{border-top:1px solid #f0f0f0;padding:10px 2px}',
'#gov-books summary{cursor:pointer;font-weight:600;line-height:1.5}',
'#gov-books .gb-act{background:#fff7e6;border-radius:10px;padding:10px 12px;margin:8px 0 2px;line-height:1.6}'
].join('');
document.head.appendChild(style);
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function hash(s){var h=0;for(var i=0;i<s.length;i++){h=(h*31+s.charCodeAt(i))>>>0;}return h;}
var keywordRules=[
[/पानी|जल|नदी|बारिश|बादल|water|rain/i,'एक गिलास पानी लो, "{t}" से जुड़ी चीज़ों को ध्यान से देखो और घर में पानी बचाने का एक तरीका सबको बताओ।'],
[/जानवर|पशु|पक्षी|चिड़िया|मछली|animal|bird|fish/i,'"{t}" में आने वाले जानवर या पक्षी की आवाज़ निकालकर दिखाओ और उसका चित्र बनाकर रंग भरो।'],
[/रंग|colour|color/i,'घर में "{t}" वाले रंग की पाँच चीज़ें ढूँढो और उनके नाम ज़ोर से बोलो।'],
[/जोड़|addition/i,'घर की छोटी चीज़ें (चम्मच, कंकड़) लेकर "{t}" के पाँच जोड़ अपने हाथ से बनाकर हल करो।'],
[/घटाव|subtraction/i,'दस कंकड़ रखो, कुछ हटाकर "{t}" के पाँच घटाव खेल-खेल में हल करो।'],
[/गुणा|multiplication/i,'"{t}" को तालियों की ताल पर बोलो और एक छोटी तालिका कॉपी में बनाओ।'],
[/भाग|division|बाँट/i,'बारह कंकड़ दोस्तों में बराबर बाँटकर "{t}" को खेल में समझो।'],
[/आकार|आकृति|shape|त्रिभुज|वृत्त/i,'घर में "{t}" जैसी आकृति वाली चीज़ें खोजो और कागज़ पर वह आकृति बनाकर रंगो।'],
[/परिवार|family/i,'अपने परिवार का छोटा-सा चित्र बनाओ और "{t}" से जुड़े हर सदस्य का नाम प्यार से बोलो।'],
[/स्कूल|विद्यालय|school/i,'"{t}" पर अपने स्कूल की पाँच अच्छी बातें बोलो और स्कूल का चित्र बनाओ।'],
[/पेड़|पौधा|फूल|बगीचा|plant|tree|flower/i,'घर के पास के पौधे को पानी दो, उसकी पत्तियाँ गिनो और "{t}" पर दो लाइनें बोलो।'],
[/खाना|भोजन|फल|सब्ज़ी|food|fruit/i,'आज के खाने में "{t}" से जुड़ी चीज़ पहचानो, उसका नाम बोलो और चित्र बनाओ।'],
[/गीत|कविता|poem|song|rhyme/i,'"{t}" को तालियाँ बजाते हुए गाकर सुनाओ और घर वालों को भी साथ गाने को कहो।'],
[/कहानी|story/i,'"{t}" की कहानी अपने शब्दों में घर वालों को सुनाओ और सबसे मज़ेदार हिस्सा अभिनय करके दिखाओ।'],
[/संख्या|गिनती|अंक|number|count/i,'घर की सीढ़ियाँ या कुर्सियाँ गिनते हुए "{t}" की गिनती ज़ोर से बोलो।'],
[/समय|घड़ी|time|clock/i,'घर की घड़ी देखकर समय बताओ और "{t}" से जुड़ा अपना दिन का काम क्रम से बोलो।'],
[/माप|लंबाई|वज़न|measure/i,'अपनी किताब और पेंसिल को बालिश्त से नापो और "{t}" में सीखा तरीका घर पर आज़माओ।'],
[/शरीर|body/i,'"{t}" से जुड़े शरीर के भागों को छूकर उनके नाम बोलो और सफ़ाई का एक नियम बताओ।'],
[/गाँव|शहर|बाज़ार|मेला|village|market/i,'"{t}" का चित्र बनाओ और वहाँ दिखने वाली पाँच चीज़ों के नाम बोलो।'],
[/खेल|game|play/i,'"{t}" वाला खेल घर वालों के साथ खेलो और खेल के नियम सबको समझाओ।']
];
var templates={
'हिंदी':[
'"{t}" का सबसे पसंदीदा शब्द चुनो, उसे बड़े अक्षरों में लिखो और उससे एक छोटा वाक्य बनाओ।',
'"{t}" को ज़ोर से पढ़ो, फिर बिना देखे उसकी दो बातें घर वालों को सुनाओ।',
'"{t}" पर एक चित्र बनाओ और चित्र के नीचे उसका नाम सुंदर अक्षरों में लिखो।',
'"{t}" में आए कठिन शब्दों को कॉपी में लिखो और हर शब्द को तीन बार बोलो।',
'"{t}" का अभिनय करके दिखाओ — आवाज़ और हाव-भाव के साथ!',
'"{t}" से जुड़े पाँच शब्दों की सूची बनाओ और हर शब्द से एक वाक्य बोलो।',
'"{t}" पढ़कर उस पर तीन सवाल खुद बनाओ और भाई-बहन से पूछो।',
'"{t}" के शीर्षक के अक्षरों से नए शब्द बनाने का खेल खेलो।',
'"{t}" की एक लाइन याद करके ताल के साथ बोलकर सुनाओ।',
'"{t}" में जो अच्छा लगा, उसे छोटी डायरी में लिखो या चित्र से दिखाओ।'],
'गणित':[
'घर की चीज़ों (कंकड़, चम्मच, बटन) से "{t}" के पाँच सवाल बनाकर खुद हल करो।',
'"{t}" के सवाल कॉपी में साफ़ लिखो और हर उत्तर को उँगलियों पर गिनकर जाँचो।',
'"{t}" को खेल बनाओ — सही उत्तर पर एक ताली, घर वालों को भी शामिल करो।',
'"{t}" से जुड़ी संख्याएँ घर में खोजो (घड़ी, कैलेंडर, पन्ने) और बोलकर बताओ।',
'"{t}" का एक छोटा चार्ट बनाओ और दीवार पर लगाकर रोज़ दोहराओ।',
'दोस्त के साथ "{t}" की दौड़ लगाओ — कौन पहले पाँच सवाल सही करता है!',
'"{t}" के एक सवाल को गोले या डंडियाँ बनाकर चित्र से समझाओ।',
'बाज़ार की कल्पना करो और "{t}" का हिसाब रुपयों के खेल में लगाओ।',
'"{t}" में सीखा तरीका किसी छोटे बच्चे को प्यार से समझाकर दिखाओ।',
'"{t}" के उत्तरों को उल्टी गिनती में बोलो और हर संख्या पर कूदो।'],
'English':[
'"{t}" के पाँच English शब्द चुनो, ज़ोर से बोलो और हर शब्द का चित्र बनाओ।',
'"{t}" को ज़ोर से पढ़ो और घर वालों को एक English लाइन सुनाओ।',
'"{t}" के शब्दों से word game खेलो — आखिरी अक्षर से नया शब्द बनाओ।',
'घर में "{t}" से जुड़ी चीज़ों के English नाम बोलो और नाम की पर्ची लगाओ।',
'"{t}" का चित्र बनाकर उसके नीचे English में नाम लिखो।',
'"{t}" की एक लाइन याद करके गाने की धुन में गाओ।',
'"{t}" के कठिन शब्द कॉपी में लिखो और तीन बार बोलकर अभ्यास करो।',
'दोस्त के साथ "{t}" के शब्दों की spelling पूछने का खेल खेलो।',
'"{t}" पर English में दो छोटे वाक्य बोलने की कोशिश करो।',
'"{t}" में आई चीज़ का अभिनय करो और उसका English नाम बोलो।'],
'पर्यावरण':[
'घर के आस-पास "{t}" से जुड़ी चीज़ें खोजो और उनकी सूची बनाओ।',
'"{t}" पर चित्र बनाओ और बताओ कि प्रकृति की रक्षा कैसे करें।',
'"{t}" से जुड़ी एक अच्छी आदत आज से शुरू करो और सबको बताओ।',
'बाहर जाकर "{t}" से जुड़ी आवाज़ें सुनो और जो सुना, वह बोलकर बताओ।',
'"{t}" का छोटा चार्ट बनाओ — चित्र और नाम के साथ।',
'"{t}" के बारे में बड़ों से एक बात पूछो और वह बात कॉपी में लिखो।',
'"{t}" से जुड़ी चीज़ों को गिनो और संख्या ज़ोर से बोलो।',
'"{t}" पर अभिनय करो और पहचानने का खेल खेलो।',
'"{t}" में सीखी बात से घर में छोटा बदलाव करो, जैसे कूड़ा सही जगह डालना।',
'"{t}" का चित्र रंगो और उसके नीचे एक प्यारी-सी लाइन लिखो।']
};
function activity(cls,subject,title){
for(var i=0;i<keywordRules.length;i++){if(keywordRules[i][0].test(title))return keywordRules[i][1].replace('{t}',title);}
var list=templates[subject]||templates['हिंदी'];
return list[hash(cls+'|'+subject+'|'+title)%list.length].replace('{t}',title);
}
var navs=Array.prototype.slice.call(document.querySelectorAll('nav'));
var nav=navs.filter(function(n){return n.textContent.indexOf('बिहार बोर्ड')>-1||n.textContent.indexOf('होम')>-1;})[0]||navs[navs.length-1];
var main=document.querySelector('main')||document.getElementById('app')||document.body;
if(!nav||document.getElementById('gov-books-btn'))return;
var panel=document.createElement('section');
panel.id='gov-books';panel.style.display='none';
panel.innerHTML='<h2>बिहार सरकार की पुस्तकें — कक्षा 1 से 5</h2><div class="card" style="text-align:center"><p style="margin:0 0 8px;font-weight:800">🎧 सुनिए — सरकारी पुस्तकें (lady voice)</p><audio controls preload="none" style="width:100%;max-width:520px" onplay="document.querySelectorAll(&quot;audio&quot;).forEach(a=>{if(a!==this)a.pause()})" src="audio/sarkari-pustakein-intro.mp3"></audio></div>'
+'<p class="gb-sub">ये अध्याय बिहार सरकार (BSTBPC / e-LOTS) की सरकारी पुस्तकों से लिए गए हैं। अपनी कक्षा चुनो, अध्याय खोलो और मज़ेदार Activity करो! 📚</p>'
+'<input class="gb-search" type="search" placeholder="🔍 अध्याय खोजो… (जैसे: पानी, जोड़, कहानी)" aria-label="अध्याय खोजो">'
+'<div class="gb-classes"></div><p class="gb-count"></p><div class="gb-list">लोड हो रहा है…</div>';
if(main.parentNode)main.parentNode.insertBefore(panel,main.nextSibling);else document.body.appendChild(panel);
var btn=document.createElement('button');
btn.id='gov-books-btn';btn.type='button';
var sample=nav.querySelector('button');
if(sample)btn.className=sample.className;
btn.innerHTML='<span class="emo">📖</span>सरकारी पुस्तकें';
btn.setAttribute('aria-label','सरकारी पुस्तकें');
var holder=nav.querySelector('.bottom-in')||nav;if(holder!==nav)holder.style.gridTemplateColumns='repeat(11,1fr)';holder.appendChild(btn);
var data=null,currentClass=1,loaded=false;
var listEl=panel.querySelector('.gb-list'),countEl=panel.querySelector('.gb-count'),classesEl=panel.querySelector('.gb-classes'),searchEl=panel.querySelector('.gb-search');
function render(){
if(!data)return;
var q=(searchEl.value||'').trim().toLowerCase();
var cls=data.classes.filter(function(c){return c.class===currentClass;})[0];
Array.prototype.forEach.call(classesEl.children,function(b){b.classList.toggle('gb-on',Number(b.dataset.cls)===currentClass);});
if(!cls){listEl.innerHTML='इस कक्षा की जानकारी जल्द आएगी।';countEl.textContent='';return;}
var total=0,html='';
cls.subjects.forEach(function(s){
var chapters=s.chapters.filter(function(ch){return !q||ch.title.toLowerCase().indexOf(q)>-1;});
if(!chapters.length)return;
total+=chapters.length;
html+='<div class="gb-subject"><h3>'+esc(s.subject)+'</h3><p class="gb-book">📚 '+esc(s.book)+' • कक्षा '+esc(cls.class)+' • '+s.chapters.length+' अध्याय</p>';
if(s.official_url)html+='<a class="gb-open" href="'+esc(s.official_url)+'" target="_blank" rel="noopener">📕 सरकारी किताब खोलें</a>';
chapters.forEach(function(ch){
html+='<details><summary>अध्याय '+esc(ch.no)+': '+esc(ch.title)+'</summary><p class="gb-act">🎯 Activity: '+esc(activity(cls.class,s.subject,ch.title))+'</p></details>';
});
html+='</div>';
});
listEl.innerHTML=html||'<p>कोई अध्याय नहीं मिला। दूसरा शब्द खोजकर देखो। 🙂</p>';
countEl.textContent='कक्षा '+currentClass+' में '+total+' अध्याय दिख रहे हैं।';
}
function load(){
if(loaded)return;loaded=true;
fetch('books-data.json').then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(json){
data=json;
classesEl.innerHTML=data.classes.map(function(c){return '<button type="button" class="gb-class-btn" data-cls="'+c.class+'">कक्षा '+c.class+'</button>';}).join('');
Array.prototype.forEach.call(classesEl.children,function(b){b.addEventListener('click',function(){currentClass=Number(b.dataset.cls);render();});});
render();
}).catch(function(){loaded=false;listEl.innerHTML='<p>पुस्तकों की जानकारी अभी लोड नहीं हो पाई। कृपया थोड़ी देर बाद फिर कोशिश करो। 🙏</p>';});
}
searchEl.addEventListener('input',render);
btn.addEventListener('click',function(){
main.style.display='none';panel.style.display='block';
Array.prototype.forEach.call(nav.querySelectorAll('button'),function(b){b.classList.remove('on');});
btn.classList.add('on');load();window.scrollTo(0,0);
});
Array.prototype.forEach.call(nav.querySelectorAll('button'),function(b){
if(b!==btn)b.addEventListener('click',function(){panel.style.display='none';main.style.display='';btn.classList.remove('on');});
});
})();
