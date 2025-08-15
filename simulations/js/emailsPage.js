        const emailDatabase = [
            {
                id: 1,
                isPhishing: true,
                from: 'security@amazom.com',
                subject: 'عاجل: تم تعليق حسابك - تحقق فوراً!',
                body: `عزيزي العميل،

تم اكتشاف نشاط مشبوه على حسابك في Amazon.

انقر على الرابط أدناه خلال 24 ساعة لتجنب إغلاق الحساب:
https://amazon-security-check.tk/verify-account

فريق الأمان - أمازون`,
                redFlags: [
                    'خطأ إملائي في النطاق: amazom.com بدلاً من amazon.com',
                    'طلب عاجل ومخيف',
                    'رابط مشبوه (.tk domain)',
                    'عدم ذكر اسم العميل'
                ],
                explanation: 'هذا إيميل مزيف (phishing) لأن النطاق خاطئ والرابط مشبوه'
            },
            {
                id: 2,
                isPhishing: false,
                from: 'no-reply@paypal.com',
                subject: 'إيصال عملية الشراء #PP-2024-001234',
                body: `مرحباً أحمد محمد،

شكراً لاستخدامك PayPal. تفاصيل العملية:

- المبلغ: $29.99
- التاجر: Microsoft Store
- التاريخ: 15 يناير 2024

يمكنك مراجعة التفاصيل في حسابك.

فريق PayPal`,
                redFlags: [],
                explanation: 'هذا إيميل حقيقي لأن النطاق صحيح ويحتوي على تفاصيل محددة'
            },
            {
                id: 3,
                isPhishing: true,
                from: 'support@bank-security.info',
                subject: 'تحديث معلومات البنك الأهلي',
                body: `عميلنا العزيز،

نطلب منك تحديث معلوماتك المصرفية لضمان أمان حسابك.

ادخل على الرابط وادخل:
- رقم البطاقة
- كود الأمان CVV
- الرقم السري

https://nbe-update.org/secure-login

البنك الأهلي المصري`,
                redFlags: [
                    'طلب معلومات حساسة عبر الإيميل',
                    'نطاق مزيف (nbe-update.org)',
                    'طلب CVV والرقم السري',
                    'عدم استخدام النطاق الرسمي للبنك'
                ],
                explanation: 'البنوك الحقيقية لا تطلب معلومات حساسة عبر الإيميل أبداً!'
            },
            {
                id: 4,
                isPhishing: false,
                from: 'notifications@github.com',
                subject: 'New commit pushed to your repository',
                body: `Hi Developer,

A new commit was pushed to your repository 'my-project':

Commit: feat: add new login feature
Author: you@example.com
Time: 2 hours ago

View on GitHub: https://github.com/username/my-project

GitHub Team`,
                redFlags: [],
                explanation: 'إيميل حقيقي من GitHub بمعلومات تقنية محددة ونطاق صحيح'
            },
            {
                id: 5,
                isPhishing: true,
                from: 'lottery@yahoo.com',
                subject: 'مبروك! ربحت مليون دولار في اليانصيب الدولي!',
                body: `تهانينا الحارة!

تم اختيارك للفوز بجائزة قدرها 1,000,000 دولار أمريكي!

لاستلام الجائزة، أرسل المعلومات التالية:
- نسخة من الهوية
- رقم الحساب البنكي
- رقم الهاتف

تواصل معنا خلال 48 ساعة!

اليانصيب الدولي`,
                redFlags: [
                    'عرض مكاسب وهمية',
                    'طلب معلومات شخصية حساسة',
                    'عنوان إيميل عام (yahoo.com)',
                    'ضغط زمني (48 ساعة)',
                    'لم تشارك في أي يانصيب'
                ],
                explanation: 'هذا احتيال كلاسيكي! لا توجد يانصيبات تختارك عشوائياً'
            },
            {
                id: 6,
                isPhishing: true,
                from: 'admin@facebook-security.net',
                subject: 'تم اختراق حسابك على فيسبوك - احم نفسك الآن!',
                body: `تحذير أمني عاجل!

تم اكتشاف محاولة دخول غير مصرح بها لحسابك.

الموقع: روسيا
الوقت: منذ 30 دقيقة

غير كلمة المرور فوراً:
https://facebook-secure-login.net/reset

فريق أمان فيسبوك`,
                redFlags: [
                    'نطاق مزيف: facebook-security.net',
                    'خلق شعور بالذعر والخوف',
                    'رابط مشبوه',
                    'طلب تغيير كلمة المرور عبر رابط خارجي'
                ],
                explanation: 'فيسبوك الحقيقي يستخدم facebook.com فقط!'
            },
            {
                id: 7,
                isPhishing: true,
                from: 'urgent@microsoft-support.tk',
                subject: 'تحذير: فيروس خطير على جهازك!',
                body: `تحذير عاجل من مايكروسوف!

تم اكتشاف 5 فيروسات خطيرة على جهازك:
- Trojan.Win32.Generic
- Malware.Backdoor.Agent
- Spyware.KeyLogger

اتصل فوراً على: 0123456789
أو حمل الأداة من: http://ms-security-fix.tk

فريق دعم مايكروسوف`,
                redFlags: [
                    'نطاق مزيف (.tk)',
                    'خطأ إملائي: مايكروسوف بدلاً من Microsoft',
                    'ادعاءات مخيفة عن فيروسات',
                    'طلب الاتصال برقم مشبوه',
                    'رابط تحميل خطير'
                ],
                explanation: 'Microsoft لا ترسل تحذيرات كهذه عبر الإيميل!'
            },
            {
                id: 8,
                isPhishing: false,
                from: 'orders@amazon.com',
                subject: 'تأكيد الطلب #123-4567890-1234567',
                body: `مرحباً سارة أحمد،

شكراً لطلبك من Amazon.

تفاصيل الطلب:
- المنتج: Apple iPhone 15 Pro
- السعر: 999.00 ريال
- التوصيل المتوقع: 18 يناير 2024
- العنوان: شارع الملك فهد، الرياض

رقم التتبع: 1Z999AA1234567890

فريق Amazon`,
                redFlags: [],
                explanation: 'إيميل حقيقي من Amazon بتفاصيل طلب محددة ونطاق صحيح'
            },
            {
                id: 9,
                isPhishing: true,
                from: 'winner@apple-promo.org',
                subject: 'تهانينا! فزت بـ iPhone 15 Pro مجاناً!',
                body: `عزيزي المستخدم،

تم اختيارك للفوز بـ iPhone 15 Pro في المسابقة السنوية!

للحصول على جائزتك:
1. انقر على الرابط: https://apple-winner.org/claim
2. أدخل معلوماتك الشخصية
3. ادفع رسوم الشحن (50 ريال فقط)

العرض صالح لـ 24 ساعة فقط!

Apple Inc.`,
                redFlags: [
                    'نطاق مزيف (apple-promo.org)',
                    'عرض مجاني مشبوه',
                    'طلب دفع رسوم شحن',
                    'ضغط زمني (24 ساعة)',
                    'لم تشارك في أي مسابقة'
                ],
                explanation: 'Apple لا تقوم بمسابقات عشوائية وتطلب رسوم شحن!'
            },
            {
                id: 10,
                isPhishing: false,
                from: 'security@google.com',
                subject: 'تسجيل دخول جديد لحساب Google',
                body: `مرحباً،

تم تسجيل دخول جديد لحسابك:

الجهاز: iPhone (Safari)
الموقع: الرياض، السعودية
الوقت: 14 يناير 2024، 2:30 مساءً

إذا لم تكن أنت، راجع نشاط الحساب في:
https://myaccount.google.com/security

فريق أمان Google`,
                redFlags: [],
                explanation: 'إشعار أمان حقيقي من Google بمعلومات دقيقة ورابط صحيح'
            }
        ];

        // متغيرات اللعبة
        let currentEmail = null;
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
            loadRandomEmail();
        }

        // تحديث الإحصائيات
        function updateStats() {
            document.getElementById('scoreDisplay').textContent = score;
            document.getElementById('attemptsDisplay').textContent = attempts;
            
            const percentage = attempts > 0 ? Math.round((score / attempts) * 100) : 0;
            document.getElementById('percentageDisplay').textContent = percentage + '%';
        }

        // تحميل إيميل عشوائي
        function loadRandomEmail() {
            const randomIndex = Math.floor(Math.random() * emailDatabase.length);
            currentEmail = emailDatabase[randomIndex];
            
            document.getElementById('emailFrom').textContent = currentEmail.from;
            document.getElementById('emailSubject').textContent = currentEmail.subject;
            document.getElementById('emailBody').textContent = currentEmail.body;
            
            // إخفاء النتيجة وإظهار الأزرار
            document.getElementById('actionsSection').classList.remove('hidden');
            document.getElementById('resultSection').classList.add('hidden');
            document.getElementById('explanationSection').classList.add('hidden');
            showingExplanation = false;
            
            // إعادة تعيين نص زر التفسير
            document.getElementById('explanationToggle').textContent = 'عرض التفسير';
        }

        // معالجة الإجابة
        function handleAnswer(isPhishingGuess) {
            const isCorrect = isPhishingGuess === currentEmail.isPhishing;
            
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
                resultSection.classList.add('result-correct');
                resultTitle.innerHTML = '<i class="fas fa-trophy"></i> إجابة صحيحة!';
            } else {
                resultSection.classList.add('result-wrong');
                resultTitle.innerHTML = '<i class="fas fa-times-circle"></i> إجابة خاطئة!';
            }
            
            resultInfo.textContent = `هذا الإيميل ${currentEmail.isPhishing ? 'مزيف (Phishing)' : 'حقيقي'}`;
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
            document.getElementById('explanationText').textContent = currentEmail.explanation;
            
            const redFlagsSection = document.getElementById('redFlagsSection');
            const redFlagsList = document.getElementById('redFlagsList');
            
            if (currentEmail.redFlags.length > 0) {
                redFlagsSection.classList.remove('hidden');
                redFlagsList.innerHTML = '';
                
                currentEmail.redFlags.forEach(flag => {
                    const li = document.createElement('li');
                    li.innerHTML = `<i class="fas fa-flag"></i> ${flag}`;
                    redFlagsList.appendChild(li);
                });
            } else {
                redFlagsSection.classList.add('hidden');
            }
        }

        // الانتقال للإيميل التالي
        function nextEmail() {
            loadRandomEmail();
        }

        // تحميل إيميل عشوائي عند بدء الصفحة
        window.onload = function() {
            // يتم تحميل إيميل تلقائياً عند بدء اللعبة
        };