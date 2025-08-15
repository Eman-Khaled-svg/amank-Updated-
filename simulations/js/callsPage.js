const callDatabase = [
    {
        id: 1,
        isScam: true,
        callerName: 'البنك الأهلي',
        callerNumber: '+201234567890',
        callerIcon: 'fas fa-university',
        content: `مرحباً، أنا من البنك الأهلي المصري.

تم اكتشاف عمليات مشبوهة على حسابك المصرفي.

لحماية حسابك، نحتاج تأكيد رقم البطاقة والرقم السري فوراً.

إذا لم تتعاون معنا خلال 10 دقائق، سيتم إغلاق حسابك نهائياً!

أعطني رقم البطاقة الآن من فضلك...`,
        redFlags: [
            'طلب معلومات مصرفية حساسة عبر الهاتف',
            'خلق شعور بالذعر والعجلة (10 دقائق)',
            'التهديد بإغلاق الحساب',
            'عدم ذكر تفاصيل شخصية محددة عن العميل',
            'البنوك الحقيقية لا تطلب أرقام سرية عبر الهاتف'
        ],
        explanation: 'هذه مكالمة احتيالية! البنوك الحقيقية لا تطلب أبداً معلومات حساسة عبر الهاتف، ولا تهدد العملاء بهذا الشكل.'
    },
    {
        id: 2,
        isScam: false,
        callerName: 'مستشفى السلام',
        callerNumber: '+20225551234',
        callerIcon: 'fas fa-hospital',
        content: `مرحباً، أنا من مستشفى السلام.

نتصل لتذكيرك بموعد الكشف الطبي المحجوز باسم أحمد محمد.

الموعد غداً الساعة 3 عصراً مع د. سامي في قسم الباطنة.

هل تريد تأكيد الموعد أم تغييره؟

يمكنك أيضاً الاتصال بنا على الرقم الرسمي للمستشفى للتأكيد.`,
        redFlags: [],
        explanation: 'مكالمة حقيقية من مستشفى معروف، تحتوي على تفاصيل محددة عن الموعد، ولا تطلب معلومات حساسة.'
    },
    {
        id: 3,
        isScam: true,
        callerName: 'مكتب المحاماة الدولي',
        callerNumber: '+971501234567',
        callerIcon: 'fas fa-gavel',
        content: `تحياتي، أنا محامي من دبي.

لديك إرث كبير من قريب متوفى في الإمارات!

المبلغ حوالي 2 مليون درهم، ولكن نحتاج رسوم إجراءات قانونية.

أرسل 5000 جنيه فقط لإتمام الإجراءات وستحصل على الإرث كاملاً.

هذا العرض صالح لأسبوع واحد فقط!

أعطني تفاصيل الحساب البنكي لنرسل لك التعليمات...`,
        redFlags: [
            'عرض إرث وهمي من شخص غير معروف',
            'طلب دفع رسوم مقدماً',
            'ضغط زمني (أسبوع واحد)',
            'طلب تفاصيل حساب بنكي',
            'مكالمة دولية من رقم مشبوه',
            'وعود بمبالغ ضخمة مقابل مبلغ صغير'
        ],
        explanation: 'احتيال كلاسيكي! لا يوجد إرث مجهول، وهذه خدعة شائعة لسرقة الأموال.'
    },
    {
        id: 4,
        isScam: false,
        callerName: 'شركة أورانج',
        callerNumber: '+201001234567',
        callerIcon: 'fas fa-mobile-alt',
        content: `مرحباً، أنا من خدمة عملاء أورانج.

نتصل لإبلاغك بانتهاء باقتك الشهرية بعد يومين.

باقتك الحالية: 100 جنيه شهرياً.

هل تريد تجديد نفس الباقة أم الترقية لباقة أفضل؟

يمكنك التجديد عبر *100# أو زيارة أقرب فرع.

شكراً لاختيارك أورانج.`,
        redFlags: [],
        explanation: 'مكالمة حقيقية من شركة الاتصالات، تحتوي على معلومات دقيقة عن الباقة ولا تطلب معلومات حساسة.'
    },
    {
        id: 5,
        isScam: true,
        callerName: 'مسابقة الحظ الكبرى',
        callerNumber: '+966501234567',
        callerIcon: 'fas fa-gift',
        content: `مبروك! مبروك! مبروك!

ربحت الجائزة الكبرى في مسابقة الحظ العربية!

الجائزة: سيارة BMW الجديدة + 100 ألف ريال نقداً!

لاستلام الجائزة، ادفع رسوم الشحن والضرائب فقط: 2000 جنيه.

أرسل المبلغ خلال 24 ساعة على ويسترن يونيون.

رقم المرجع: WU123456789

مبروك مرة أخرى!`,
        redFlags: [
            'ادعاء ربح جائزة لم تشارك فيها',
            'طلب دفع رسوم لاستلام الجائزة',
            'ضغط زمني (24 ساعة)',
            'طلب التحويل عبر ويسترن يونيون',
            'تكرار كلمة "مبروك" لخلق الإثارة',
            'عدم ذكر تفاصيل دقيقة عن المسابقة'
        ],
        explanation: 'احتيال واضح! المسابقات الحقيقية لا تطلب رسوم لاستلام الجوائز.'
    },
    {
        id: 6,
        isScam: false,
        callerName: 'مدرسة النور',
        callerNumber: '+20224567890',
        callerIcon: 'fas fa-school',
        content: `السلام عليكم، أنا مديرة مدرسة النور.

نتصل لإبلاغكم أن ابنتكم سارة تشعر بتعب ودرجة حرارة مرتفعة.

هي الآن في الإسعافات الأولية بالمدرسة.

هل يمكنكم الحضور لاصطحابها للمنزل؟

أو تفضلون نستدعي سيارة إسعاف؟

رقم هاتف المدرسة: 02-24567890 للتأكيد.`,
        redFlags: [],
        explanation: 'مكالمة حقيقية من مدرسة، تتعامل مع موقف طبيعي ولا تطلب أي معلومات مالية.'
    },
    {
        id: 7,
        isScam: true,
        callerName: 'شرطة الإنترنت',
        callerNumber: '+201987654321',
        callerIcon: 'fas fa-shield-alt',
        content: `أنا ضابط من شرطة الإنترنت المصرية.

تم اكتشاف أنشطة إجرامية من جهازك الكمبيوتر.

تم إرسال فيروسات وتهديدات إرهابية من عنوان IP الخاص بك!

لتجنب السجن، ادفع غرامة فورية 5000 جنيه.

أرسل المبلغ على فودافون كاش: 01234567890

لديك ساعة واحدة فقط قبل صدور مذكرة اعتقال!

لا تخبر أحد عن هذه المكالمة، هذا أمر سري!`,
        redFlags: [
            'ادعاء كونه من الشرطة دون إثبات',
            'اتهامات جنائية وهمية',
            'طلب دفع غرامة عبر الهاتف',
            'تهديد بالاعتقال والسجن',
            'ضغط زمني شديد (ساعة واحدة)',
            'طلب عدم إخبار أحد (السرية)',
            'استخدام مصطلحات تقنية لإثارة الخوف'
        ],
        explanation: 'احتيال خطير! الشرطة الحقيقية لا تتصل لطلب غرامات عبر الهاتف، وتتبع إجراءات رسمية.'
    },
    {
        id: 8,
        isScam: false,
        callerName: 'شركة الكهرباء',
        callerNumber: '+20226781234',
        callerIcon: 'fas fa-bolt',
        content: `مرحباً، أنا من شركة شمال القاهرة لتوزيع الكهرباء.

نتصل لإبلاغكم بضرورة قراءة العداد الشهرية.

رقم العداد: 123456789

القراءة السابقة: 1500 كيلو وات

موعد القراءة: خلال الأسبوع القادم.

يمكنكم أيضاً إرسال القراءة عبر الموقع الإلكتروني الرسمي.

شكراً لتعاونكم.`,
        redFlags: [],
        explanation: 'مكالمة حقيقية من شركة الكهرباء لموضوع خدمي عادي، تحتوي على تفاصيل دقيقة.'
    },
    {
        id: 9,
        isScam: true,
        callerName: 'فني صيانة مايكروسوف',
        callerNumber: '+18001234567',
        callerIcon: 'fas fa-tools',
        content: `مرحباً، أنا فني من شركة مايكروسوف.

جهاز الكمبيوتر الخاص بك مصاب بفيروسات خطيرة!

أرى الآن 25 فيروس نشط على جهازك.

للإصلاح، حمّل برنامج TeamViewer وأعطني رقم الاتصال.

سأتحكم في جهازك وأنظفه مجاناً.

بعدها ستحتاج شراء برنامج الحماية بـ 200 دولار.

لا تغلق الجهاز وإلا ستفقد كل ملفاتك!`,
        redFlags: [
            'ادعاء رؤية الفيروسات عن بُعد',
            'طلب تحميل برامج تحكم عن بُعد',
            'طلب شراء برامج حماية',
            'خلق شعور بالذعر',
            'مكالمة دولية غير مطلوبة',
            'Microsoft لا تتصل بالعملاء بهذا الشكل'
        ],
        explanation: 'احتيال تقني شائع! مايكروسوف لا تتصل بالعملاء عشوائياً، ولا يمكن رؤية الفيروسات عن بُعد.'
    },
    {
        id: 10,
        isScam: false,
        callerName: 'عيادة د. أحمد الطبية',
        callerNumber: '+20223334567',
        callerIcon: 'fas fa-user-md',
        content: `مرحباً، أنا من عيادة د. أحمد للأسنان.

نتصل لتأكيد موعدكم يوم الأحد الساعة 6 مساءً.

الموعد لتركيب التقويم لابنكم محمد.

إذا احتجتم تغيير الموعد، يرجى الاتصال قبل 24 ساعة.

رقم العيادة: 02-23334567

شكراً لثقتكم في عيادتنا.`,
        redFlags: [],
        explanation: 'مكالمة حقيقية من عيادة طبية لتأكيد موعد، تحتوي على تفاصيل محددة ولا تطلب معلومات مالية.'
    }
];

// متغيرات اللعبة
let currentCall = null;
let score = 0;
let attempts = 0;
let showingExplanation = false;

// بدء اللعبة
function startGame() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    
    score = 0;
    attempts = 0;
    showingExplanation = false;
    
    updateStats();
    loadRandomCall();
}

// تحديث الإحصائيات
function updateStats() {
    document.getElementById('scoreDisplay').textContent = score;
    document.getElementById('attemptsDisplay').textContent = attempts;
    
    const percentage = attempts > 0 ? Math.round((score / attempts) * 100) : 0;
    document.getElementById('percentageDisplay').textContent = percentage + '%';
}

// تحميل مكالمة عشوائية
function loadRandomCall() {
    const randomIndex = Math.floor(Math.random() * callDatabase.length);
    currentCall = callDatabase[randomIndex];
    
    document.getElementById('callerName').textContent = currentCall.callerName;
    document.getElementById('callerNumber').textContent = currentCall.callerNumber;
    document.getElementById('callContent').textContent = currentCall.content;
    document.getElementById('callerIcon').className = currentCall.callerIcon;
    
    // إخفاء النتيجة وإظهار الأزرار
    document.getElementById('actionsSection').classList.remove('hidden');
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('explanationSection').classList.add('hidden');
    showingExplanation = false;
    
    // إعادة تعيين نص زر التفسير
    document.getElementById('explanationToggle').textContent = 'عرض التفسير';
}

// معالجة الإجابة
function handleAnswer(isScamGuess) {
    const isCorrect = isScamGuess === currentCall.isScam;
    
    if (isCorrect) {
        score++;
        document.getElementById('scoreDisplay').classList.add('score-highlight');
        setTimeout(() => {
            document.getElementById('scoreDisplay').classList.remove('score-highlight');
        }, 2000);
    }
    
    attempts++;
    updateStats();
    showResult(isCorrect);
}

// عرض النتيجة
function showResult(isCorrect) {
    document.getElementById('actionsSection').classList.add('hidden');
    
    const resultSection = document.getElementById('resultSection');
    const resultTitle = document.getElementById('resultTitle');
    const resultInfo = document.getElementById('resultInfo');
    
    resultSection.classList.remove('hidden', 'result-correct', 'result-wrong');
    
    if (isCorrect) {
        resultTitle.innerHTML = '<i class="fas fa-trophy"></i> إجابة صحيحة!';
        resultTitle.style.color = '#28a745'; // لون أخضر للنجاح
    } else {
        resultTitle.innerHTML = '<i class="fas fa-times-circle"></i> إجابة خاطئة!';
        resultTitle.style.color = '#dc3545'; // لون أحمر للفشل
    }
    
    resultInfo.textContent = `هذه المكالمة ${currentCall.isScam ? 'احتيالية مزيفة' : 'حقيقية'}`;
}

// تبديل عرض التفسير
function toggleExplanation() {
    const explanationSection = document.getElementById('explanationSection');
    const explanationToggle = document.getElementById('explanationToggle');
    
    if (showingExplanation) {
        explanationSection.classList.add('hidden');
        explanationToggle.textContent = 'عرض التفسير';
        showingExplanation = false;
    } else {
        showExplanation();
        explanationSection.classList.remove('hidden');
        explanationToggle.textContent = 'إخفاء التفسير';
        showingExplanation = true;
    }
}

// عرض التفسير
function showExplanation() {
    document.getElementById('explanationText').textContent = currentCall.explanation;
    
    const redFlagsSection = document.getElementById('redFlagsSection');
    const redFlagsList = document.getElementById('redFlagsList');
    
    if (currentCall.redFlags.length > 0) {
        redFlagsSection.classList.remove('hidden');
        redFlagsList.innerHTML = '';
        
        currentCall.redFlags.forEach(flag => {
            const li = document.createElement('li');
            li.innerHTML = `<i class="fas fa-flag"></i> ${flag}`;
            redFlagsList.appendChild(li);
        });
    } else {
        redFlagsSection.classList.add('hidden');
    }
}

// الانتقال للمكالمة التالية
function nextCall() {
    loadRandomCall();
}