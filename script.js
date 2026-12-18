let currentUrl = "";
let selectedStyle = "";

function toggleMode() {
    document.body.classList.toggle("light-mode");
    const btn = document.getElementById("modeBtn");
    if(document.body.classList.contains("light-mode")) {
        btn.textContent = "☀️ Light Mode";
    } else {
        btn.textContent = "🌙 Dark Mode";
    }
}

function setPrompt(text) {
    document.getElementById("prompt").value = text;
}

function setStyle(style) {
    selectedStyle = style;
    alert("Style selected: " + style);
}

async function generateVideo() {
    let prompt = document.getElementById("prompt").value.trim();
    if(selectedStyle) prompt = selectedStyle + " " + prompt;

    if (!prompt) {
        alert("Please write a description!");
        return;
    }

    document.getElementById("generateVideoBtn").disabled = true;
    document.getElementById("loadingText").style.display = "block";
    document.getElementById("resultVideo").style.display = "none";
    document.getElementById("resultImage").style.display = "none";
    document.getElementById("scriptBox").style.display = "none";
    document.getElementById("downloadBtn").style.display = "none";
    document.getElementById("whatsappBtn").style.display = "none";
    document.getElementById("tiktokBtn").style.display = "none";

    try {
        const video = await puter.ai.video.generate(prompt);
        currentUrl = video.url;

        document.getElementById("resultVideo").src = currentUrl;
        document.getElementById("resultVideo").style.display = "block";
        document.getElementById("downloadBtn").style.display = "block";
        document.getElementById("whatsappBtn").style.display = "inline-block";
        document.getElementById("tiktokBtn").style.display = "inline-block";
    } catch (error) {
        alert("Sorry, something went wrong! Please try again.");
        console.log(error);
    }

    document.getElementById("loadingText").style.display = "none";
    document.getElementById("generateVideoBtn").disabled = false;
}

async function generateImage() {
    let prompt = document.getElementById("prompt").value.trim();
    if(selectedStyle) prompt = selectedStyle + " " + prompt;

    if (!prompt) {
        alert("Please write a description!");
        return;
    }

    document.getElementById("generateImageBtn").disabled = true;
    document.getElementById("loadingText").style.display = "block";
    document.getElementById("resultVideo").style.display = "none";
    document.getElementById("resultImage").style.display = "none";
    document.getElementById("scriptBox").style.display = "none";
    document.getElementById("downloadBtn").style.display = "none";
    document.getElementById("whatsappBtn").style.display = "none";
    document.getElementById("tiktokBtn").style.display = "none";

    try {
        const image = await puter.ai.image.generate(prompt);
        currentUrl = image.url;

        document.getElementById("resultImage").src = currentUrl;
        document.getElementById("resultImage").style.display = "block";
        document.getElementById("downloadBtn").style.display = "block";
    } catch (error) {
        alert("Sorry, something went wrong! Please try again.");
        console.log(error);
    }

    document.getElementById("loadingText").style.display = "none";
    document.getElementById("generateImageBtn").disabled = false;
}

async function generateScript() {
    const prompt = document.getElementById("prompt").value.trim();

    if (!prompt) {
        alert("Please write the topic for your script!");
        return;
    }

    document.getElementById("generateScriptBtn").disabled = true;
    document.getElementById("loadingText").style.display = "block";
    document.getElementById("resultVideo").style.display = "none";
    document.getElementById("resultImage").style.display = "none";
    document.getElementById("scriptBox").style.display = "none";
    document.getElementById("downloadBtn").style.display = "none";
    document.getElementById("whatsappBtn").style.display = "none";
    document.getElementById("tiktokBtn").style.display = "none";

    try {
        const response = await puter.ai.chat("Write a short and engaging TikTok or YouTube short script about: " + prompt);
        document.getElementById("scriptOutput").textContent = response;
        document.getElementById("scriptBox").style.display = "block";
    } catch (error) {
        alert("Sorry, something went wrong! Please try again.");
        console.log(error);
    }

    document.getElementById("loadingText").style.display = "none";
    document.getElementById("generateScriptBtn").disabled = false;
}

function downloadContent() {
    const link = document.createElement("a");
    link.href = currentUrl;
    link.download = "ai-generated-content";
    link.click();
}

function shareWhatsApp() {
    window.open("https://wa.me/?text=Check%20out%20my%20AI%20generated%20content!%20" + currentUrl, "_blank");
}

function shareTikTok() {
    window.open("https://www.tiktok.com/upload", "_blank");
}
