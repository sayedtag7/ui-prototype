/* --- أضف هذا الكود لبداية ui-prototype/js/script.js --- */

// دالة "ذكية" لجلب المكونات (مثل الهيدر)
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. ابحث عن كل العناصر التي تريد "تضمين" ملف بداخلها
    const includeElements = document.querySelectorAll('[data-include]');
    
    includeElements.forEach(el => {
        const filePath = el.getAttribute('data-include');
        
        fetch(filePath)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok ' + response.statusText);
                }
                return response.text();
            })
            .then(html => {
                el.innerHTML = html; // قم "بزرع" كود الـ HTML
            })
            .catch(error => {
                console.error('Error fetching file:', error);
                el.innerHTML = '<p style="color:red;">Error loading content.</p>';
            });
    });

    // --- كود تسجيل الدخول (الذي كتبناه سابقاً) يأتي هنا ---

    // ابحث عن فورم تسجيل الدخول
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        // ... باقي كود تسجيل الدخول
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault(); 
            // !! تعديل المسار ليعمل من المجلد الرئيسي
            window.location.href = "pages/dashboard.html"; 
        });
    }
});

/* --- ui-prototype/js/script.js --- */

// انتظر حتى يتم تحميل الصفحة بالكامل
document.addEventListener("DOMContentLoaded", function() {

    // ابحث عن فورم تسجيل الدخول
    const loginForm = document.getElementById("login-form");

    if (loginForm) {
        // عند الضغط على زر "submit"
        loginForm.addEventListener("submit", function(event) {
            // امنع الإجراء الافتراضي (إرسال الفورم)
            event.preventDefault(); 
            
            console.log("تم تسجيل الدخول (Simulation)... جاري التوجيه للداشبورد.");

            // الأهم: قم بتوجيه المستخدم إلى صفحة الداشبورد
            // هذا يجعل الـ prototype "يعمل" للفيديو.
            // تأكد من أننا سننشئ ملف dashboard.html في مجلد pages
            window.location.href = "pages/dashboard.html";
        });
    }

    // يمكنك إضافة المزيد من الأكواد هنا لاحقاً
    // (مثل إظهار/إخفاء القوائم، تتبع التقدم، إلخ)

});

/* --- أضف هذا الكود لنهاية ui-prototype/js/script.js --- */

// --- 3. تشغيل صفحة الشات (AI Tutor) ---

const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

// معالجة الضغط على "الاقتراحات السريعة"
document.querySelectorAll('.prompt-chip').forEach(button => {
    button.addEventListener('click', () => {
        const promptText = button.innerText;
        // ضع النص في خانة الإدخال
        chatInput.value = promptText;
        // قم بإرسال الفورم
        chatForm.dispatchEvent(new Event('submit'));
    });
});

if (chatForm) {
    chatForm.addEventListener('submit', function(event) {
        event.preventDefault(); // امنع الإجراء الافتراضي
        
        const userMessage = chatInput.value.trim();
        
        if (userMessage === "") {
            return; // لا ترسل رسالة فارغة
        }

        // 1. أضف رسالة المستخدم للواجهة
        appendMessage(userMessage, 'user');
        
        // 2. امسح خانة الإدخال
        chatInput.value = "";
        
        // 3. أظهر "جاري الكتابة..."
        appendMessage("... يكتب الآن", 'assistant', true); // true = typing indicator

        // 4. قم بمحاكاة رد الـ AI بعد ثانية ونصف
        setTimeout(() => {
            // احذف مؤشر "جاري الكتابة"
            removeTypingIndicator();
            
            // قم بإنشاء رد وهمي
            const aiResponse = `رائع أنك سألت عن "${userMessage}"! 
            <br><br>هذا المفهوم مهم جداً وهو مرتبط بـ... (هذا رد وهمي من الـ prototype).
            <br><br>هل تود شرحاً أكثر تفصيلاً لنقطة معينة؟`;
            
            // 5. أضف رد الـ AI للواجهة
            appendMessage(aiResponse, 'assistant');
        }, 1500);
    });
}

// دالة لإضافة الرسائل للواجهة
function appendMessage(content, role, isTyping = false) {
    const messageBubble = document.createElement('div');
    messageBubble.classList.add('chat-bubble', role);
    
    if (isTyping) {
        messageBubble.classList.add('typing-indicator');
    }

    let iconHtml = '';
    if (role === 'user') {
        iconHtml = `<div class="bubble-icon">AM</div>`; // أو أي حروف ترمز للمستخدم
    } else {
        iconHtml = `<div class="bubble-icon">🤖</div>`;
    }

    const contentHtml = `
        <div class="bubble-content">
            <p>${content}</p>
        </div>
    `;

    // ترتيب الأيقونة والمحتوى بناءً على الدور (للتصميم الـ RTL)
    messageBubble.innerHTML = (role === 'user') ? (contentHtml + iconHtml) : (iconHtml + contentHtml);
    
    chatMessages.appendChild(messageBubble);
    
    // اجعل الصفحة تنزل لآخر رسالة
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// دالة لحذف مؤشر "جاري الكتابة"
function removeTypingIndicator() {
    const typingIndicator = document.querySelector('.typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}


// --- 4. تشغيل زر "إكمال الدرس" في صفحة الفيديو ---
const completeBtn = document.getElementById('complete-lesson-btn');
if (completeBtn) {
    completeBtn.addEventListener('click', function() {
        // قم بتغيير شكل الزر
        completeBtn.innerText = "✅ تم الإكمال";
        completeBtn.disabled = true;
        completeBtn.style.backgroundColor = '#28a745'; // لون أخضر للنجاح
        
        // (في المشروع الحقيقي، هذا الزر سيرسل طلب API)
        console.log("الدرس 19 تم إكماله!");
    });
}