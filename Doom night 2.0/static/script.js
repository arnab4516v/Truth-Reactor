const button = document.getElementById("checkButton");
const newsInput = document.getElementById("newsInput");
const result = document.getElementById("result");

button.addEventListener("click", async function () {

    const news = newsInput.value.trim();

    if (!news) {
        result.innerText = "Please enter some news first.";
        return;
    }

    result.innerText = "Sending news to DOOM NIGHT...";

    try {
        const response = await fetch("/api/verify", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ news: news })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        result.innerText = data.message;

    } catch (error) {
        result.innerText = "Error: " + error.message;
    }

});