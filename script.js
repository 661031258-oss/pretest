/* =========================================================
   GOOGLE SHEETS
========================================================= */

const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyQmFtZ47mGLUKLq-lEmPu8mair5KvveIwizLnY3jEgohWbmDUG2awEJ8svp0ED_oNELQ/exec";


/* =========================================================
   RESPONSIVE SCALE
   ทำให้เว็บ 1920 x 1080 ย่อทั้งชุดตามพื้นที่ Google Sites
========================================================= */

function resizeApp() {

    const appStage =
        document.getElementById("appStage");

    const quizScreen =
        document.getElementById("quizScreen");

    const loginScreen =
        document.getElementById("loginScreen");


    if (!appStage) return;


    const availableWidth =
        window.innerWidth;

    const availableHeight =
        window.innerHeight;


    const scaleX =
        availableWidth / 1920;

    const scaleY =
        availableHeight / 1080;


    const scale =
        Math.min(scaleX, scaleY);


    quizScreen.style.transform =
        `scale(${scale})`;

    loginScreen.style.transform =
        `scale(${scale})`;
}


/* คำนวณครั้งแรก */

window.addEventListener(
    "load",
    resizeApp
);


/* คำนวณเมื่อขนาดหน้าต่างเปลี่ยน */

window.addEventListener(
    "resize",
    resizeApp
);


/* =========================================================
   SOUND
========================================================= */

const sounds = {

    wrong:
        new Audio(
            "sounds/freesound_community-wrong-47985.mp3"
        ),

    correct:
        new Audio(
            "sounds/dragon-studio-correct.mp3"
        ),

    finish:
        new Audio(
            "sounds/freesound_community-game-start-6104.mp3"
        ),

    click:
        new Audio(
            "sounds/matthewvakaliuk73627-mouse-click-290204.mp3"
        )

};


function playSound(sound) {

    if (!sound) return;


    try {

        sound.currentTime = 0;

        const promise =
            sound.play();

        if (promise !== undefined) {

            promise.catch(
                () => {}
            );

        }

    } catch (error) {

        console.log(
            "Sound error:",
            error
        );

    }

}


/* =========================================================
   QUESTIONS
========================================================= */

const questions = [

    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ร"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ร",

        image:
            "images/keyboard_q1.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ห"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ห",

        image:
            "images/keyboard_q2.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ท"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ท",

        image:
            "images/keyboard_q3.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ไ"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ไ",

        image:
            "images/keyboard_q4.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ถ"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ถ",

        image:
            "images/keyboard_q5.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ต"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ต",

        image:
            "images/keyboard_q6.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"น"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "น",

        image:
            "images/keyboard_q7.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ข"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ข",

        image:
            "images/keyboard_q8.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ช"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ช",

        image:
            "images/keyboard_q9.png"
    },


    {
        type: "text",

        question:
            'จงหาปุ่ม <span>"ะ"</span> บนแป้นพิมพ์',

        subtitle:
            "ค้นหาปุ่ม แล้วพิมพ์ตัวอักษรลงในช่องคำตอบ",

        answer: "ะ",

        image:
            "images/keyboard_q10.png"
    },


    {
        type: "choice",

        question:
            "ปุ่มใดใช้สำหรับขึ้นบรรทัดใหม่หรือยืนยันคำสั่ง",

        subtitle:
            "เลือกคำตอบที่ถูกต้อง",

        choices: [
            "Enter",
            "Spacebar",
            "Backspace"
        ],

        answer: "Enter",

        image:
            "images/keyboard_q11.png"
    },


    {
        type: "choice",

        question:
            "ปุ่มใดใช้สำหรับเว้นวรรคระหว่างคำ",

        subtitle:
            "เลือกคำตอบที่ถูกต้อง",

        choices: [
            "Spacebar",
            "Enter",
            "Shift"
        ],

        answer: "Spacebar",

        image:
            "images/keyboard_q12.png"
    },


    {
        type: "choice",

        question:
            "ปุ่มใดใช้สำหรับลบตัวอักษร",

        subtitle:
            "เลือกคำตอบที่ถูกต้อง",

        choices: [
            "Backspace",
            "Enter",
            "Spacebar"
        ],

        answer: "Backspace",

        image:
            "images/keyboard_q13.png"
    },


    {
        type: "choice",

        question:
            "ปุ่มใดใช้ร่วมกับตัวอักษรเพื่อพิมพ์ตัวพิมพ์ใหญ่",

        subtitle:
            "เลือกคำตอบที่ถูกต้อง",

        choices: [
            "Shift",
            "Enter",
            "Backspace"
        ],

        answer: "Shift",

        image:
            "images/keyboard_q14.png"
    },


    {
        type: "choice",

        question:
            "ปุ่มใดใช้เปิดหรือปิดการพิมพ์ตัวเลข",

        subtitle:
            "เลือกคำตอบที่ถูกต้อง",

        choices: [
            "Num Lock",
            "Shift",
            "Spacebar"
        ],

        answer: "Num Lock",

        image:
            "images/keyboard_q15.png"
    }

];


/* =========================================================
   VARIABLES
========================================================= */

const TOTAL_QUESTIONS =
    questions.length;

const TOTAL_TIME =
    5 * 60;


let currentQuestion = 0;

let score = 0;

let selectedChoice = "";

let isAnswering = false;

let quizFinished = false;

let timerInterval = null;

let timeLeft = TOTAL_TIME;

let timeUsed = 0;


/* =========================================================
   DOM
========================================================= */

const loginScreen =
    document.getElementById(
        "loginScreen"
    );

const quizScreen =
    document.getElementById(
        "quizScreen"
    );

const numberInput =
    document.getElementById(
        "numberInput"
    );

const classInput =
    document.getElementById(
        "classInput"
    );

const startQuizBtn =
    document.getElementById(
        "startQuizBtn"
    );

const loginError =
    document.getElementById(
        "loginError"
    );

const frameTitle =
    document.getElementById(
        "frameTitle"
    );

const questionTitle =
    document.getElementById(
        "questionTitle"
    );

const questionSubtitle =
    document.getElementById(
        "questionSubtitle"
    );

const keyboardImage =
    document.getElementById(
        "keyboardImage"
    );

const answerArea =
    document.getElementById(
        "answerArea"
    );

const answerInput =
    document.getElementById(
        "answerInput"
    );

const choiceArea =
    document.getElementById(
        "choiceArea"
    );

const submitBtn =
    document.getElementById(
        "submitBtn"
    );

const popupMessage =
    document.getElementById(
        "popupMessage"
    );

const progressFill =
    document.getElementById(
        "progressFill"
    );

const timerText =
    document.getElementById(
        "timerText"
    );


/* =========================================================
   START QUIZ
========================================================= */

function startQuiz() {

    const studentNumber =
        numberInput.value.trim();

    const studentClass =
        classInput.value;


    if (
        studentNumber === "" ||
        studentClass === ""
    ) {

        loginError.style.display =
            "block";

        return;

    }


    loginError.style.display =
        "none";


    localStorage.setItem(
        "studentNumber",
        studentNumber
    );

    localStorage.setItem(
        "studentClass",
        studentClass
    );


    loginScreen.style.display =
        "none";

    quizScreen.style.display =
        "block";


    currentQuestion = 0;

    score = 0;

    selectedChoice = "";

    quizFinished = false;

    timeLeft = TOTAL_TIME;

    timeUsed = 0;


    resizeApp();

    loadQuestion();

    startTimer();

}


/* =========================================================
   START BUTTON
========================================================= */

startQuizBtn.addEventListener(
    "click",
    startQuiz
);


/* =========================================================
   ENTER LOGIN
========================================================= */

numberInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter"
        ) {

            startQuiz();

        }

    }
);


/* =========================================================
   LOAD QUESTION
========================================================= */

function loadQuestion() {

    const q =
        questions[currentQuestion];


    isAnswering = false;

    selectedChoice = "";


    frameTitle.textContent =
        `ข้อที่ ${currentQuestion + 1} / ${TOTAL_QUESTIONS}`;


    questionTitle.innerHTML =
        q.question;


    questionSubtitle.textContent =
        q.subtitle;


    keyboardImage.src =
        q.image;


    const progress =
        ((currentQuestion + 1) /
            TOTAL_QUESTIONS) * 100;


    progressFill.style.width =
        progress + "%";


    if (
        q.type === "text"
    ) {

        answerArea.style.display =
            "flex";

        choiceArea.style.display =
            "none";


        answerInput.value =
            "";

        answerInput.disabled =
            false;


        setTimeout(
            function() {

                answerInput.focus();

            },
            100
        );

    }


    else {

        answerArea.style.display =
            "none";

        choiceArea.style.display =
            "flex";


        choiceArea.innerHTML =
            "";


        q.choices.forEach(
            function(choice) {

                const button =
                    document.createElement(
                        "button"
                    );


                button.type =
                    "button";

                button.className =
                    "choice-btn";

                button.textContent =
                    choice;


                button.addEventListener(
                    "click",
                    function() {

                        if (
                            isAnswering
                        ) return;


                        playSound(
                            sounds.click
                        );


                        document
                            .querySelectorAll(
                                ".choice-btn"
                            )
                            .forEach(
                                function(btn) {

                                    btn.classList
                                        .remove(
                                            "selected"
                                        );

                                }
                            );


                        button.classList.add(
                            "selected"
                        );


                        selectedChoice =
                            choice;

                    }
                );


                choiceArea.appendChild(
                    button
                );

            }
        );

    }

}


/* =========================================================
   TIMER
========================================================= */

function startTimer() {

    clearInterval(
        timerInterval
    );


    timeLeft =
        TOTAL_TIME;

    timeUsed =
        0;


    updateTimerDisplay();


    timerInterval =
        setInterval(
            function() {

                if (
                    quizFinished
                ) {

                    clearInterval(
                        timerInterval
                    );

                    return;

                }


                timeLeft--;

                timeUsed++;


                updateTimerDisplay();


                if (
                    timeLeft <= 0
                ) {

                    clearInterval(
                        timerInterval
                    );

                    finishQuiz(
                        true
                    );

                }

            },
            1000
        );

}


/* =========================================================
   TIMER DISPLAY
========================================================= */

function updateTimerDisplay() {

    const minutes =
        Math.floor(
            timeLeft / 60
        );

    const seconds =
        timeLeft % 60;


    timerText.textContent =
        String(minutes)
            .padStart(2, "0")
        + ":"
        + String(seconds)
            .padStart(2, "0");

}


/* =========================================================
   CHECK ANSWER
========================================================= */

function checkAnswer() {

    if (isAnswering) return;

    if (quizFinished) return;


    const q =
        questions[currentQuestion];


    let userAnswer = "";


    if (
        q.type === "text"
    ) {

        userAnswer =
            answerInput.value.trim();

    }

    else {

        userAnswer =
            selectedChoice;

    }


    if (
        userAnswer === ""
    ) {

        return;

    }


    isAnswering = true;

    submitBtn.disabled =
        true;


    const correct =
        userAnswer === q.answer;


    if (correct) {

        score++;

        playSound(
            sounds.correct
        );

        showPopup(
            "ตอบถูกต้อง",
            "correct"
        );

    }

    else {

        playSound(
            sounds.wrong
        );

        showPopup(
            "ตอบไม่ถูกต้อง",
            "wrong"
        );

    }


    setTimeout(
        function() {

            hidePopup();


            submitBtn.disabled =
                false;


            currentQuestion++;


            if (
                currentQuestion >=
                TOTAL_QUESTIONS
            ) {

                finishQuiz(
                    false
                );

            }

            else {

                loadQuestion();

            }

        },
        1000
    );

}


/* =========================================================
   SUBMIT
========================================================= */

submitBtn.addEventListener(
    "click",
    function() {

        if (isAnswering) return;

        playSound(
            sounds.click
        );

        checkAnswer();

    }
);


/* =========================================================
   ENTER TO SUBMIT
========================================================= */

answerInput.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();


            if (
                isAnswering
            ) return;


            playSound(
                sounds.click
            );


            checkAnswer();

        }

    }
);


/* =========================================================
   POPUP
========================================================= */

function showPopup(
    message,
    type
) {

    popupMessage.textContent =
        message;


    popupMessage.classList.remove(
        "correct",
        "wrong"
    );


    popupMessage.classList.add(
        type
    );


    popupMessage.classList.add(
        "show"
    );

}


function hidePopup() {

    popupMessage.classList.remove(
        "show"
    );

}


/* =========================================================
   FINISH
========================================================= */

function finishQuiz(timeUp) {

    if (
        quizFinished
    ) return;


    quizFinished = true;


    clearInterval(
        timerInterval
    );


    if (timeUp) {

        timeUsed =
            TOTAL_TIME;

    }


    const formattedTime =
        formatTime(
            timeUsed
        );


    localStorage.setItem(
        "score",
        score
    );


    localStorage.setItem(
        "totalQuestions",
        TOTAL_QUESTIONS
    );


    localStorage.setItem(
        "time",
        formattedTime
    );


    localStorage.setItem(
        "timeUsed",
        formattedTime
    );


    localStorage.setItem(
        "timeUp",
        timeUp
            ? "true"
            : "false"
    );


    playSound(
        sounds.finish
    );


    sendResultToGoogleSheet(
        timeUp,
        formattedTime
    );


    setTimeout(
        function() {

            window.location.href =
                "result.html";

        },
        1200
    );

}


/* =========================================================
   FORMAT TIME
========================================================= */

function formatTime(
    seconds
) {

    const minutes =
        Math.floor(
            seconds / 60
        );

    const secs =
        seconds % 60;


    return (
        String(minutes)
            .padStart(2, "0")
        + ":"
        + String(secs)
            .padStart(2, "0")
    );

}


/* =========================================================
   GOOGLE SHEETS
========================================================= */

function sendResultToGoogleSheet(
    timeUp,
    formattedTime
) {

    if (
        !SCRIPT_URL ||
        SCRIPT_URL.includes("ใส่ URL")
    ) {

        console.log("ยังไม่ได้ใส่ SCRIPT_URL");
        return;

    }

    const data = {

        number:
            localStorage.getItem("studentNumber") || "",

        classroom:
            localStorage.getItem("studentClass") || "",

        testType:
            "ก่อนเรียน",

        score:
            score,

        time:
            formattedTime

    };

    fetch(SCRIPT_URL, {

        method: "POST",

        mode: "no-cors",

        headers: {
            "Content-Type": "text/plain;charset=UTF-8"
        },

        body: JSON.stringify(data)

    })
    .then(function() {

        console.log("ส่งคะแนนก่อนเรียนเรียบร้อย");

    })
    .catch(function(error) {

        console.error("ส่งข้อมูลไม่สำเร็จ:", error);

    });

}