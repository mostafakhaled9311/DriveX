// دليل تعريفي بأبرز موديلات السيارات المعروضة أو المطروحة حديثًا في السوق المصري.
// التوافر والفئات والأسعار تتغير؛ راجع الوكيل المحلي قبل اتخاذ قرار الشراء.
const cars = [
  {name:'كيا سبورتاج 2024', brand:'Kia', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين / هايبرد حسب السوق', desc:'سيارة SUV عائلية بتصميم رياضي ومقصورة واسعة وتجهيزات تختلف حسب الفئة.'},
  {name:'كيا K4', brand:'Kia', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان بتصميم حديث؛ مواصفات السوق المصري الرسمية تشمل فئات بمحرك 1.6 لتر تنفس طبيعي أو 1.6 لتر تيربو.', specs:[['المحرك','1.6 لتر Gamma أو 1.6 لتر Turbo GDI حسب الفئة'],['القوة','123 حصان للفئة الأساسية؛ 190 حصان للتيربو'],['العزم','151 نيوتن.متر أو 264 نيوتن.متر حسب الفئة'],['ناقل الحركة','أوتوماتيك 6 سرعات أو 8 سرعات'],['نظام الدفع','أمامي'],['الطول × العرض × الارتفاع','4710 × 1850 × 1435 مم'],['قاعدة العجلات','2720 مم'],['خزان الوقود','47 لتر'],['الخلوص الأرضي','140 مم'],['الأمان','ABS وEBD وESC وHAC وTPMS ووسائد هوائية؛ بعض أنظمة مساعدة السائق حسب الفئة'],['التجهيزات','شاشة 12.3 بوصة، Apple CarPlay وAndroid Auto؛ تجهيزات إضافية حسب الفئة'],['الضمان','5 سنوات أو 100,000 كم وفق صفحة كيا مصر']]},
  {name:'كيا سورينتو', brand:'Kia', category:'عائلية', type:'SUV بثلاثة صفوف', icon:'🚙', fuel:'هايبرد', desc:'SUV عائلية بثلاثة صفوف؛ صفحة كيا مصر تعرض فئة Topline بمحرك هجين 1.6 لتر تيربو.', specs:[['المحرك','1.6 لتر Turbo GDI Hybrid'],['القوة الإجمالية','230 حصان عند 5500 دورة/دقيقة'],['ناقل الحركة','أوتوماتيك 6 سرعات'],['نظام الدفع','أمامي'],['التعليق الأمامي','McPherson'],['التعليق الخلفي','Multi-link (4-Link)'],['خزان الوقود','67 لتر'],['الخلوص الأرضي','176 مم'],['سعة الأمتعة خلف الصف الثالث','608 لتر عند طي الصف الثالث'],['سعة الأمتعة القصوى','1996 لتر عند طي الصفين الثاني والثالث'],['الأمان','ABS وEBD وESC وHAC وTPMS وISOFIX ووسائد هوائية وأنظمة مساعدة حسب التجهيز'],['التجهيزات','شاشتا عدادات وترفيه 12.3 بوصة، Apple CarPlay وAndroid Auto، سقف بانورامي وتجهيزات راحة حسب الفئة'],['الضمان','5 سنوات أو 100,000 كم وفق صفحة كيا مصر']]},
  {name:'كيا سيلتوس', brand:'Kia', category:'عائلية', type:'SUV مدمجة', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر مدمجة مناسبة للمدينة والاستخدام العائلي.'},
  {name:'كيا سورينتو هايبرد', brand:'Kia', category:'عائلية', type:'SUV', icon:'🚙', fuel:'هايبرد', desc:'سيارة عائلية متعددة الاستخدامات بثلاثة صفوف في بعض الفئات.'},
  {name:'هيونداي توسان', brand:'Hyundai', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين / هايبرد حسب الإصدار', desc:'SUV متوسطة الحجم بتجهيزات وتقنيات تختلف حسب الفئة.'},
  {name:'هيونداي فينيو', brand:'Hyundai', category:'عائلية', type:'كروس أوفر', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر صغيرة مناسبة للتنقل داخل المدينة.'},
  {name:'هيونداي إلنترا AD', brand:'Hyundai', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان عملية منتشرة في السوق المصري.'},
  {name:'هيونداي سانتا في هايبرد', brand:'Hyundai', category:'عائلية', type:'SUV', icon:'🚙', fuel:'هايبرد', desc:'SUV عائلية واسعة بنظام دفع هجين حسب الفئة.'},
  {name:'نيسان صني', brand:'Nissan', category:'اقتصادية', type:'سيدان', icon:'🚗', fuel:'بنزين', desc:'سيدان عملية للاستخدام اليومي.'},
  {name:'نيسان سنترا', brand:'Nissan', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان متوسطة بمقصورة مريحة وتجهيزات تختلف حسب الفئة.'},
  {name:'نيسان ماجنايت', brand:'Nissan', category:'عائلية', type:'كروس أوفر', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر مدمجة بتصميم مرتفع وحجم مناسب للمدينة.'},
  {name:'شيفروليه أوبترا', brand:'Chevrolet', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان عملية للاستخدام اليومي.'},
  {name:'شيفروليه كابتيفا', brand:'Chevrolet', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين', desc:'سيارة عائلية متعددة الاستخدامات بمساحة داخلية رحبة.'},
  {name:'MG 5', brand:'MG', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان بتصميم عصري وتجهيزات تختلف حسب الفئة وسنة الموديل.'},
  {name:'MG ZS', brand:'MG', category:'عائلية', type:'SUV مدمجة', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر مدمجة مناسبة للاستخدام اليومي.'},
  {name:'شيري أريزو 5', brand:'Chery', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان اقتصادية وعملية.'},
  {name:'شيري تيجو 4 برو', brand:'Chery', category:'عائلية', type:'SUV مدمجة', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر صغيرة بتصميم شبابي.'},
  {name:'شيري تيجو 7 برو', brand:'Chery', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين', desc:'SUV عائلية بمقصورة واسعة وتجهيزات متعددة.'},
  {name:'جيلي إمجراند', brand:'Geely', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان عملية بتصميم حديث.'},
  {name:'جيلي كولراي', brand:'Geely', category:'عائلية', type:'كروس أوفر', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر مدمجة بطابع رياضي.'},
  {name:'جيلي مونجارو', brand:'Geely', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين / هايبرد حسب الإصدار', desc:'SUV متوسطة إلى كبيرة بتجهيزات متنوعة.'},
  {name:'كايي E5', brand:'Kaiyi', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان من كايي، طُرحت في مصر ضمن موديلات 2026 و2027. تختلف التجهيزات بين Premium وFlagship.'},
  {name:'كايي X3 Pro', brand:'Kaiyi', category:'عائلية', type:'كروس أوفر', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر مدمجة من كايي، متاحة ضمن موديلات السوق المصري.'},
  {name:'كايي X7', brand:'Kaiyi', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين / حسب الإصدار', desc:'SUV من كايي، وتختلف تفاصيل المحرك والتجهيزات حسب سنة الموديل.'},
  {name:'شانجان إيدو', brand:'Changan', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان بتصميم عصري ومقصورة عملية.'},
  {name:'شانجان CS55 Plus', brand:'Changan', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين', desc:'SUV مدمجة بتجهيزات تقنية متنوعة.'},
  {name:'هافال جوليون', brand:'Haval', category:'عائلية', type:'SUV مدمجة', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر عائلية مدمجة.'},
  {name:'هافال H6', brand:'Haval', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين', desc:'SUV متوسطة الحجم.'},
  {name:'جاك JS2', brand:'JAC', category:'عائلية', type:'كروس أوفر', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر صغيرة وعملية.'},
  {name:'GAC إمزوم', brand:'GAC', category:'عائلية', type:'SUV مدمجة', icon:'🚙', fuel:'بنزين', desc:'كروس أوفر بتصميم رياضي وتجهيزات متعددة.'},
  {name:'بايك U5 Plus', brand:'BAIC', category:'اقتصادية', type:'سيدان', icon:'🚘', fuel:'بنزين', desc:'سيدان عملية بمقصورة واسعة.'},
  {name:'BYD دولفين سيرف', brand:'BYD', category:'كهربائية', type:'هاتشباك كهربائية', icon:'⚡', fuel:'كهرباء', desc:'سيارة كهربائية صغيرة موجهة للتنقل داخل المدن.'},
  {name:'KGM توريس', brand:'KGM', category:'عائلية', type:'SUV', icon:'🚙', fuel:'بنزين', desc:'SUV بتصميم قوي ومساحة مناسبة للعائلة.'}
];

const grid = document.getElementById('carGrid');
const palette = ['visual-red','visual-blue','visual-gold','visual-purple'];
function renderCars(list) {
  grid.innerHTML = list.map((car, index) => `
    <article class="car-card" data-category="${car.category}" data-name="${car.name.toLowerCase()} ${car.brand.toLowerCase()}">
      <div class="car-visual ${palette[index % palette.length]}"><span>${car.icon}</span><small>${car.brand.toUpperCase()}</small></div>
      <div class="car-info"><div class="card-top"><h3>${car.name}</h3><span class="tag">${car.category}</span></div>
      <p>${car.desc}</p><div class="specs"><span>🚘 ${car.type}</span><span>⚙️ ${car.fuel}</span></div>
      <button class="details-btn" data-car="${car.name}">اعرف المزيد <b>←</b></button></div>
    </article>`).join('');
  document.querySelectorAll('.details-btn').forEach(button => button.addEventListener('click', () => {
    const car = cars.find(item => item.name === button.dataset.car);
    document.getElementById('dialogTitle').textContent = car.name;
    document.getElementById('dialogText').textContent = `${car.desc} النوع: ${car.type}. الوقود: ${car.fuel}.`;
    const specsBox = document.getElementById('dialogSpecs');
    const specs = car.specs || [['نوع الهيكل', car.type], ['نوع الوقود', car.fuel], ['المحرك', 'تختلف سعته ومواصفاته حسب الفئة وسنة الموديل — لم يتم التحقق من رقم موحد'], ['القوة والعزم', 'يرجى الرجوع إلى كتيب الفئة المحددة'], ['ناقل الحركة', 'يختلف حسب الفئة وسنة الموديل'], ['نظام الدفع', 'يرجى الرجوع إلى مواصفات الوكيل'], ['الأبعاد', 'تختلف حسب سنة الموديل'], ['السعة وعدد المقاعد', 'تختلف حسب الفئة'], ['الأمان', 'التجهيزات تختلف حسب الفئة'], ['التجهيزات الداخلية', 'تختلف حسب الفئة'], ['الضمان', 'يُراجع لدى الوكيل المحلي']];
    specsBox.innerHTML = `<h3>المواصفات الفنية والتجهيزات</h3><dl>${specs.map(([label,value]) => `<div class="spec-row"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
    dialog.showModal();
  }));
  const count = document.getElementById('carCount');
  if (count) count.textContent = `${list.length} موديل`;
}

const searchInput = document.getElementById('carSearch');
const filters = [...document.querySelectorAll('.filter')];
let activeFilter = 'all';
function updateCars() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = cars.filter(car => {
    const matchesCategory = activeFilter === 'all' || car.category === activeFilter;
    const matchesSearch = `${car.name} ${car.brand} ${car.type}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  renderCars(filtered);
  document.getElementById('emptyState').hidden = filtered.length !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.remove('active'));
  button.classList.add('active'); activeFilter = button.dataset.filter; updateCars();
}));
searchInput.addEventListener('input', updateCars);

const dialog = document.getElementById('carDialog');
document.getElementById('dialogClose').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.getElementById('menuToggle').addEventListener('click', () => document.getElementById('navMenu').classList.toggle('open'));
document.querySelectorAll('#navMenu a').forEach(link => link.addEventListener('click', () => document.getElementById('navMenu').classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
renderCars(cars);
