const phone = "972598339437";
const content = {
  ar: {
    location:"مواصي خانيونس - مفترق النص",headline:"مساحة لأفكارك،",headline2:"ومكان لإنجازك.",
    intro:"كل اللي بتحتاجه ليوم عمل منتج، من الإنترنت والكهرباء إلى بيئة عمل مريحة.",
    inquire:"استفسر عن الحجز",explore:"اكتشف المساحة",about:"عن مساحة",
    aboutText:"مساحة عمل مشتركة للطلاب والمبرمجين والمستقلين وأصحاب المشاريع. مكان يجمع بين الراحة والتركيز والتعاون.",
    services:"كل اللي بتحتاجه لتنجز",why:"ليش مساحة؟",gallery:"جولة داخل مساحة",
    pricing:"اختار الباقة المناسبة إلك",faq:"الأسئلة الشائعة",contact:"تواصل معنا",
    contactNote:"للاستفسار عن الحجز وساعات العمل، تواصل معنا عبر واتساب.",
    photoNote:"صور تصورية للمشروع التدريبي.",priceNote:"الأسعار افتراضية لأغراض التدريب.",
    nav:["الرئيسية","عن مساحة","الخدمات","المعرض","الاشتراكات","تواصل معنا"],
    benefits:["تركيز","إنتاجية","مرونة","مجتمع مهني"],
    items:[["مساحات عمل مشتركة","مكاتب مريحة للعمل والدراسة."],["إنترنت سريع","اتصال مناسب للعمل والاجتماعات."],["كهرباء مستمرة","مصدر طاقة خلال ساعات العمل."],["غرف اجتماعات","مساحات للعمل الجماعي."],["ركن الاستراحة","مشروبات ومساحة للاستراحة."],["بيئة مريحة","إضاءة ومقاعد مناسبة."]],
    plans:["يومية","أسبوعية","شهرية"], features:["مساحة عمل","إنترنت وكهرباء","مشروب يومي","ساعات اجتماعات"],
    planCTA:"استفسر عن الباقة",
    questions:[["هل يمكن الاشتراك ليوم واحد؟","نعم، تتوفر باقات يومية وأسبوعية وشهرية."],["هل الإنترنت مشمول؟","نعم، ضمن جميع الباقات."],["هل يمكن حجز غرفة اجتماعات؟","نعم، من خلال التواصل مع المساحة."],["هل يجب إحضار اللابتوب؟","نعم، نوفر بيئة العمل والتجهيزات الأساسية."],["كيف يمكنني الحجز؟","من خلال الاستفسار عبر WhatsApp."]],
    message:"مرحباً، حابب أستفسر عن الحجز في مساحة.", planMessage:"مرحباً، حابب أستفسر عن الباقة ",
    from:"يوم عمل يبدأ من",viewPlans:"شوف الباقات ←",scrollMore:"كمّل واكتشف مساحة",
    footerTitle:"خلّي يومك أكثر إنجازاً.",footerText:"مكان للعمل والتركيز والتعاون، قريب منك.",
    footerNote:"مشروع تدريبي • الصور والأسعار تصورية",backTop:"العودة للأعلى ↑"
  },
  en: {
    location:"Al-Mawasi, Khan Younis – Al-Nass Junction",headline:"Space for ideas.",headline2:"Room to achieve.",
    intro:"Everything you need for a productive day: internet, power and a comfortable workspace.",
    inquire:"Booking inquiry",explore:"Explore the space",about:"About MASAHA",
    aboutText:"A shared workspace for students, developers, freelancers and entrepreneurs. A place for comfort, focus and collaboration.",
    services:"Everything you need to get things done",why:"Why MASAHA?",gallery:"Explore our space",
    pricing:"Choose your plan",faq:"Frequently asked questions",contact:"Contact us",
    contactNote:"Contact us via WhatsApp for booking inquiries and opening hours.",
    photoNote:"Concept images for the training project.",priceNote:"Illustrative prices for training purposes.",
    nav:["Home","About","Services","Gallery","Pricing","Contact"],
    benefits:["Focus","Productivity","Flexibility","Community"],
    items:[["Shared workspaces","Comfortable desks for work and study."],["Fast internet","Connectivity for work and meetings."],["Power supply","Power during opening hours."],["Meeting rooms","Spaces for teamwork."],["Coffee corner","Drinks and a place to take a break."],["Comfort","Suitable lighting and seating."]],
    plans:["Daily","Weekly","Monthly"],features:["Workspace","Internet and power","Daily drink","Meeting room hours"],
    planCTA:"Inquire about plan",
    questions:[["Can I subscribe for one day?","Yes, daily, weekly and monthly plans are available."],["Is internet included?","Yes, in every plan."],["Can I book a meeting room?","Yes, contact the workspace."],["Should I bring my laptop?","Yes, we provide the workspace and basic facilities."],["How can I book?","Send an inquiry via WhatsApp."]],
    message:"Hello, I would like to inquire about booking at MASAHA.",planMessage:"Hello, I would like to inquire about the plan: ",
    from:"A workday from",viewPlans:"View plans →",scrollMore:"Discover more",
    footerTitle:"Make room for a productive day.",footerText:"A place to work, focus and collaborate.",
    footerNote:"Training project • Illustrative images and prices",backTop:"Back to top ↑"
  }
};
const paths=[
  '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M2 20h20"/>',
  '<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M9 16a5 5 0 0 1 6 0M12 20h.01"/>',
  '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
  '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a7 7 0 0 1 14 0v3M17 4a3 3 0 0 1 0 6M22 21v-3a6 6 0 0 0-4-6"/>',
  '<path d="M3 8h15v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zM18 9h2a3 3 0 0 1 0 6h-2M7 2v3M12 2v3"/>',
  '<path d="M5 12V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5M5 12a3 3 0 0 0-3 3v5h20v-5a3 3 0 0 0-6 0H8a3 3 0 0 0-3-3M5 20v2M19 20v2"/>'
];
const $ = id => document.getElementById(id);
const anchors = ["home","about","services","gallery","pricing","contact"];
let lang = "ar";
try { if (localStorage.getItem("masaha-lang") === "en") lang = "en"; } catch (_) {}
function link(message) { return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message); }
function render() {
  const t = content[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  $("lang").textContent = lang === "ar" ? "EN" : "عربي";
  $("lang").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  $("menu").setAttribute("aria-label", lang === "ar" ? "قائمة التنقل" : "Navigation menu");
  $("top").setAttribute("aria-label", t.backTop);
  document.querySelectorAll("[data-key]").forEach(el => { el.textContent = t[el.dataset.key] || ""; });
  $("links").innerHTML = t.nav.map((name,i) => '<a href="#' + anchors[i] + '">' + name + '</a>').join("");
  $("heroPerks").innerHTML = [1,2,0].map(i => '<span><svg viewBox="0 0 24 24" aria-hidden="true">' + paths[i] + '</svg>' + t.items[i][0] + '</span>').join("");
  $("serviceCards").innerHTML = t.items.map(([name,description],i) => '<article class="card"><span class="symbol"><svg viewBox="0 0 24 24" aria-hidden="true">' + paths[i] + '</svg></span><h3>' + name + '</h3><p>' + description + '</p></article>').join("");
  $("benefits").innerHTML = t.benefits.map(text => '<div>✓ ' + text + '</div>').join("");
  const benefitsByPlan = [[t.features[0],t.features[1]],[t.features[0],t.features[1],t.features[2]],[t.features[0],t.features[1],t.features[2],t.features[3]]];
  $("plans").innerHTML = t.plans.map((plan,i) => '<article class="card plan ' + (i===2?'featured':'') + '"><h3>' + plan + '</h3><div class="price" dir="ltr">' + [10,50,180][i] + ' ₪</div><ul>' + benefitsByPlan[i].map(f => '<li>' + f + '</li>').join("") + '</ul><a class="btn inquiry" data-plan="' + i + '" href="' + link(t.planMessage + plan) + '">' + t.planCTA + '</a></article>').join("");
  $("questions").innerHTML = t.questions.map(([q,a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join("");
  document.querySelectorAll(".inquiry:not([data-plan])").forEach(a => { a.href = link(t.message); });
  $("whatsapp").href = link(t.message);
  const alt = lang === "ar" ? ["تصور لمساحة عمل مشتركة","تصور للمكاتب المشتركة","تصور لغرفة اجتماعات"] : ["Coworking space concept","Shared desks concept","Meeting room concept"];
  document.querySelectorAll("img").forEach((img,i) => { img.alt = alt[i]; });
}
function closeMenu() { $("links").classList.remove("open"); $("menu").setAttribute("aria-expanded","false"); }
$("lang").addEventListener("click", () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("masaha-lang",lang); } catch (_) {} render(); });
$("menu").addEventListener("click", () => { const isOpen = $("links").classList.toggle("open"); $("menu").setAttribute("aria-expanded",String(isOpen)); });
$("links").addEventListener("click",closeMenu);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
window.addEventListener("scroll", () => { $("top").hidden = window.scrollY < 400; }, {passive:true});
$("top").addEventListener("click",() => window.scrollTo({top:0,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"}));
render();
