document.addEventListener("DOMContentLoaded", () => {
    const finalScore = localStorage.getItem("quizScore") || 0;
    const totalQuestions = localStorage.getItem("totalQuestions") || 0;

    document.getElementById("final-score").innerText = finalScore;
    document.getElementById("total-questions").innerText = totalQuestions;

    const commentEl = document.getElementById("score-comment");
    const percentage = totalQuestions > 0 ? (finalScore / totalQuestions) * 100 : 0;

    if (percentage === 100) {
        commentEl.innerText = "Flawless! You're an Absolute Genius! 🌟";
    } else if (percentage >= 70) {
        commentEl.innerText = "Awesome job! You know your stuff! 👍";
    } else {
        commentEl.innerText = "Keep practicing! You'll get it next time. 💪";
    }
});