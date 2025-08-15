let currentPassword = '';
let correctAnswers = 0;
let totalAttempts = 0;
let actualStrength = '';

const testPasswords = [
    { password: '123456', strength: 'weak' },
    { password: 'password', strength: 'weak' },
    { password: 'MyPassword123', strength: 'medium' },
    { password: 'P@ssw0rd!', strength: 'medium' },
    { password: 'Tr0ub4dor&3', strength: 'strong' },
    { password: 'My$ecur3P@ssw0rd2024!', strength: 'strong' },
    { password: 'admin', strength: 'weak' },
    { password: 'Welcome123', strength: 'medium' },
    { password: 'qwerty', strength: 'weak' },
    { password: 'X9#mK$2pL@nB4wR!', strength: 'strong' }
];

function startTest() {
    document.getElementById('welcomeScreen').classList.add('hidden');
    document.getElementById('testScreen').classList.remove('hidden');
    nextTest();
}

function nextTest() {
    // اختيار كلمة مرور عشوائية
    const randomPassword = testPasswords[Math.floor(Math.random() * testPasswords.length)];
    currentPassword = randomPassword.password;
    actualStrength = randomPassword.strength;
    
    // إعادة تعيين الواجهة
    document.getElementById('passwordInput').value = currentPassword;
    document.getElementById('resultSection').classList.add('hidden');
    document.getElementById('explanationSection').classList.add('hidden');
    document.getElementById('actionsSection').classList.remove('hidden');
    
    // تحليل كلمة المرور
    analyzePassword();
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('passwordInput');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.className = 'fas fa-eye-slash';
    } else {
        passwordInput.type = 'password';
        eyeIcon.className = 'fas fa-eye';
    }
}

function analyzePassword() {
    const password = document.getElementById('passwordInput').value || currentPassword;
    
    if (!password) {
        document.getElementById('strengthDisplay').classList.add('hidden');
        document.getElementById('actionsSection').classList.add('hidden');
        return;
    }

    const analysis = calculatePasswordStrength(password);
    displayStrengthAnalysis(analysis);
    document.getElementById('strengthDisplay').classList.remove('hidden');
    document.getElementById('actionsSection').classList.remove('hidden');
}

function calculatePasswordStrength(password) {
    let score = 0;
    let criteria = [];

    // طول كلمة المرور
    if (password.length >= 12) {
        score += 25;
        criteria.push({ text: 'طول كافٍ (12+ حرف)', valid: true });
    } else if (password.length >= 8) {
        score += 15;
        criteria.push({ text: 'طول متوسط (8+ حرف)', valid: true });
    } else {
        criteria.push({ text: 'طول قصير (أقل من 8 أحرف)', valid: false });
    }

    // أحرف صغيرة
    if (/[a-z]/.test(password)) {
        score += 15;
        criteria.push({ text: 'تحتوي على أحرف صغيرة', valid: true });
    } else {
        criteria.push({ text: 'لا تحتوي على أحرف صغيرة', valid: false });
    }

    // أحرف كبيرة
    if (/[A-Z]/.test(password)) {
        score += 15;
        criteria.push({ text: 'تحتوي على أحرف كبيرة', valid: true });
    } else {
        criteria.push({ text: 'لا تحتوي على أحرف كبيرة', valid: false });
    }

    // أرقام
    if (/\d/.test(password)) {
        score += 15;
        criteria.push({ text: 'تحتوي على أرقام', valid: true });
    } else {
        criteria.push({ text: 'لا تحتوي على أرقام', valid: false });
    }

    // رموز خاصة
    if (/[^a-zA-Z0-9]/.test(password)) {
        score += 20;
        criteria.push({ text: 'تحتوي على رموز خاصة', valid: true });
    } else {
        criteria.push({ text: 'لا تحتوي على رموز خاصة', valid: false });
    }

    // أنماط شائعة
    const commonPatterns = ['123', 'abc', 'password', 'admin', 'qwerty'];
    const hasCommonPattern = commonPatterns.some(pattern => 
        password.toLowerCase().includes(pattern)
    );
    
    if (!hasCommonPattern) {
        score += 10;
        criteria.push({ text: 'خالية من الأنماط الشائعة', valid: true });
    } else {
        score -= 10;
        criteria.push({ text: 'تحتوي على أنماط شائعة', valid: false });
    }

    // تحديد المستوى
    let level, color, hackTime;
    if (score <= 30) {
        level = 'weak';
        color = '#dc3545';
        hackTime = 'دقائق';
    } else if (score <= 70) {
        level = 'medium';
        color = '#ffc107';
        hackTime = 'ساعات إلى أيام';
    } else {
        level = 'strong';
        color = '#28a745';
        hackTime = 'سنوات';
    }

    return {
        score: Math.max(0, Math.min(100, score)),
        level,
        color,
        hackTime,
        criteria
    };
}

function displayStrengthAnalysis(analysis) {
    const strengthText = document.getElementById('strengthText');
    const strengthFill = document.getElementById('strengthFill');
    const strengthPercent = document.getElementById('strengthPercent');
    const strengthIcon = document.getElementById('strengthIcon');
    const hackTime = document.getElementById('hackTime');

    let levelText;
    switch(analysis.level) {
        case 'weak': levelText = 'ضعيفة'; break;
        case 'medium': levelText = 'متوسطة'; break;
        case 'strong': levelText = 'قوية'; break;
    }

    strengthText.textContent = levelText;
    strengthText.style.color = analysis.color;
    strengthFill.style.width = analysis.score + '%';
    strengthFill.style.background = analysis.color;
    strengthPercent.textContent = analysis.score + '%';
    hackTime.textContent = analysis.hackTime;

    // تحديث الأيقونة
    strengthIcon.className = analysis.level === 'strong' ? 'fas fa-shield-alt' : 
                           analysis.level === 'medium' ? 'fas fa-exclamation-triangle' : 'fas fa-times-circle';
    strengthIcon.style.color = analysis.color;
}

function handleAnswer(userAnswer) {
    totalAttempts++;
    const isCorrect = userAnswer === actualStrength;
    
    if (isCorrect) {
        correctAnswers++;
    }

    updateStats();
    showResult(isCorrect, userAnswer);
    document.getElementById('actionsSection').classList.add('hidden');
}

function updateStats() {
    document.getElementById('correctDisplay').textContent = correctAnswers;
    document.getElementById('attemptsDisplay').textContent = totalAttempts;
    const percentage = totalAttempts > 0 ? Math.round((correctAnswers / totalAttempts) * 100) : 0;
    document.getElementById('percentageDisplay').textContent = percentage + '%';
}

function showResult(isCorrect, userAnswer) {
    const resultSection = document.getElementById('resultSection');
    const resultTitle = document.getElementById('resultTitle');
    const resultInfo = document.getElementById('resultInfo');

    resultSection.classList.remove('hidden');

    if (isCorrect) {
        resultTitle.innerHTML = '<i class="fas fa-check-circle"></i> إجابة صحيحة!';
        resultTitle.style.color = '#28a745'; // لون أخضر
    } else {
        resultTitle.innerHTML = '<i class="fas fa-times-circle"></i> إجابة خاطئة';
        resultTitle.style.color = '#dc3545'; // لون أحمر
    }
    
    resultInfo.textContent = isCorrect ? 'أحسنت! لقد قيمت قوة كلمة المرور بشكل صحيح.' : 
        `الإجابة الصحيحة هي: ${actualStrength === 'weak' ? 'ضعيفة' : actualStrength === 'medium' ? 'متوسطة' : 'قوية'}. تعلم من هذا الخطأ!`;
}

function toggleExplanation() {
    const explanationSection = document.getElementById('explanationSection');
    const explanationToggle = document.getElementById('explanationToggle');
    
    if (explanationSection.classList.contains('hidden')) {
        explanationSection.classList.remove('hidden');
        explanationToggle.textContent = 'إخفاء التفسير';
        showDetailedExplanation();
    } else {
        explanationSection.classList.add('hidden');
        explanationToggle.textContent = 'عرض التفسير';
    }
}

function showDetailedExplanation() {
    const analysis = calculatePasswordStrength(currentPassword);
    const explanationText = document.getElementById('explanationText');
    const criteriaList = document.getElementById('criteriaList');

    explanationText.textContent = `تم تحليل كلمة المرور "${currentPassword}" وحصلت على نقاط ${analysis.score} من 100. `;
    
    switch(analysis.level) {
        case 'weak':
            explanationText.textContent += 'هذه كلمة مرور ضعيفة ويمكن كسرها بسهولة.';
            break;
        case 'medium':
            explanationText.textContent += 'هذه كلمة مرور متوسطة القوة وتحتاج لتحسينات.';
            break;
        case 'strong':
            explanationText.textContent += 'هذه كلمة مرور قوية وآمنة.';
            break;
    }

    criteriaList.innerHTML = '';
    analysis.criteria.forEach(criterion => {
        const div = document.createElement('div');
        div.className = `criteria-item ${criterion.valid ? 'valid' : 'invalid'}`;
        div.innerHTML = `
            <i class="criteria-icon fas ${criterion.valid ? 'fa-check-circle' : 'fa-times-circle'}"></i>
            <span>${criterion.text}</span>
        `;
        criteriaList.appendChild(div);
    });
}

// بدء التطبيق
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
});