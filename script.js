const translateButton = document.getElementById("translateBtn");
const copyButton = document.getElementById("copyBtn");

translateButton.addEventListener("click", translateText);
copyButton.addEventListener("click", copyTranslation);

async function translateText() {
    const text = document.getElementById("inputText").value.trim();
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;
    const output = document.getElementById("outputText");
    const message = document.getElementById("message");

    message.textContent = "";

    if (!text) {
        message.textContent = "Please enter some text first.";
        return;
    }

    if (source === target) {
        message.textContent = "Please choose two different languages.";
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = "Translating...";
    output.textContent = "Please wait...";

    try {
        const response = await fetch("/translate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({text, source, target})
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Translation failed.");
        }

        output.textContent = data.translation;
    } catch (error) {
        output.textContent = "Your translation will appear here.";
        message.textContent = error.message;
    } finally {
        translateButton.disabled = false;
        translateButton.textContent = "Translate";
    }
}

async function copyTranslation() {
    const output = document.getElementById("outputText").textContent;
    const message = document.getElementById("message");

    if (!output || output === "Your translation will appear here." ||
        output === "Please wait...") {
        message.textContent = "There is no translation to copy yet.";
        return;
    }

    try {
        await navigator.clipboard.writeText(output);
        message.textContent = "Translation copied!";
    } catch (error) {
        message.textContent = "Copy is unavailable in this browser.";
    }
}
