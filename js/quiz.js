document.addEventListener("DOMContentLoaded", () => {
    const quizContainer = document.getElementById("quizContainer");
    const submitBtn = document.getElementById("submitBtn");
    const mainQuizCard = document.getElementById("mainQuizCard");
    const scoreboardCard = document.getElementById("scoreboard-card");
    const finalScore = document.getElementById("final-score");
    const scoreStatusMessage = document.getElementById("score-status-message");

    // 1. Get the generated quiz questions from localStorage
    const rawData = localStorage.getItem("quizData");
    if (!rawData) {
        quizContainer.innerHTML = "<p>No quiz data found. Please go back and generate a quiz!</p>";
        submitBtn.style.display = "none";
        return;
    }

    const quizQuestions = JSON.parse(rawData);

    // 2. Render the questions onto the page exactly like your original layout
    quizContainer.innerHTML = "";
    quizQuestions.forEach((q, qIndex) => {
        const questionBlock = document.createElement("div");
        questionBlock.className = "question-block";
        questionBlock.style.marginBottom = "25px";

        // Generate Question Title
        const qTitle = document.createElement("p");
        qTitle.innerHTML = `<strong>${qIndex + 1}. ${q.question}</strong>`;
        questionBlock.appendChild(qTitle);

        // Generate Options
        const optionsContainer = document.createElement("div");
        optionsContainer.className = "options-container";

        q.options.forEach((option) => {
            const label = document.createElement("label");
            label.style.display = "block";
            label.style.margin = "8px 0";
            label.style.cursor = "pointer";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question${qIndex}`;
            radio.value = option;
            radio.style.marginRight = "10px";
            radio.required = true;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(option));
            optionsContainer.appendChild(label);
        });

        questionBlock.appendChild(optionsContainer);
        quizContainer.appendChild(questionBlock);
    });

    // --- ADDED FIX 1: Auto scroll to the very top when the questions render ---
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 3. Handle Quiz Submission & Show Scoreboard
    submitBtn.addEventListener("click", () => {
        let score = 0;
        let allAnswered = true;

        // Check each question's selected answer
        quizQuestions.forEach((q, qIndex) => {
            const selected = document.querySelector(`input[name="question${qIndex}"]:checked`);
            if (!selected) {
                allAnswered = false;
                return;
            }
            
            if (selected.value === q.correctAnswer) {
                score++;
            }
        });

        if (!allAnswered) {
            alert("Please answer all questions before submitting!");
            return;
        }

        // Update Score Text in the circle
        finalScore.innerText = `${score}/${quizQuestions.length}`;

        if (score === quizQuestions.length) {
            scoreStatusMessage.innerText = "🏆 Incredible! Perfect Score!";
            scoreStatusMessage.style.color = "#48bb78"; 
        } else if (score >= quizQuestions.length / 2) {
            scoreStatusMessage.innerText = "✨ Well Done! Solid Knowledge!";
            scoreStatusMessage.style.color = "#4299e1"; 
        } else {
            scoreStatusMessage.innerText = "📚 Good try! Let's study up and generate another!";
            scoreStatusMessage.style.color = "#f56565"; 
        }

        // Hide your active quiz card completely, show the scoreboard card!
        mainQuizCard.style.display = "none";
        scoreboardCard.style.display = "block";

        // --- ADDED FIX 2: Ensure viewport is centered on the scoreboard results ---
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});