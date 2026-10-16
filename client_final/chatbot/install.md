# Algeria Job Summit – AI Chatbot
## Complete Installation & Usage Guide

---

## 🏗 Architecture Overview

```
User Browser
     │
     │  jQuery AJAX (POST)
     ▼
api/chat.php  ◄── PHP Session (history)
     │
     ├── load_knowledge.php  → knowledge.json (RAG database)
     │        ▲
     │        └── PDFs + HTML pages → chunked text
     │
     ├── searchChunks()   → keyword + bigram similarity
     │        └── Returns top 5 relevant text chunks
     │
     └── callAI()  ──►  Groq API  (llama3-8b, free)
                    OR   HuggingFace Inference API (free)
                    OR   Ollama (local, 100% offline)
                         │
                         ▼
                    System prompt + context + question
                         │
                         ▼
                    JSON response → chatbot.js → UI
```

**RAG Flow:**
1. User asks: *"Comment s'inscrire ?"*
2. `chat.php` searches `knowledge.json` for relevant chunks
3. Finds: *"Inscription gratuite sur www.algeriajobsummit.dz…"*
4. Sends to AI: System prompt + context + question
5. AI generates natural language answer in French
6. Response displayed in chat UI

---

## 📁 File Structure

```
/chatbot/
  ├── index_demo.php          ← Demo page (remove/adapt for your site)
  ├── config.php              ← AI API keys (keep PRIVATE)
  ├── .htaccess               ← Security rules
  │
  ├── assets/
  │   ├── chatbot.css         ← All widget styles
  │   └── chatbot.js          ← jQuery frontend logic
  │
  ├── api/
  │   ├── chat.php            ← Main chatbot endpoint
  │   ├── load_knowledge.php  ← PDF/page ingestion script
  │   └── search_chunks.php   ← Debug search tool
  │
  └── data/
      ├── knowledge.json      ← Auto-generated knowledge base
      └── pdfs/               ← Drop your PDF files here
          └── README.txt
```

---

## ⚡ Quick Start (5 minutes)

### Step 1 – Upload files
Upload the entire `/chatbot/` folder to your cPanel hosting.
Recommended path: `public_html/chatbot/`

### Step 2 – Get a FREE Groq API key
1. Go to **https://console.groq.com**
2. Click "Sign Up" (free, no credit card)
3. Go to **API Keys** → Create new key
4. Copy the key (starts with `gsk_...`)

### Step 3 – Configure
Open `config.php` and paste your key:
```php
define('AI_PROVIDER', 'groq');
define('GROQ_API_KEY', 'gsk_YOUR_KEY_HERE');
```

### Step 4 – Build knowledge base
Visit in your browser:
```
https://yoursite.com/chatbot/api/load_knowledge.php?password=AJS2025admin!
```
This reads built-in event data + any PDFs and creates `knowledge.json`.

### Step 5 – Test
Open: `https://yoursite.com/chatbot/index_demo.php`
Click the gold **"Aide"** button → ask a question!

### Step 6 – Embed in your site
Add to any PHP page (just before `</body>`):
```html
<!-- jQuery (if not already loaded) -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

<!-- Chatbot -->
<link rel="stylesheet" href="/chatbot/assets/chatbot.css">
<script src="/chatbot/assets/chatbot.js"></script>
```
That's it! The floating button appears automatically.

---

## 📄 Adding PDF Documents

### Method 1: Upload & Re-index
1. Copy your PDF to `data/pdfs/`
2. Visit: `https://yoursite.com/chatbot/api/load_knowledge.php?password=AJS2025admin!`
3. The knowledge base updates automatically

### Method 2: Command line (SSH)
```bash
cd /home/youruser/public_html/chatbot
cp /path/to/brochure.pdf data/pdfs/
php api/load_knowledge.php
```

### Supported PDF types
✅ Text-based PDFs (Word → PDF, InDesign exports)
✅ Government document PDFs
⚠️  Scanned PDFs need OCR pre-processing (use Adobe Acrobat or Tesseract)

---

## ✏️ Adding Custom Knowledge (Without PDF)

Edit the `getBuiltInKnowledge()` function in `api/load_knowledge.php`:

```php
[
    'source' => 'Nouveau sujet',
    'text'   => 'Votre texte de connaissance ici. 
    Plus c\'est détaillé, mieux le chatbot répond.',
],
```

Then re-run load_knowledge.php.

---

## 🤖 AI Provider Comparison

| Provider      | Speed   | Quality | Limit/day  | Setup  |
|---------------|---------|---------|------------|--------|
| **Groq**      | ⚡ Fast  | ★★★★    | 14,400 req | 2 min  |
| HuggingFace   | 🐢 Slow  | ★★★     | ~1,000 req | 3 min  |
| Ollama        | ⚡ Fast  | ★★★★★   | Unlimited  | 10 min |

**Recommendation:** Use **Groq** for production (free, very fast, excellent French).

---

## 🔍 Debug Tools

### Test search relevance
```
https://yoursite.com/chatbot/api/search_chunks.php?q=inscription&password=AJS2025admin!
```
Shows which chunks would be retrieved for a given question.

### Check knowledge base
The file `data/knowledge.json` contains all chunks. Open it to verify content.

---

## 🔒 Security Checklist

Before going live:

- [ ] Change `LOADER_PASSWORD` and `SEARCH_PASSWORD` in PHP files
- [ ] Verify `.htaccess` is active (check that `config.php` is not accessible)
- [ ] Set `error_reporting(0)` in production (already done)
- [ ] Restrict `load_knowledge.php` to admin IPs if possible
- [ ] Enable HTTPS on your domain

---

## 🎨 Customization

### Change bot name/color
In `assets/chatbot.js`, line 12:
```js
const BOT_NAME = "Nour";   // Change bot name
```

In `assets/chatbot.css`, change CSS variables:
```css
:root {
  --cb-gold:       #C9A84C;   /* Main accent color */
  --cb-gold-light: #E8C96A;   /* Light accent */
  --cb-dark:       #0D1117;   /* Background */
}
```

### Change quick suggestions
In `assets/chatbot.js`, edit the `SUGGESTIONS` array.

### Change AI model (Groq)
In `api/chat.php`, `callGroq()` function:
```php
'model' => 'llama3-8b-8192',      // Fast, good quality
// OR:
'model' => 'mixtral-8x7b-32768',  // Smarter, slightly slower
// OR:
'model' => 'llama3-70b-8192',     // Best quality (may be slower)
```

---

## 🐛 Troubleshooting

**"Connexion impossible"** → Check that `api/chat.php` path is correct in `chatbot.js` (`CHAT_API` constant). Check PHP errors in hosting logs.

**Empty responses** → Groq API key invalid or expired. Re-check `config.php`.

**Slow responses** → Switch to Groq (fastest). Check your server's outbound cURL capability.

**Knowledge not updating** → Re-run `load_knowledge.php`. Check write permissions on `data/knowledge.json` (`chmod 664`).

**cURL errors** → Some shared hosts block outbound HTTPS. Contact your host to enable it.

---

## 📊 Example AI Prompt (Internal)

This is what gets sent to the AI on each request:

```
Tu es Nour, l'assistante virtuelle officielle de Algeria Job Summit 2025.

CONNAISSANCES DISPONIBLES:
---
Algeria Job Summit se déroulera du 15 au 17 Octobre 2025.
Lieu: Palais des Expositions, Alger.
Entrée gratuite.
---
L'inscription se fait sur www.algeriajobsummit.dz
...

RÈGLES:
1. Réponds en français (sauf si question en anglais/arabe)
2. Utilise uniquement les informations fournies
3. Si inconnu → dire poliment que l'info n'est pas disponible

USER: Comment s'inscrire ?
ASSISTANT: [AI generates answer]
```

---

## 📞 Support

For technical support or customization:
📧 dev@algeriajobsummit.dz

---

*Algeria Job Summit Chatbot v1.0 – Built with PHP + jQuery + Groq AI*
