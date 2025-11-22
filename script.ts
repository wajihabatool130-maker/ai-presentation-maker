let chat;
const loadingText = document.getElementById("loading");
const resultBox = document.getElementById("result");

async function loadModel() {
    loadingText.innerText = "Loading AI model... (10–20 seconds)";

    // Load a small efficient LLM
    chat = await webllm.createChatSession("Llama-3.2-1B-Instruct-q4f32_1-MLC");

    loadingText.innerText = "Model loaded! You can generate slides now.";
}

loadModel();

document.getElementById("generateBtn").addEventListener("click", async () => {
    const topic = document.getElementById("topic").value;
    const slideCount = document.getElementById("slideCount").value;

    if (!topic) {
        resultBox.innerText = "Please enter a topic first!";
        return;
    }

    resultBox.innerText = "Generating slides...";

    const prompt = `
Create a ${slideCount}-slide presentation about "${topic}".
Each slide must include:
- A slide title
- 3–5 short bullet points
Format it like this:

Slide 1: Title
- point 1
- point 2
- point 3

Slide 2: Title
- point 1
- point 2
    `;

    const response = await chat.generate(prompt);

    resultBox.innerText = response;
});
