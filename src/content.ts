/** The file name of a video, without .mp4. */
export type VideoId = string;

export const buy = 'نحب Montili';
export const nav = {
  label: 'القائمة',
  links: [
    {href: '#videos', text: 'الفيديوهات'},
    {href: '#how', text: 'كيفاش تخدم'},
    {href: '#inside', text: 'واش فيها'},
    {href: '#faq', text: 'الأسئلة'},
  ],
};
export const hero = {
  small: 'اكتب سطر واحد',
  big: 'فيديو واجد',
  text: 'Montili تصنعلك إعلان بالدارجة لمتجرك: شخصية تهدر، حركة 3D، وأصوات. بلا مونتير وبلا برنامج مونتاج.',
  second: 'شوف الفيديوهات',
};
export const demo = {
  window: 'Claude',
  prompt: 'فيديو لشركة توصيل، من الطلبية حتى للدار',
  tasks: ['يقرا واش كتبت', 'يكتب السكريبت', 'يركّب صوتك', 'يبني كل لقطة', 'يراجع الخدمة وحدو'],
  note: 'محاكاة للتوضيح',
};
export const videos = {
  title: 'فيديوهات خرجو من',
  pill: 'Montili',
  note: 'بعض المحلات خيالية للتوضيح',
  play: 'شغّل بالصوت',
  stop: 'حبّس',
  items: [
    {id: 'motion', label: 'حركة'},
    {id: 'shop', label: 'تجارة إلكترونية'},
    {id: 'health', label: 'صحة'},
    {id: 'delivery', label: 'توصيل'},
    {id: 'trading', label: 'تداول'},
    {id: 'night', label: 'ستايل ليلي'},
    {id: 'service', label: 'خدمات'},
    {id: 'cakes', label: 'حلويات'},
    {id: 'perfume', label: 'عطور'},
  ] as {id: VideoId; label: string}[],
};
export const how = {title: 'كيفاش', pill: 'تخدم', steps: ['ركّبها في Claude', 'اكتب واش تبيع', 'خوذ الفيديو وانشرو']};
export const inside = {
  title: 'واش',
  pill: 'فيها',
  scenes: {title: 'مشاهد متنوعة', text: 'خريطة، محادثة، سومة، قبل وبعد'},
  things: {title: '85 شيء 3D'},
  colours: {title: 'بلون متجرك', names: ['بنفسجي', 'برتقالي', 'أخضر', 'وردي', 'أزرق']},
  talk: {title: 'شخصية تهدر', text: 'الفم يتبع صوتك'},
  styles: {title: '3 ستايلات', text: 'ديمو، بورد نقي، بطاقة وحدة'},
  review: {title: 'تراجع روحها', text: 'تشوف اللقطات قبل ما تعطيك الفيديو'},
  scripts: {title: 'سكريبتات بالدارجة', text: 'على حساب منتوجك'},
  sounds: {title: 'أصوات واجدة', text: 'بلا موسيقى'},
};
export const who = {title: 'لشكون', items: ['متاجر أونلاين', 'ماكلة وحلويات', 'توصيل', 'خدمات', 'ناس يصنعو فيديوهات للزبائن']};
export const price = {
  title: 'تخلّص مرة وحدة',
  list: ['ملف Montili كامل', 'شرح التركيب بالدارجة', 'أمثلة واجدة تبدّل فيهم', 'سكريبت بالدارجة لكل فيديو'],
  pay: 'CCP • BaridiMob',
  refund: (days: number) => `نرجعولك دراهمك في ${days} أيام`,
};
export const code = {
  title: 'عندك الكود؟',
  text: 'خلّص، ونبعثولك الكود في WhatsApp. اكتبو هنا وحمّل Montili.',
  label: 'الكود تاعك',
  button: 'حمّل Montili',
  busy: 'راهو يتحمّل',
  note: 'حمّلو من PC خير.',
  done: 'تحمّل! تلقاه في Downloads.',
  wrong: 'الكود ماشي صحيح. راجعو ولا كلّمنا في WhatsApp.',
  failed: 'التحميل حبس. شوف الأنترنت وعاود.',
};
export const faq = {
  title: 'الأسئلة',
  items: [
    {q: 'واش لازمني؟', a: 'حساب Claude يقبل الـ skills، وصوتك ولا صوت AI.'},
    {q: 'لازم نعرف المونتاج؟', a: 'لالا. تكتب واش حاب، وتبدّل بالكلام.'},
    {q: 'الصوت داخل؟', a: 'Montili تركّب الصوت اللي تعطيهولها. تسجّلو بالهاتف ولا تخدمو بـ AI.'},
    {q: 'نقدر نحط منتوجي؟', a: 'إيه، ابعت تصويرة المنتوج واللوغو تاعك.'},
    {q: 'كيفاش نخلّص؟', a: 'بـ CCP ولا BaridiMob. تبعثلنا في الخاص، ونأكدو الدفع، ونبعثولك كود تحمّل بيه الملف من هنا.'},
  ],
};
export const final = {small: 'متجرك', big: 'يستاهل فيديو'};
export const footer = {text: 'فيديوهات إعلانية بالدارجة لمتجرك.', pages: 'الصفحة', price: 'السومة', code: 'عندك الكود؟', contact: 'تواصل معانا', by: 'by meegatron.shop', independent: 'منتج مستقل، غير تابع لـ Anthropic'};
