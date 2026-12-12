/* Afaq site assistant - fixed-question chat widget. No external requests, no tracking. */
(function(){
  if (window.__akwAfaq) return; window.__akwAfaq = 1;
  var D = document;
  var WA = '201050037420';
  var MAIL = 'info@afaq-egypt.com';
  var SUBJECT = 'Enquiry from the AFAQ website';

  var CHIPS = {
    products:{ar:'المنتجات',en:'Products'},
    seasons:{ar:'مواسم التصدير',en:'Export seasons'},
    quote:{ar:'طلب عرض سعر',en:'Request a quote'},
    about:{ar:'عن الشركة',en:'About us'},
    contact:{ar:'بيانات التواصل',en:'Contact details'},
    p_crops:{ar:'محاصيل زراعية',en:'Agricultural crops'},
    p_frozen:{ar:'فواكه وخضروات مجمدة',en:'Frozen fruit & veg'},
    p_fabrics:{ar:'أقمشة',en:'Fabrics'},
    p_equip:{ar:'معدات ومواسير',en:'Equipment & pipes'},
    back:{ar:'رجوع',en:'Back'},
    wa:{ar:'واتساب',en:'WhatsApp'},
    mail:{ar:'إيميل',en:'Email'}
  };

  var NODES = {
    start:{
      ar:'أهلاً بيك في آفاق 👋 أنا مساعد الموقع. تحب تعرف عن إيه؟',
      en:'Welcome to AFAQ 👋 I\'m the site assistant. What would you like to know?',
      chips:['products','seasons','quote','about'],
      wa:'مرحباً آفاق، عايز أستفسر عن منتجاتكم.'
    },
    products:{
      ar:'إحنا بنشتغل في أربع مجالات. اختار اللي يهمك:',
      en:'We work in four lines. Pick the one you need:',
      chips:['p_crops','p_frozen','p_fabrics','p_equip','back'],
      wa:'مرحباً آفاق، عايز أعرف أكتر عن المنتجات.'
    },
    p_crops:{
      ar:'بنصدّر من مصر: برتقال، يوسفي، ليمون (بنزهير وأداليا)، فراولة، رمان، عنب أحمر وأخضر، بصل أحمر وأصفر، بطاطس، توم، وفلفل ألوان. كل محصول بيتغسل ويتفرز ويتعبأ حسب طلبك.',
      en:'We export Egyptian oranges, mandarins, lemons (Benzahir and Adalia), strawberries, pomegranates, red and green grapes, red and yellow onions, potatoes, garlic and coloured peppers. Every crop is washed, sorted and packed to your order.',
      href:'crops.html', hrefLabel:{ar:'صفحة المحاصيل',en:'Crops page'},
      chips:['seasons','quote','back'],
      wa:'مرحباً آفاق، عايز أعرف أكتر عن المحاصيل الزراعية.'
    },
    p_frozen:{
      ar:'فواكه وخضروات مجمدة IQF بالجملة للمصانع والتجار: بازلاء، فاصوليا، بامية، سبانخ، بروكلي، قرنبيط، خرتشف، خضار مشكل، وفراولة ومانجو ورمان (حبّات) وجوافة — كاملة أو مقطعة أو بيوريه. التعبئة كراتين أو أكياس أو بعلامتك.',
      en:'IQF frozen vegetables and fruit in bulk for factories and traders: peas, green beans, okra, spinach, broccoli, cauliflower, artichoke, mixed vegetables, plus strawberry, mango, pomegranate arils and guava, whole, cut or as pulp. Packed in cartons, bags or your own label.',
      href:'frozen.html', hrefLabel:{ar:'صفحة المجمدات',en:'Frozen page'},
      chips:['quote','back'],
      wa:'مرحباً آفاق، عايز أعرف أكتر عن الفواكه والخضروات المجمدة.'
    },
    p_fabrics:{
      ar:'بنجيب أقمشة من الصين بالجملة: بوليستر، تريكو (جيرسي وإنترلوك وريب)، قطن بوبلين ودريل وتويل، مخمل، وخلطات بوليستر وقطن، وغيرها. قوللي النوع والكمية والمواصفات.',
      en:'We import fabrics from China for wholesale buyers: polyester, knits (jersey, interlock, rib), cotton poplin, drill and twill, velvet, polyester-cotton blends and more. Tell us the type, quantity and specification.',
      href:'fabrics.html', hrefLabel:{ar:'صفحة الأقمشة',en:'Fabrics page'},
      chips:['quote','back'],
      wa:'مرحباً آفاق، عايز أعرف أكتر عن استيراد الأقمشة.'
    },
    p_equip:{
      ar:'محابس فراشة وصناعية، محابس كروية وحجاب وسكينة وعدم رجوع وزاوية ومصافي Y، مواسير ووصلات وفلانشات كربون ستيل واستانلس، طلمبات طرد مركزي، محركات كهربائية وجيربوكسات، شبكات ري، ورولمان بلي وسيور وجنازير.',
      en:'Butterfly and industrial valves, ball, diaphragm, gate, check, globe and Y-strainers, carbon steel and stainless pipes, fittings and flanges, centrifugal pumps, electric motors and gearmotors, irrigation systems, bearings, belts and chains.',
      href:'equipment.html', hrefLabel:{ar:'صفحة المعدات',en:'Equipment page'},
      chips:['quote','back'],
      wa:'مرحباً آفاق، عايز أعرف أكتر عن المعدات الصناعية والمواسير.'
    },
    seasons:{
      ar:'موسم كل محصول بيختلف. عندنا جدول بالمواسم شهر بشهر لكل المحاصيل اللي بنصدّرها، واللي مش في الموسم بنقول عليه «تحت الطلب».',
      en:'Each crop has its own season. We keep a month-by-month calendar for every crop we export, and anything out of season is marked "on request".',
      href:'crop-calendar.html', hrefLabel:{ar:'جدول المواسم',en:'Seasons calendar'},
      chips:['p_crops','quote','back'],
      wa:'مرحباً آفاق، عايز أعرف مواسم التصدير.'
    },
    quote:{
      ar:'ابعتلنا المنتج والكمية والمواصفات وبلد الوجهة، وهنرد عليك بعرض سعر — عادةً خلال ٢٤ ساعة. تحب تبعته إزاي؟',
      en:'Send us the product, quantity, specification and destination, and we will come back with a price — usually within 24 hours. How would you like to send it?',
      chips:['wa','mail','back'],
      wa:'مرحباً آفاق، عايز عرض سعر. المنتج: ... الكمية: ... الوجهة: ...'
    },
    about:{
      ar:'آفاق للاستيراد والتصدير والتجارة العامة، شركة تجارية في الإسكندرية جنب باب ميناء ١٤. بنصدّر محاصيل مصرية وبنستورد أقمشة ومعدات صناعية.',
      en:'AFAQ International for Import, Export and General Trading is a trading company in Alexandria, next to Alexandria Port Gate 14. We export Egyptian crops and import fabrics and industrial equipment.',
      chips:['products','contact','back'],
      wa:'مرحباً آفاق، عايز أعرف أكتر عن الشركة.'
    },
    contact:{
      ar:'الإسكندرية — برج سراي الضوي، أمام باب ميناء ١٤. إيميل: info@afaq-egypt.com — واتساب: 01050037420 و 01554443364.',
      en:'Alexandria — Borg Saray El-Dawy, opposite Alexandria Port Gate 14. Email: info@afaq-egypt.com — WhatsApp: 01050037420 and 01554443364.',
      chips:['wa','mail','back'],
      wa:'مرحباً آفاق، عايز أتواصل معاكم.'
    }
  };

  var curWa = NODES.start.wa;
  var lang = (D.documentElement.getAttribute('lang')||'en').toLowerCase().indexOf('ar')===0 ? 'ar' : 'en';

  function t(pair){ return '<span class="akw-ar">'+pair.ar+'</span><span class="akw-en">'+pair.en+'</span>'; }
  function plain(pair){
    var lang = (D.documentElement.getAttribute('lang')||'en').toLowerCase();
    return lang.indexOf('ar')===0 ? pair.ar : pair.en;
  }

  var css = ''
  +'.akw-ar{display:none}'
  +'html[lang^="ar"] .akw-ar{display:inline}'
  +'html[lang^="ar"] .akw-en{display:none}'
  +'#akwRoot{position:fixed;z-index:2147483000;font-family:system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;font-size:15px;line-height:1.6}'
  +'#akwRoot *{box-sizing:border-box}'
  +'#akwLaunch{position:fixed;z-index:2147483000;display:flex;align-items:center;gap:8px;border:0;cursor:pointer;background:#f58220;color:#fff;font:600 15px/1 system-ui,-apple-system,"Segoe UI",Tahoma,Arial,sans-serif;padding:14px 18px;border-radius:30px;box-shadow:0 8px 22px rgba(0,0,0,.42),0 0 0 1px rgba(255,255,255,.18);right:18px;bottom:84px}'
  +'#akwLaunch:hover{background:#df6f12}'
  +'#akwLaunch svg{width:20px;height:20px;flex:0 0 auto}'
  +'html[lang^="ar"] #akwLaunch{right:auto;left:18px}'
  +'#akwPanel{position:fixed;z-index:2147483000;right:18px;bottom:150px;width:360px;max-width:calc(100vw - 24px);height:480px;max-height:calc(100vh - 190px);background:#fff;color:#1a2430;border-radius:16px;box-shadow:0 18px 48px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;border:1px solid #d9dee4}'
  +'html[lang^="ar"] #akwPanel{right:auto;left:18px}'
  +'#akwPanel.on{display:flex}'
  +'#akwHead{background:#12305a;color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px}'
  +'#akwHead b{font-size:16px;font-weight:700}'
  +'#akwHead small{display:block;font-size:12px;color:#c9d6e6;font-weight:400;margin-top:2px}'
  +'#akwClose{background:transparent;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:0 2px}'
  +'#akwBody{flex:1 1 auto;overflow-y:auto;padding:14px 14px 6px;background:#f4f6f8;-webkit-overflow-scrolling:touch}'
  +'.akwMsg{max-width:88%;padding:10px 13px;border-radius:14px;margin:0 0 10px;white-space:pre-line;word-wrap:break-word}'
  +'.akwBot{background:#fff;border:1px solid #e2e7ec;border-bottom-left-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.04)}'
  +'html[lang^="ar"] .akwBot{border-bottom-left-radius:14px;border-bottom-right-radius:4px}'
  +'.akwUser{background:#12305a;color:#fff;margin-left:auto;border-bottom-right-radius:4px}'
  +'html[lang^="ar"] .akwUser{margin-left:0;margin-right:auto;border-bottom-right-radius:14px;border-bottom-left-radius:4px}'
  +'.akwMsg a{color:#1f4f8f;font-weight:600}'
  +'.akwChips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}'
  +'.akwChip{border:1px solid #1f4f8f;background:#fff;color:#1f4f8f;border-radius:20px;padding:8px 14px;font:600 14px/1.2 inherit;cursor:pointer}'
  +'.akwChip:hover{background:#1f4f8f;color:#fff}'
  +'.akwChip.wa{background:#25D366;border-color:#25D366;color:#073b1c}'
  +'.akwChip.wa:hover{background:#1eb457;color:#073b1c}'
  +'#akwFoot{border-top:1px solid #e2e7ec;background:#fff;padding:8px 14px;font-size:11.5px;color:#5a6673;text-align:center}'
  +'#akwRoot.akw-l-ar .akw-ar{display:inline}'
  +'#akwRoot.akw-l-ar .akw-en{display:none}'
  +'#akwRoot.akw-l-en .akw-en{display:inline}'
  +'#akwRoot.akw-l-en .akw-ar{display:none}'
  +'#akwLang{background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.5);color:#fff;border-radius:14px;padding:6px 11px;font:600 12px/1 inherit;cursor:pointer}'
  +'#akwLang:hover{background:rgba(255,255,255,.3)}'
  +'#akwHeadTools{display:flex;align-items:center;gap:8px;flex:0 0 auto}'
  +'@media(max-width:700px){#akwLaunch{right:12px;bottom:78px;padding:13px 15px}html[lang^="ar"] #akwLaunch{left:12px;right:auto}#akwPanel{right:12px;left:12px;width:auto;bottom:140px;height:70vh;max-height:calc(100vh - 170px)}html[lang^="ar"] #akwPanel{left:12px;right:12px}#akwLaunch .akw-lbl{display:none}}'
  ;

  function el(tag, cls, html){
    var e = D.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function waUrl(text){
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent(text);
  }
  function mailUrl(text){
    return 'mailto:'+MAIL+'?subject='+encodeURIComponent(SUBJECT)+'&body='+encodeURIComponent(text);
  }

  var style = el('style');
  style.appendChild(D.createTextNode(css));
  D.head.appendChild(style);

  var root = el('div'); root.id = 'akwRoot';

  var launch = el('button','','');
  launch.id = 'akwLaunch';
  launch.type = 'button';
  launch.setAttribute('aria-label','Ask AFAQ');
  launch.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.9 3 2.8 6.6 2.8 11c0 2.2 1 4.2 2.7 5.6-.1 1.3-.6 2.6-1.4 3.7 1.6-.3 3-1 4.1-1.9 1.2.4 2.5.6 3.8.6 5.1 0 9.2-3.6 9.2-8s-4.1-8-9.2-8z"/></svg><span class="akw-lbl">'+t({ar:'اسأل آفاق',en:'Ask AFAQ'})+'</span>';

  var panel = el('div');
  panel.id = 'akwPanel';
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label','Ask AFAQ');
  var head = el('div','','');
  head.id = 'akwHead';
  head.innerHTML = '<div><b>'+t({ar:'اسأل آفاق',en:'Ask AFAQ'})+'</b><small>'+t({ar:'مساعد موقع آفاق',en:'AFAQ site assistant'})+'</small></div>';
  var close = el('button','','&times;');
  close.id = 'akwClose'; close.type='button'; close.setAttribute('aria-label','Close');
  var langBtn = el('button','','');
  langBtn.id = 'akwLang'; langBtn.type='button'; langBtn.setAttribute('aria-label','Language');
  var headTools = el('div','',''); headTools.id = 'akwHeadTools';
  headTools.appendChild(langBtn); headTools.appendChild(close);
  head.appendChild(headTools);
  var body = el('div'); body.id='akwBody';
  var foot = el('div','','');
  foot.id='akwFoot';
  foot.innerHTML = t({ar:'إجابات جاهزة من كتالوج آفاق — أي سؤال تاني ابعته على واتساب أو إيميل.',en:'Answers from the AFAQ catalogue — anything else, send us a WhatsApp or email.'});
  panel.appendChild(head); panel.appendChild(body); panel.appendChild(foot);

  function scrollBottom(){ body.scrollTop = body.scrollHeight; }

  function addBot(node){
    var m = el('div','akwMsg akwBot', t(node));
    body.appendChild(m);
    if (node.href){
      var p = el('div','akwChips','');
      var a = el('a','akwChip','');
      a.href = node.href;
      a.innerHTML = t(node.hrefLabel||{ar:'افتح الصفحة',en:'Open the page'});
      p.appendChild(a);
      body.appendChild(p);
    }
    if (node.chips && node.chips.length){
      var row = el('div','akwChips','');
      node.chips.forEach(function(id){
        var c = el('button','akwChip'+(id==='wa'?' wa':''),'');
        c.type='button';
        c.innerHTML = t(CHIPS[id]);
        c.onclick = function(){ pick(id); };
        row.appendChild(c);
      });
      body.appendChild(row);
    }
    if (node.wa) curWa = node.wa;
    scrollBottom();
  }

  function addUser(pair){
    var m = el('div','akwMsg akwUser', t(pair));
    body.appendChild(m);
    scrollBottom();
  }

  function pick(id){
    if (id==='wa'){ window.open(waUrl(curWa),'_blank','noopener'); return; }
    if (id==='mail'){ window.location.href = mailUrl(curWa); return; }
    if (id==='back'){ addUser(CHIPS.back); addBot(NODES.start); return; }
    addUser(CHIPS[id]||{ar:id,en:id});
    addBot(NODES[id]||NODES.start);
  }

  function applyLang(){
    root.className = 'akw-l-'+lang;
    panel.setAttribute('dir', lang==='ar' ? 'rtl' : 'ltr');
    langBtn.textContent = lang==='ar' ? 'EN' : 'عربي';
  }
  langBtn.onclick = function(){ lang = (lang==='ar' ? 'en' : 'ar'); applyLang(); };
  try{
    new MutationObserver(function(){
      var l = (D.documentElement.getAttribute('lang')||'en').toLowerCase().indexOf('ar')===0 ? 'ar' : 'en';
      if (l !== lang){ lang = l; applyLang(); }
    }).observe(D.documentElement, {attributes:true, attributeFilter:['lang']});
  }catch(e){}
  applyLang();

  launch.onclick = function(){
    var on = panel.classList.toggle('on');
    if (on && !body.childNodes.length){ addBot(NODES.start); }
    if (on) scrollBottom();
  };
  close.onclick = function(){ panel.classList.remove('on'); };

  root.appendChild(launch); root.appendChild(panel);
  function mount(){ D.body.appendChild(root); }
  if (D.body) mount(); else D.addEventListener('DOMContentLoaded', mount);
})();

;/* AFAQ: export quote page in the main navigation */
(function(){try{
  var nav=document.querySelector('header nav'); if(!nav)return;
  if(nav.querySelector('a[href$="quote.html"]'))return;
  var contact=nav.querySelector('a[href$="contact.html"]'); if(!contact)return;
  var ar=/^\/ar\//.test(location.pathname)||(document.documentElement.lang||'').indexOf('ar')===0;
  var a=document.createElement('a');
  a.href=ar?'/ar/quote.html':'/quote.html';
  a.textContent=ar?'\u0639\u0631\u0636 \u0633\u0639\u0631':'Quote';
  contact.parentNode.insertBefore(a,contact);
  var st=document.createElement('style');
  st.textContent='header nav a{padding:8px 9px}';
  document.head.appendChild(st);
}catch(e){}})();
