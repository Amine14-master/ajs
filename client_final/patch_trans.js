const fs = require('fs');

let fileContents = fs.readFileSync('assets/js/translations.js', 'utf8');

// The file is a script, we will just parse the object by regex, or by using Function
// Since we want to inject properties to each EN, FR, AR block:
// We can find where `EN: {` is, `FR: {` is, `AR: {` is.

const newTranslations = {
  "badge_attendees": {"EN": "Attendees", "FR": "Visiteurs", "AR": "الزوار"},
  "connect01_hero_stat_01": {"EN": "50K+", "FR": "50K+", "AR": "50K+"},
  "connect01_hero_stat_02": {"EN": "150+", "FR": "150+", "AR": "150+"},
  "connect02_hero_stat_01": {"EN": "30+", "FR": "30+", "AR": "30+"},
  "connect02_hero_stat_02": {"EN": "Top", "FR": "Top", "AR": "الأفضل"},
  "connect02_hero_title": {"EN": "Explore Opportunities", "FR": "Explorez les Opportunités", "AR": "اكتشف الفرص"},
  "connect03_hero_stat_01": {"EN": "100%", "FR": "100%", "AR": "100%"},
  "connect03_hero_stat_02": {"EN": "B2B", "FR": "B2B", "AR": "B2B"},
  "connect03_hero_stat_03": {"EN": "Network", "FR": "Réseau", "AR": "شبكة"},
  "connect03_hero_title": {"EN": "Build Strategies", "FR": "Construisez des Stratégies", "AR": "بناء الاستراتيجيات"},
  "contact_follow": {"EN": "Follow Us", "FR": "Suivez-nous", "AR": "تابعنا"},
  "contact_form_consent01": {"EN": "I agree to be contacted", "FR": "J'accepte d'être contacté", "AR": "أوافق على أن يتم الاتصال بي"},
  "faq_cta_text": {"EN": "Contact us if you have more questions", "FR": "Contactez-nous si vous avez d'autres questions", "AR": "اتصل بنا إذا كان لديك المزيد من الأسئلة"},
  "faq_cta_title": {"EN": "Still have questions?", "FR": "Vous avez encore des questions ?", "AR": "هل لا يزال لديك أسئلة؟"},
  "footer_legal_privacy": {"EN": "Privacy Policy", "FR": "Politique de confidentialité", "AR": "سياسة الخصوصية"},
  "footer_legal_terms": {"EN": "Terms of Service", "FR": "Conditions de service", "AR": "شروط الخدمة"},
  "footer_link_about": {"EN": "About Us", "FR": "À propos", "AR": "معلومات عنا"},
  "footer_link_archive": {"EN": "Archive", "FR": "Archives", "AR": "أرشيف"},
  "footer_link_contact": {"EN": "Contact", "FR": "Contact", "AR": "اتصال"},
  "footer_link_exhibitor": {"EN": "Exhibitors", "FR": "Exposants", "AR": "العارضين"},
  "footer_link_faq": {"EN": "FAQ", "FR": "FAQ", "AR": "الأسئلة الشائعة"},
  "footer_link_partner": {"EN": "Partners", "FR": "Partenaires", "AR": "الشركاء"},
  "footer_link_programme": {"EN": "Program", "FR": "Programme", "AR": "برنامج"},
  "footer_link_sponsors": {"EN": "Sponsors", "FR": "Sponsors", "AR": "الرعاة"},
  "footer_link_visitor": {"EN": "Visitors", "FR": "Visiteurs", "AR": "الزوار"},
  "footer_title_links": {"EN": "Quick Links", "FR": "Liens Rapides", "AR": "روابط سريعة"},
  "footer_title_participation": {"EN": "Participation", "FR": "Participation", "AR": "مشاركة"},
  "footer_title_socials": {"EN": "Social Networks", "FR": "Réseaux Sociaux", "AR": "الشبكات الاجتماعية"},
  "global_cta_btn": {"EN": "Join Now", "FR": "Rejoignez-nous", "AR": "انضم الآن"},
  "map_heading": {"EN": "Getting There", "FR": "S'y rendre", "AR": "كيفية الوصول"},
  "map_itinerary_btn": {"EN": "Get Itinerary", "FR": "Obtenir l'itinéraire", "AR": "احصل على المسار"},
  "map_label": {"EN": "Location Map", "FR": "Plan d'accès", "AR": "خريطة الموقع"},
  "map_subheading": {"EN": "Find your way to the summit", "FR": "Trouvez votre chemin vers le sommet", "AR": "ابحث عن طريقك إلى القمة"},
  "news_eyebrow": {"EN": "Latest News", "FR": "Dernières actualités", "AR": "أحدث الأخبار"},
  "press_badge_article": {"EN": "Article", "FR": "Article", "AR": "مقال"},
  "press_badge_video": {"EN": "Video", "FR": "Vidéo", "AR": "فيديو"},
  "press_open_source": {"EN": "Open Source", "FR": "Source Ouverte", "AR": "مصدر مفتوح"},
  "press_see_post": {"EN": "See Post", "FR": "Voir le post", "AR": "رؤية المنشور"},
  "press_subtitle": {"EN": "Read the latest press coverage", "FR": "Lisez les dernières parutions presse", "AR": "اقرأ أحدث التغطيات الصحفية"},
  "press_title": {"EN": "In the News", "FR": "Dans l'actualité", "AR": "في الأخبار"},
  "press_title_accent": {"EN": "Press & Media", "FR": "Presse et Médias", "AR": "الصحافة والإعلام"},
  "press_title_highlight": {"EN": "media", "FR": "médias", "AR": "الإعلام"},
  "press_watch_now": {"EN": "Watch Now", "FR": "Regarder", "AR": "شاهد الآن"},
  "programme_section_eyebrow": {"EN": "Summit Program", "FR": "Programme du Sommet", "AR": "برنامج القمة"},
  "programme_section_subtitle": {"EN": "Discover our events and conferences", "FR": "Découvrez nos événements et conférences", "AR": "اكتشف أحداثنا ومؤتمراتنا"},
  "programme_section_title_highlight": {"EN": "Activities", "FR": "Activités", "AR": "أنشطة"},
  "programme_section_title_line1": {"EN": "Program &", "FR": "Programme &", "AR": "البرنامج و"},
  "section_description": {"EN": "Discover what awaits you", "FR": "Découvrez ce qui vous attend", "AR": "اكتشف ما ينتظرك"},

  "nav_exhibitors": {"EN": "Exhibitors", "FR": "Exposants", "AR": "العارضين"},
  "nav_partners": {"EN": "Partners", "FR": "Partenaires", "AR": "الشركاء"},
  "nav_visitors": {"EN": "Visitors", "FR": "Visiteurs", "AR": "الزوار"}
};

// Modifications:
// exhibitors_title in EN: "OUR EXHIBITORS STARTING WITH" -> "Our Exhibitors"
// exhibitors_title in AR: "عارضونا الذين يبدأون بـ" -> "عارضونا"
// sponsors_over_eyebrow in FR: "AJS Global Network" -> "Réseau Global AJS"

fileContents = fileContents.replace(
  /exhibitors_title:\s*"OUR EXHIBITORS STARTING WITH"/,
  'exhibitors_title: "Our Exhibitors"'
);
fileContents = fileContents.replace(
  /exhibitors_title:\s*"عارضونا الذين يبدأون بـ"/,
  'exhibitors_title: "عارضونا"'
);

function injectTranslations(lang, fileStr) {
  let toInject = "";
  for (const [key, t] of Object.entries(newTranslations)) {
    toInject += `        ${key}: ${JSON.stringify(t[lang])},\n`;
  }
  
  // Find where `lang: {` is and append to the end of that block.
  // We can look for `    // END OF ${lang}` or similar? Actually it's better to just inject right after `lang: {\n`
  const searchStr = `${lang}: {\n`;
  return fileStr.replace(searchStr, `${searchStr}${toInject}`);
}

fileContents = injectTranslations("EN", fileContents);
fileContents = injectTranslations("FR", fileContents);
fileContents = injectTranslations("AR", fileContents);

// specifically patch FR sponsors_over_eyebrow: "AJS Global Network"
// we know there is an EN one and a FR one. We should target the FR block directly.
// But to be safe, maybe just find the first instance after FR: {
const frIndex = fileContents.indexOf("FR: {");
if (frIndex > 0) {
  const substr = fileContents.substring(0, frIndex);
  let afterStr = fileContents.substring(frIndex);
  afterStr = afterStr.replace(
    /sponsors_over_eyebrow:\s*"AJS Global Network"/,
    'sponsors_over_eyebrow: "Réseau Global AJS"'
  );
  fileContents = substr + afterStr;
}

fs.writeFileSync('assets/js/translations.js', fileContents, 'utf8');
console.log("Patched successfully!");
