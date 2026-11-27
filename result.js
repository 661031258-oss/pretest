/* =====================================================
   RESULT PAGE
===================================================== */


/* =====================================================
   คะแนน
===================================================== */

const score =
    Number(
        localStorage.getItem("score") || 0
    );


const totalQuestions =
    Number(
        localStorage.getItem("totalQuestions") || 15
    );


document.getElementById(
    "score"
).textContent =
    `${score} / ${totalQuestions}`;


/* =====================================================
   เวลา
===================================================== */

const time =
    localStorage.getItem("time") || "00:00";


document.getElementById(
    "time"
).textContent =
    time;


/* =====================================================
   ประเมินผล
===================================================== */

const percentage =
    (score / totalQuestions) * 100;


let message;


if (percentage >= 80) {

    message = "🏆 ยอดเยี่ยม!";

}

else if (percentage >= 60) {

    message = "👍 ผ่านเกณฑ์";

}

else {

    message = "💪 ลองทบทวนบทเรียนอีกครั้ง";

}


document.getElementById(
    "resultMessage"
).textContent =
    message;