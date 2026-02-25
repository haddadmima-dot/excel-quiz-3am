const questions = [
    {
        question: "ما هو التعريف الصحيح للمصنف (Workbook)؟",
        options: ["ورقة عمل واحدة فقط", "ملف المجدول الذي يحتوي على عدة أوراق", "مجموعة من المخططات فقط", "دالة حسابية"],
        answer: 1
    },
    {
        question: "أي مما يلي يمثل صيغة حسابية تستخدم 'مرجع خلية'؟",
        options: ["=5+10", "A1+B1", "A1+B1=", "SUM(10,20)"],
        answer: 2
    },
    {
        question: "ما هي المكونات الأساسية لعنوان أو مرجع الخلية؟",
        options: ["اسم المستخدم", "رقم السطر فقط", "حرف العمود ورقم السطر", "لون الخلية"],
        answer: 2
    },
    {
        question: "ماذا يحدث عند تغيير القيمة في خلية مربوطة بصيغة (مثل =A1*2)؟",
        options: ["تتغير النتيجة تلقائياً", "تختفي الصيغة", "يبقى الرقم ثابتاً", "يغلق البرنامج"],
        answer: 0
    },
    {
        question: "الرمز الذي يمثل عملية الضرب في صيغ المجدول هو:",
        options: ["x", "÷", "*", "+"],
        answer: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');

function startQuiz() {
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.onclick = () => selectAnswer(index, button);
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
}

function selectAnswer(selectedIndex, button) {
    const correctIndex = questions[currentQuestionIndex].answer;
    const allButtons = optionsContainer.querySelectorAll('button');

    if (selectedIndex === correctIndex) {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('wrong');
        allButtons[correctIndex].classList.add('correct'); // إظهار الإجابة الصحيحة
    }

    // تعطيل الأزرار بعد الاختيار
    allButtons.forEach(btn => btn.disabled = true);
    scoreEl.innerText = `النقاط: ${score}`;
    nextBtn.classList.remove('hidden');
}

function loadNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector('.game-container').innerHTML = `
        <h2>انتهت اللعبة! 🎉</h2>
        <p>لقد حصلت على ${score} من أصل ${questions.length}</p>
        <button onclick="location.reload()">حاول مرة أخرى</button>
    `;
}

startQuiz();