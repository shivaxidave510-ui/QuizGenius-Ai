// 1. Paste your new Groq API key here (Make sure it starts with gsk_)
const GROQ_API_KEY = API_KEY; 

const generateBtn = document.getElementById("generateBtn");

// 2. The core API function: Understand how it connects
async function generateQuiz(topic, difficulty) {
    // Every API has a specific 'Endpoint URL' where it listens for data
    const url = "https://api.groq.com/openai/v1/chat/completions";
    
    // This is the payload configuration we send to Groq's servers
    const requestBody = {
        model: "llama-3.3-70b-versatile", // High-speed, highly accurate free tier model
        messages: [{
            role: "user",
            content: `Create a 5-question multiple-choice quiz about "${topic}". The difficulty level should be "${difficulty}". Return a JSON object containing a property named "quizQuestions" which holds an array of objects. Each object must have "question", "options" (array of 4 strings), and "correctAnswer". Do not include any extra conversational intro or outro text.`
        }],
        // This instructs the model to guarantee the response arrives as perfect JSON code
        response_format: { type: "json_object" }
    };

    // The fetch request binds the authorization key and passes our data payload
    const response = await fetch(url, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${GROQ_API_KEY}` // Standard security handshake
        },
        body: JSON.stringify(requestBody) // Converts JS objects into text strings for transit
    });

    // Check if the server had an error (e.g., bad key or missing parameter)
    if (!response.ok) {
        throw new Error(`Groq API Error! Status: ${response.status}`);
    }

    const data = await response.json();
    
    // Navigating Groq's structured reply to extract the raw generated string text
    const rawText = data.choices[0].message.content;
    
    // Parse the raw text string back into clean executable JavaScript arrays/objects
    return JSON.parse(rawText);
}

// 3. Attach the logic to your user interface
generateBtn.addEventListener("click", async () => {
    const topicInput = document.getElementById("topic");
    const difficultyChecked = document.querySelector('input[name="difficulty"]:checked');
    
    // User validation guard rails
    if (!topicInput || topicInput.value.trim() === "") {
        alert("Please enter a topic!");
        return;
    }
    if (!difficultyChecked) {
        alert("Please select a difficulty level!");
        return;
    }

    const topic = topicInput.value.trim();
    const difficulty = difficultyChecked.value;

    // Change UI state during loading transition
    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    try {
        // Execute our asynchronous API handler function
        const result = await generateQuiz(topic, difficulty);
        
        // Safely check what structural property holds your data array
        const questionsToSave = result.quizQuestions || result.questions || result;

        if (questionsToSave) {
            localStorage.setItem("quizData", JSON.stringify(questionsToSave));
            
            // Move your redirection INSIDE the try block, right after successful saving
            window.location.href = "quiz.html";
        } else {
            throw new Error("No quiz questions found in the API response.");
        }

    } catch (error) {
        console.error("API error details:", error);
        alert(`Error communicating with engine: ${error.message}`);
        
        // ONLY reset the button if an error occurs so the user can try again.
        generateBtn.disabled = false;
        generateBtn.textContent = "Generate Quiz 🚀";
    }
});