import {GUIDES,type Guide} from "./index";
const translations:Record<string,string[][]>={
"build-gaming-budget-maroc":[[
"Building a gaming PC on a budget in Morocco","Gaming","How to spend your dirhams where they make a difference and avoid savings that cost you later.",
"Start with your screen","Your monitor’s resolution and refresh rate help determine how much to spend on graphics. An RTX 4060 can be a comfortable choice for a 1080p, 75 Hz screen. Paying extra for a future screen may make little difference today.","Include a monitor in the total if you need one. A basic 1080p, 144 Hz display often costs less than a graphics upgrade you might barely notice.",
"Choose the processor, motherboard and memory together","For a tight budget, consider a used AM4 system with a Ryzen 5 5600 or an entry-level LGA1700 board with DDR4 memory. This leaves more for the graphics card, which often matters most in games.","A power-hungry processor needs a board with adequate power delivery. Check the voltage regulators and airflow around them.",
"Check that the processor fits the socket and the board’s BIOS version supports it.","Prefer two matching memory sticks over four smaller ones.","If supported, enable the EXPO or XMP memory profile after the first successful startup and test stability.",
"Where quality matters","A bad power supply can damage other parts. Look for a reputable, tested unit with about 20–30% spare capacity above the estimated draw. Check the graphics card’s minimum too. Install the operating system on an NVMe SSD for much faster everyday use than a mechanical drive.","Choose a case with clear air intakes. Three decent fans cost less than replacing an overheated graphics card."
],[
"كيف تجمع حاسوب ألعاب بميزانية محدودة في المغرب؟","الألعاب","كيف تستفيد من كل درهم وتتجنب التوفير الذي قد يكلفك أكثر لاحقاً.",
"ابدأ بالشاشة","تحدد دقة الشاشة ومعدل تحديثها المبلغ المناسب لبطاقة الرسوم. قد تكفي بطاقة RTX 4060 لشاشة بدقة 1080p وتردد 75 هرتز. وقد لا تلاحظ فرقاً إذا دفعت أكثر استعداداً لشاشة لا تملكها بعد.","إذا كنت ستشتري شاشة فأدخل ثمنها في الميزانية. كثيراً ما تقل تكلفة شاشة اقتصادية بدقة 1080p وتردد 144 هرتز عن تكلفة الانتقال إلى بطاقة أقوى قد لا ترى فرقها.",
"اختر المعالج واللوحة والذاكرة معاً","إذا كانت الميزانية محدودة، فكر في منصة AM4 مستعملة مع Ryzen 5 5600 أو لوحة اقتصادية بمقبس LGA1700 وذاكرة DDR4. هكذا تترك مبلغاً أكبر لبطاقة الرسوم التي تؤثر غالباً أكثر في الألعاب.","تجنب تركيب معالج يستهلك طاقة كبيرة على لوحة ضعيفة. تحقق من قدرة دوائر تنظيم الجهد والتهوية حولها.",
"تحقق من توافق مقبس المعالج وإصدار BIOS في اللوحة.","فضّل شريحتي ذاكرة متطابقتين على أربع شرائح صغيرة.","بعد نجاح الإقلاع الأول، فعّل ملف EXPO أو XMP إن كان مدعوماً واختبر الاستقرار.",
"أين تستحق الجودة ثمنها؟","قد يتلف مزود طاقة رديء بقية القطع. اختر مزوداً موثوقاً ومختبراً بقدرة تزيد بنحو 20 إلى 30٪ عن الاستهلاك المتوقع. راجع أيضاً الحد الأدنى لبطاقة الرسوم. ثبّت النظام على قرص NVMe SSD لتسريع الاستخدام اليومي مقارنة بالقرص الميكانيكي.","اختر صندوقاً يسمح بدخول الهواء. شراء ثلاث مراوح جيدة أوفر من استبدال بطاقة تضررت بسبب الحرارة."
]],
"gpu-occasion-checklist":[[
"How to check a used graphics card","Buying used","A simple test can help you avoid paying nearly full price for a worn card.",
"Before you meet","Ask for photos of the installed card, a GPU-Z screenshot showing the model and an account of its previous use. Mining cards may have run around the clock. Inspect the fans and thermal pads especially carefully.","Compare the asking price to the used estimate and a new card. At 85% of the new price, a used card without warranty rarely offers enough savings for the risk.",
"Test the card in person","Run a demanding 3D scene for ten minutes. Watch temperatures, including the hottest sensor, and look for flickering or odd shapes. Listen for grinding fan bearings. A desktop screenshot alone proves very little.","Check the serial number, warranty screws and PCIe connectors. Look for corrosion or signs of repeated disassembly.",
"Run the card under load, beyond startup.","Check that temperatures settle under load.","Watch for image errors or a black screen.","Inspect connectors and the circuit board for heat damage."
],[
"كيف تفحص بطاقة رسوم مستعملة؟","المستعمل","اختبار بسيط يساعدك على تجنب دفع ثمن قريب من الجديد مقابل بطاقة مستهلكة.",
"قبل اللقاء","اطلب صوراً للبطاقة وهي مركبة ولقطة من GPU-Z توضح الطراز، واسأل عن استعمالها السابق. ربما اشتغلت بطاقة التعدين طوال اليوم، لذا افحص المراوح والوسادات الحرارية بعناية.","قارن المطلوب بتقدير سعر المستعمل وثمن الجديد. عند 85٪ من ثمن الجديد، نادراً ما يستحق التوفير مخاطرة شراء بطاقة بلا ضمان.",
"جرّب البطاقة بنفسك","شغّل مشهداً ثلاثي الأبعاد ثقيلاً لعشر دقائق وراقب الحرارة بما فيها أسخن نقطة. انتبه للوميض والأشكال الغريبة وصوت احتكاك المراوح. صورة سطح المكتب وحدها لا تكفي.","تحقق من الرقم التسلسلي ومسامير الضمان وموصلات PCIe. ابحث عن الأكسدة وآثار الفك المتكرر.",
"اختبر البطاقة تحت الضغط بعد الإقلاع.","تأكد من استقرار الحرارة أثناء الاختبار.","راقب أي تشوه في الصورة أو انقطاع للشاشة.","افحص الموصلات واللوحة بحثاً عن آثار الحرارة الزائدة."
]],
"bottleneck-comprendre":[[
"What is slowing your PC down?","Performance","A balanced PC gives each part enough capacity to do its job without holding up the others.",
"The limiting part changes with the task","A processor can limit a game at 1080p. At 4K the graphics card may become the limiting part instead. Look for tests with your resolution, settings and software.","The compatibility score and processor or graphics limits shown here are estimates for guidance. Only a test on your own PC measures its actual performance.",
"Spend where you will notice it","Which part would make the biggest difference for your work or games within budget? If your processor is already fast enough, a better graphics card often delivers more for your money.","A premium processor paired with entry-level graphics often wastes money in a gaming build. Work applications may benefit more from a faster processor and extra memory."
],[
"ما الذي يبطئ حاسوبك؟","الأداء","في الجهاز المتوازن تستطيع كل قطعة أداء عملها دون تعطيل بقية القطع.",
"عنق الزجاجة يتغير مع المهمة","قد يحد المعالج من أداء لعبة بدقة 1080p، وعند الانتقال إلى 4K قد تصبح بطاقة الرسوم هي العامل المحدد. ابحث عن اختبارات بنفس الدقة والإعدادات والبرامج التي تستعملها.","درجة التوافق وتقدير ما إذا كان المعالج أو بطاقة الرسوم يحد من السرعة مؤشرات إرشادية. قياس الأداء الفعلي يتطلب اختبار جهازك نفسه.",
"أنفق حيث ستلاحظ الفرق","أي قطعة ستفيد عملك أو ألعابك أكثر ضمن الميزانية؟ إذا كان معالجك كافياً فغالباً ستحصل على فائدة أكبر من ترقية بطاقة الرسوم.","الجمع بين معالج باهظ وبطاقة اقتصادية قد يهدر المال في جهاز ألعاب. أما برامج العمل فقد تستفيد أكثر من معالج أسرع وذاكرة أكبر."
]],

"alimentation-psu-erreurs":[[
"Choosing a power supply without costly mistakes","Reliability","Learn what wattage, connectors and efficiency ratings tell you about a power supply.",
"Look beyond the wattage","An unknown 800 W unit may deliver much less power than advertised or produce unstable voltage. An 80 PLUS rating measures efficiency. It says little about internal parts or protection against sudden spikes.","A good 650 W unit can power many midrange gaming PCs. Check your components’ requirements before choosing. A poorly made 850 W unit can still be the riskier choice.",
"Make sure the cables fit","Some graphics cards need two 8-pin PCIe plugs or a 12VHPWR plug. Count the cables supplied with the unit and check the card’s instructions.","Modern boards typically use an 8-pin EPS connector for the processor. One often suffices for ordinary builds. Extreme overclocking may need more.",
"Allow for peaks in power use.","Look for at least five years of warranty.","Check that the cables reach across a large case."
],[
"أخطاء مكلفة عند اختيار مزود الطاقة","الاعتمادية","كيف تقرأ القدرة المعلنة والموصلات وشهادة الكفاءة قبل الشراء.",
"القدرة وحدها لا تضمن الجودة","قد يعطي مزود مجهول بقدرة معلنة 800 واط طاقة أقل بكثير أو جهداً غير مستقر. تقيس شهادة 80 PLUS كفاءة التحويل ولا تضمن جودة القطع الداخلية أو الحماية من الارتفاع المفاجئ.","يكفي مزود جيد بقدرة 650 واط لكثير من أجهزة الألعاب المتوسطة. راجع متطلبات قطعك أولاً. قد يكون مزود رديء بقدرة 850 واط أقل أماناً.",
"تحقق من الكابلات","تحتاج بعض البطاقات موصلي PCIe بثمانية أطراف أو موصل 12VHPWR. احسب عدد الكابلات المرفقة وراجع تعليمات البطاقة.","تستخدم اللوحات الحديثة عادة موصل EPS بثمانية أطراف لتغذية المعالج. غالباً يكفي واحد للاستخدام العادي، وقد يتطلب رفع التردد الشديد المزيد.",
"احسب ذروة الاستهلاك إلى جانب المتوسط.","ابحث عن ضمان لمدة خمس سنوات على الأقل.","تأكد من أن الكابلات تصل إلى المكونات في صندوق كبير."
]],
"ddr4-vs-ddr5-2026":[[
"Should you switch from DDR4 to DDR5 in 2026?","Hardware","Your motherboard and upgrade plans determine which memory makes sense.",
"What changes with DDR5?","DDR5 can transfer more data per second and improve efficiency on newer platforms. Gaming gains can be small for the price. Compiling code, running AI locally and other demanding work can benefit more.","DDR4 still works well on AM4 and Intel boards built for it. Moving to a newer platform may mean replacing the memory too.",
"A practical rule","For a new AM5 build or a recent Intel board with DDR5 slots, choose DDR5. For an existing AM4 PC, faster compatible DDR4 can be a sensible upgrade.","Two matching sticks are generally easier to run than four. Having 32 GB gives modern games and creative applications room to work.",
"Never mix DDR4 and DDR5.","Check the board’s list of tested memory kits, called the QVL.","If supported, enable EXPO or XMP and test stability."
],[
"هل تنتقل من DDR4 إلى DDR5 في 2026؟","العتاد","يتوقف اختيار الذاكرة على اللوحة الأم وخطط الترقية.",
"ماذا يتغير مع DDR5؟","تنقل DDR5 بيانات أكثر في الثانية وتحسن الكفاءة على المنصات الحديثة. قد يكون الفرق في الألعاب محدوداً مقابل السعر، ويظهر بوضوح أكبر في ترجمة البرامج وتشغيل الذكاء الاصطناعي محلياً والمهام الثقيلة.","تظل DDR4 مناسبة لمنصة AM4 ولوحات إنتل المصممة لها. عند الانتقال إلى منصة أحدث قد تحتاج إلى استبدال الذاكرة أيضاً.",
"قاعدة عملية","لجهاز AM5 جديد أو لوحة إنتل حديثة بمنافذ DDR5، اختر DDR5. لجهاز AM4 الحالي قد تكون ذاكرة DDR4 أسرع ومتوافقة ترقية مناسبة.","غالباً يسهل تشغيل شريحتين متطابقتين أكثر من أربع. وتمنح سعة 32 غيغابايت مساحة مريحة للألعاب الحديثة وبرامج التصميم.",
"لا تخلط DDR4 مع DDR5.","راجع قائمة الذاكرة التي اختبرتها الشركة للوحة وتسمى QVL.","فعّل EXPO أو XMP إن كان مدعوماً ثم اختبر الاستقرار."
]],
"ia-locale-vram":[[
"How much graphics memory does a local AI model need?","AI","Estimate how much video memory you need to run open models on your PC.",
"Start with video memory (VRAM)","A 7–8 billion parameter model compressed to 4 bits usually fits in 6–8 GB of graphics memory. Models with 13–14 billion parameters often need 10–12 GB, and 30–34 billion may need 20–24 GB.","Leave extra space. Longer conversations, the memory used to keep track of earlier words (KV cache) and the software running the model all affect usage.",
"When the PC uses ordinary memory","A model that exceeds graphics memory can sometimes run partly in system RAM, which can slow it down substantially. For interactive use, a smaller model that fits completely often responds faster.","Cards with 16 GB offer room for experiments. Training a model locally places even greater demands on memory capacity and transfer speed than running it.",
"8 GB can handle compressed 7B models with short conversations.","12–16 GB allows 13B models and longer conversations.","24 GB or more gives room for 30B models and larger experiments.","Requirements vary by model format and software."
],[
"كم تحتاج من ذاكرة الرسوم لتشغيل الذكاء الاصطناعي محلياً؟","الذكاء الاصطناعي","تقدير مساحة ذاكرة الفيديو اللازمة لتشغيل نماذج مفتوحة على حاسوبك.",
"ابدأ بذاكرة بطاقة الرسوم VRAM","عادة يتسع 6 إلى 8 غيغابايت لنموذج من 7 إلى 8 مليارات معامل مضغوط إلى 4 بتات. تحتاج نماذج 13 إلى 14 ملياراً غالباً إلى 10 حتى 12 غيغابايت، ونماذج 30 إلى 34 ملياراً إلى نحو 20 حتى 24 غيغابايت.","اترك مساحة إضافية. يتغير الاستهلاك حسب طول الحوار وذاكرة حفظ سياق الكلمات السابقة المعروفة باسم KV cache وبرنامج التشغيل.",
"عندما يستعين الجهاز بذاكرة النظام","إذا تجاوز حجم النموذج ذاكرة البطاقة فقد يعمل جزء منه في ذاكرة النظام RAM مع انخفاض كبير في السرعة. للحوار المباشر غالباً يستجيب نموذج أصغر يتسع كاملاً في البطاقة بسرعة أكبر.","تمنحك بطاقات 16 غيغابايت مجالاً للتجربة. يتطلب تدريب النماذج محلياً سعة وسرعة نقل أكبر مما يتطلبه تشغيلها.",
"8 غيغابايت تناسب نماذج 7B المضغوطة والمحادثات القصيرة.","12 إلى 16 غيغابايت تناسب نماذج 13B وسياقاً أطول.","24 غيغابايت أو أكثر تتيح تجربة نماذج 30B وتجارب أكبر.","تختلف الأرقام حسب صيغة النموذج وبرنامج التشغيل."
]]
};
export function guidesFor(locale:string):Guide[]{
 if(locale==="fr")return GUIDES;
 return GUIDES.map(g=>{
 const lines=translations[g.slug][locale==="ar"?1:0];let index=0;
 const get=()=>lines[index++];
 const guide={...g,title:get(),category:get(),excerpt:get(),sections:g.sections.map(s=>({heading:get(),body:s.body.map(get),bullets:s.bullets?.map(get)}))};
 if(index!==lines.length)throw Error("Missing guide text "+g.slug);
 return guide;
 });
}
