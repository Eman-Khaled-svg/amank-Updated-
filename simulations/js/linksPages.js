let currentLink = null;
let correctAnswers = 0;
let totalAttempts = 0;

const testLinks = [
    // Suspicious Links
    {
        url: "http://paypaI-security.com/verify-account",
        type: "suspicious",
        context: "رسالة إيميل تطلب منك تأكيد حسابك في PayPal",
        redFlags: [
            "استخدام حرف I بدلاً من l في PayPal", 
            "عدم استخدام HTTPS",
            "نطاق مشبوه غير رسمي",
            "طلب تأكيد الحساب عبر رابط"
        ],
        explanation: "هذا رابط مزيف يحاول تقليد موقع PayPal الحقيقي. لاحظ الخطأ الإملائي في اسم النطاق واستخدام HTTP بدلاً من HTTPS."
    },
    {
        url: "https://bit.ly/3x9K2mP",
        type: "suspicious", 
        context: "رابط مختصر تم إرساله في رسالة نصية يدعي أنك ربحت جائزة",
        redFlags: [
            "رابط مختصر يخفي الوجهة الحقيقية",
            "ادعاء ربح جائزة غير متوقعة",
            "إرسال عبر رسالة نصية من رقم غير معروف"
        ],
        explanation: "الروابط المختصرة مشبوهة لأنها تخفي الوجهة الحقيقية، خاصة في سياق الجوائز الوهمية."
    },
    {
        url: "https://microsoft-support-team.net/windows-security-alert",
        type: "suspicious",
        context: "نافذة منبثقة تظهر أثناء تصفح الإنترنت تدعي وجود فيروس",
        redFlags: [
            "نطاق مزيف يحاكي Microsoft",
            "ادعاء وجود تهديد أمني فوري",
            "نافذة منبثقة غير مرغوب فيها",
            "استخدام كلمات مخيفة مثل 'alert'"
        ],
        explanation: "Microsoft الحقيقية تستخدم نطاق microsoft.com فقط. هذا موقع مزيف يحاول إخافتك."
    },
    {
        url: "http://secure-banking-update.online/login",
        type: "suspicious",
        context: "إيميل من 'البنك' يطلب تحديث معلومات الحساب",
        redFlags: [
            "نطاق عام (.online) بدلاً من نطاق البنك الرسمي",
            "عدم استخدام HTTPS",
            "طلب تحديث معلومات حساسة",
            "اسم نطاق عام غير محدد"
        ],
        explanation: "البنوك الحقيقية تستخدم نطاقاتها الرسمية وتطبق HTTPS دائماً لحماية البيانات المصرفية."
    },
    {
        url: "https://amazone-customer-service.com/suspended-account",
        type: "suspicious",
        context: "إيميل يدعي أن حسابك في Amazon معلق ويتطلب تأكيد فوري",
        redFlags: [
            "خطأ إملائي في Amazon (amazone)",
            "ادعاء تعليق الحساب لإثارة الذعر",
            "نطاق مزيف",
            "طلب إجراء فوري"
        ],
        explanation: "Amazon الحقيقية تستخدم amazon.com فقط. الخطأ الإملائي علامة واضحة على المحتال."
    },
    {
        url: "http://your-bank-security-dept.tk/urgent-verification",
        type: "suspicious",
        context: "رسالة نصية تدعي أنها من قسم الأمن في البنك وتتطلب تحققاً عاجلاً",
        redFlags: [
            "استخدام نطاق .tk المجاني",
            "عدم استخدام HTTPS",
            "اسم نطاق عام وغامض",
            "استخدام كلمة 'urgent' لإثارة الذعر",
            "طلب تحقق عبر رسالة نصية"
        ],
        explanation: "البنوك لا تستخدم النطاقات المجانية مثل .tk ولا تطلب معلومات حساسة عبر الرسائل النصية."
    },
    // Safe Links
    {
        url: "https://github.com/microsoft/vscode",
        type: "safe",
        context: "رابط تم مشاركته في منتدى تطوير البرمجيات",
        explanation: "هذا رابط آمن لمشروع Visual Studio Code الرسمي على GitHub. النطاق موثوق ويستخدم HTTPS."
    },
    {
        url: "https://www.amazon.com/dp/B08N5WRWNW",
        type: "safe",
        context: "رابط منتج على Amazon تم إرساله من صديق",
        explanation: "هذا رابط آمن لمنتج على موقع Amazon الرسمي. النطاق صحيح ويستخدم HTTPS."
    },
    {
        url: "https://support.google.com/accounts/answer/185833",
        type: "safe",
        context: "رابط مساعدة Google لحماية الحساب",
        explanation: "هذا رابط آمن لصفحة الدعم الرسمية من Google. النطاق موثوق ومعروف."
    },
    {
        url: "https://www.bbc.com/news/technology-59876543",
        type: "safe",
        context: "رابط خبر تقني من موقع BBC",
        explanation: "هذا رابط آمن لموقع BBC الإخباري الموثوق. النطاق معروف ويستخدم HTTPS."
    },
    {
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        type: "safe",
        context: "رابط توثيق JavaScript من MDN",
        explanation: "هذا رابط آمن لموقع Mozilla Developer Network، وهو مصدر موثوق لتوثيق تقنيات الويب."
    },
    {
        url: "https://www.netflix.com/browse",
        type: "safe",
        context: "رابط للصفحة الرئيسية لـ Netflix",
        explanation: "هذا رابط آمن للموقع الرسمي لـ Netflix. النطاق معروف ويستخدم HTTPS بشكل صحيح."
    }
];

function startTest() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('testScreen').classList.remove('hidden');
    loadNewLink();
}

function loadNewLink() {
    // إخفاء النتائج السابقة
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('explanationSection').classList.add('hidden');
    document.getElementById('actionsSection').classList.remove('hidden');
    
    // اختيار رابط جديد عشوائياً
    currentLink = testLinks[Math.floor(Math.random() * testLinks.length)];
    
    // عرض الرابط والسياق
    document.getElementById('linkDisplay').textContent = currentLink.url;
    document.getElementById('contextText').textContent = currentLink.context;
    
    // تنظيف التنسيق السابق
    const linkDisplay = document.getElementById('linkDisplay');
    linkDisplay.className = 'link-display';
    
    // إعادة تعيين زر التفسير
    document.getElementById('explanationToggle').textContent = 'عرض التفسير';
}

function handleAnswer(userAnswer) {
    totalAttempts++;
    let isCorrect = userAnswer === currentLink.type;
    if (isCorrect) {
        correctAnswers++;
    }
    
    // تحديث الإحصائيات
    updateStats();
    
    // إخفاء أزرار الإجابة
    document.getElementById('actionsSection').classList.add('hidden');
    
    // عرض النتيجة
    showResult(isCorrect, userAnswer);
    
    // تطبيق التنسيق على الرابط
    const linkDisplay = document.getElementById('linkDisplay');
    if (currentLink.type === 'suspicious') {
        linkDisplay.classList.add('suspicious');
    } else {
        linkDisplay.classList.add('safe');
    }
}

function showResult(isCorrect, userAnswer) {
    const resultSection = document.getElementById('resultSection');
    const resultTitle = document.getElementById('resultTitle');
    const resultInfo = document.getElementById('resultInfo');
    
    resultSection.classList.remove('hidden');
    
    if (isCorrect) {
        if (userAnswer === 'safe') {
            resultTitle.innerHTML = '<i class="fas fa-check-circle"></i> <span class="success-message">ممتاز! إجابة صحيحة</span>';
            resultTitle.style.color = '#28a745';
            resultInfo.textContent = 'أحسنت! هذا الرابط آمن بالفعل ويمكن الثقة به.';
        } else {
            resultTitle.innerHTML = '<i class="fas fa-exclamation-triangle"></i> <span class="success-message">ممتاز! لقد اكتشفت الخطر</span>';
            resultTitle.style.color = '#ffc107';
            resultInfo.textContent = 'أحسنت! هذا الرابط مشبوه ومن الجيد أنك لم تثق به.';
        }
    } else {
        if (userAnswer === 'safe') {
            resultTitle.innerHTML = '<i class="fas fa-times-circle"></i> <span class="error-message">خطأ! هذا الرابط مشبوه</span>';
            resultTitle.style.color = '#dc3545';
            resultInfo.textContent = 'احذر! هذا الرابط خطير ولا يجب الثقة به. راجع العلامات التحذيرية أدناه.';
        } else {
            resultTitle.innerHTML = '<i class="fas fa-times-circle"></i> <span class="error-message">خطأ! هذا الرابط آمن</span>';
            resultTitle.style.color = '#dc3545';
            resultInfo.textContent = 'لا بأس، هذا الرابط آمن في الواقع. تعلم من الأمثلة لتحسين قدرتك على التمييز.';
        }
    }
}

function updateStats() {
    document.getElementById('correctDisplay').textContent = correctAnswers;
    document.getElementById('attemptsDisplay').textContent = totalAttempts;
    const percentage = totalAttempts > 0 ? Math.round((correctAnswers / totalAttempts) * 100) : 0;
    document.getElementById('percentageDisplay').textContent = percentage + '%';
}

function toggleExplanation() {
    const explanationSection = document.getElementById('explanationSection');
    const explanationToggle = document.getElementById('explanationToggle');
    const redFlagsSection = document.getElementById('redFlagsSection');
    const redFlagsList = document.getElementById('redFlagsList');
    
    if (explanationSection.classList.contains('hidden')) {
        // عرض التفسير
        explanationSection.classList.remove('hidden');
        explanationToggle.textContent = 'إخفاء التفسير';
        
        // إضافة التفسير
        document.getElementById('explanationText').textContent = currentLink.explanation;
        
        // إضافة العلامات الحمراء إذا كان الرابط مشبوهاً
        if (currentLink.type === 'suspicious' && currentLink.redFlags) {
            redFlagsSection.classList.remove('hidden');
            redFlagsList.innerHTML = '';
            currentLink.redFlags.forEach(flag => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${flag}`;
                redFlagsList.appendChild(li);
            });
        } else {
            redFlagsSection.classList.add('hidden');
        }
    } else {
        // إخفاء التفسير
        explanationSection.classList.add('hidden');
        explanationToggle.textContent = 'عرض التفسير';
    }
}

function nextTest() {
    loadNewLink();
}

// تحميل رابط جديد عند بدء التشغيل
document.addEventListener('DOMContentLoaded', function() {
    // التأكد من أن الشاشة الترحيبية مرئية
    document.getElementById('welcomeScreen').classList.remove('hidden');
    document.getElementById('testScreen').classList.add('hidden');
});

// إضافة تأثيرات تفاعلية للأزرار
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// إضافة اختصارات لوحة المفاتيح
document.addEventListener('keydown', function(event) {
    if (document.getElementById('testScreen').classList.contains('hidden')) {
        return; // لا تفعل شيئاً إذا لم نكن في شاشة الاختبار
    }
    
    if (!document.getElementById('actionsSection').classList.contains('hidden')) {
        // إذا كانت أزرار الإجابة مرئية
        if (event.key === '1' || event.key.toLowerCase() === 's') {
            handleAnswer('safe');
        } else if (event.key === '2' || event.key.toLowerCase() === 'd') {
            handleAnswer('suspicious');
        }
    } else if (!document.getElementById('resultSection').classList.contains('hidden')) {
        // إذا كانت النتائج مرئية
        if (event.key === 'Enter' || event.key === ' ') {
            nextTest();
        } else if (event.key.toLowerCase() === 'e') {
            toggleExplanation();
        }
    }
});

// إضافة معلومات اختصارات لوحة المفاتيح
function showKeyboardShortcuts() {
    alert('اختصارات لوحة المفاتيح:\n\n' +
          'أثناء الاختبار:\n' +
          '1 أو S - آمن\n' +
          '2 أو D - مشبوه\n\n' +
          'بعد الإجابة:\n' +
          'Enter أو Space - رابط جديد\n' +
          'E - عرض/إخفاء التفسير');
}

// إضافة نصائح إضافية
const additionalTips = [
    'تحقق من وجود شهادة SSL (القفل الأخضر) في شريط العنوان',
    'احذر من الروابط التي تحتوي على أرقام غريبة بدلاً من الأحرف',
    'لا تثق في الروابط المرسلة من أرقام أو عناوين إيميل غير معروفة',
    'استخدم خدمات فحص الروابط المجانية مثل VirusTotal عند الشك',
    'تأكد من صحة كتابة أسماء المواقع المشهورة',
    'احذر من الروابط التي تطلب معلومات شخصية فور النقر عليها'
];

// عرض نصيحة عشوائية
function showRandomTip() {
    const randomTip = additionalTips[Math.floor(Math.random() * additionalTips.length)];
    const tipElement = document.createElement('div');
    tipElement.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #1e3c72, #2a5298);
        color: #ffffff;
        padding: 1rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 300px;
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.5s ease;
    `;
    tipElement.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
            <i class="fas fa-lightbulb"></i>
            <strong>نصيحة أمنية</strong>
        </div>
        <p style="margin: 0; line-height: 1.4; font-size: 0.9rem; color: #f0f0f0;">${randomTip}</p>
        <button onclick="this.parentElement.remove()" style="position: absolute; top: 5px; left: 5px; background: none; border: none; color: #ffffff; cursor: pointer; font-size: 1.2rem;">×</button>
    `;
    
    document.body.appendChild(tipElement);
    
    // تحريك النصيحة للظهور
    setTimeout(() => {
        tipElement.style.transform = 'translateX(0)';
    }, 100);
    
    // إزالة النصيحة تلقائياً بعد 8 ثوان
    setTimeout(() => {
        tipElement.style.transform = 'translateX(100%)';
        setTimeout(() => tipElement.remove(), 500);
    }, 8000);
}

// عرض نصيحة كل 30 ثانية أثناء الاختبار
setInterval(() => {
    if (!document.getElementById('testScreen').classList.contains('hidden')) {
        showRandomTip();
    }
}, 30000);