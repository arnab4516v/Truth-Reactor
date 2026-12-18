
# TRUTH REACTOR

### THE TRUTH IS UNDER ATTACK. WHO CAN YOU TRUST?

**Paste a claim. Pull the evidence. Get a verdict.**

`DOOMSNIGHT 2026`  `Team Be Unique`



---

Every scroll throws a new headline at you. Some are real. Some are rage-bait. Some were written to fool you.

**TRUTH REACTOR** is an AI-powered fact-checking web app. Drop in a headline or claim, and it searches live news coverage, weighs the evidence, and tells you whether the claim holds up, with the sources to back it.

> **Think before you believe. Verify before you share.**

---

## What is TRUTH REACTOR?

TRUTH REACTOR is a claim-verification tool built for DOOMSNIGHT 2026. You enter a news headline or claim (up to 500 characters). The app finds related news articles and uses a large language model to compare the claim against what those articles say.

You get a clear **verdict**, a plain-language **explanation**, a note on **what is still uncertain**, and a **list of the articles** the analysis was based on.

> **Note:** TRUTH REACTOR does not train or ship its own ML model. It combines two external APIs, Groq for language-model reasoning and NewsAPI for news retrieval, inside a Flask web app.

---

## How It Works

```
 Your claim
     │
     ▼
 1. QUERY GENERATION    The LLM turns the claim into up to 4 short search queries
     │
     ▼
 2. NEWS SEARCH         Each query is sent to NewsAPI. Results are de-duplicated
     │                  and capped at 15 articles.
     ▼
 3. EVIDENCE ANALYSIS   The LLM compares the claim with each article's title,
     │                  description, publisher and date.
     ▼
 4. VERDICT             SUPPORTED · REFUTED · MIXED · UNVERIFIED
                        + explanation, limitations and source list
```

The frontend sends the claim to `POST /api/verify`. The Flask backend runs the pipeline above and returns the verdict, analysis and sources as JSON.

**Good to know:** the analysis uses article **titles and descriptions**, not full article text. The app says so in its prompt and in the notice returned with every result.

---

## Key Features

- **Instant claim checking:** paste a headline or claim and get an answer in one click.
- **Smart search:** an LLM extracts the names, events and numbers that matter and builds focused news queries. If query generation fails, the original claim is used as a fallback.
- **Live news evidence:** retrieves English-language articles from NewsAPI, sorted by relevancy.
- **Four-level verdicts:** SUPPORTED, REFUTED, MIXED or UNVERIFIED.
- **Transparent reasoning:** every report includes an explanation and a *Limitations* section that spells out what remains uncertain.
- **Source list:** each result shows article title, publisher, publication date and URL.
- **Careful by design:** the prompt tells the model not to treat a lack of articles as proof a claim is false, to separate announcements from completed events and allegations from confirmed facts, and to treat article text as untrusted data rather than instructions.
- **Input and error handling:** validates empty or oversized input, and returns clear errors for missing keys, search timeouts and API failures.

---

## Verdicts Explained

| Verdict | Meaning |
|---|---|
| **SUPPORTED** | Reliable evidence directly supports the important parts of the claim. |
| **REFUTED** | Reliable evidence directly contradicts an important part of the claim. |
| **MIXED** | Some important parts are supported while others are contradicted. |
| **UNVERIFIED** | The evidence is insufficient, irrelevant or unavailable. This is **not** the same as "false". |

---

## Technology Stack

| Layer | Technology |
|---|---|
| **Backend** | Python, Flask |
| **AI / LLM** | [Groq](https://groq.com) API via the `groq` Python SDK (default model: `openai/gpt-oss-20b`, configurable) |
| **News data** | [NewsAPI](https://newsapi.org) (`/v2/everything` endpoint) via `requests` |
| **Configuration** | `python-dotenv` |
| **Frontend** | HTML5, CSS3, vanilla JavaScript (served by Flask templates) |
| **Fonts** | Cinzel, Orbitron, Inter (Google Fonts) |

---

## Project Structure

```
.
├── app.py               # Flask server, news search and verification pipeline
├── requirements.txt     # Python dependencies
├── .env.example         # Example environment file
├── .gitignore           # Keeps .env, .venv and caches out of Git
├── static/
│   ├── script.js        # Sends the claim to the API and renders the result
│   └── style.css        # DOOM-themed styling
└── templates/
    └── index.html       # Main page
```

---

## Installation and Local Setup

### Prerequisites

- Python 3 (developed with Python 3.13)
- A **Groq API key**: [console.groq.com](https://console.groq.com)
- A **NewsAPI key**: [newsapi.org](https://newsapi.org)

### 1. Get the project

Download or clone the project, then open a terminal in the project root (the folder containing `app.py`).

### 2. Create and activate a virtual environment

**Windows**
```bash
python -m venv .venv
.venv\Scripts\activate
```

**macOS / Linux**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

## 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure your environment

Create a file named `.env` in the project root with the following variables, replacing the placeholders with your own keys:



`GROQ_MODEL` is optional. If you leave it out, the app uses `openai/gpt-oss-20b`.

> `.env` is listed in `.gitignore`. Never commit your API keys.

### 5. Run the app

```bash
python app.py
```

Open **http://127.0.0.1:5000** in your browser, paste a claim, and hit **KNOW YOUR FACT**.

To check that your Groq key works, visit `http://127.0.0.1:5000/api/test`.

---

## Team

|  BE UNIQUE |
|---|---|
| **Team Leader** | Arnab Biswas |

**Team:** Be Unique **Event:** DOOMSNIGHT 2026

---



**TRUTH MATTERS.**
