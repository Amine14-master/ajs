<?php
/**
 * ══════════════════════════════════════════════════════
 *  ALGERIA JOB SUMMIT · config.php
 *  AI Configuration – Keep this file PRIVATE
 *  Add this to .htaccess: <Files "config.php"> Deny from all </Files>
 * ══════════════════════════════════════════════════════
 */

/*
 * ── Choose your AI Provider ─────────────────────────
 * Options: 'groq' | 'huggingface' | 'ollama'
 *
 * RECOMMENDATION: Use 'groq' — it's free, fast, and supports French.
 * Sign up at: https://console.groq.com (free, no credit card)
 */
define('AI_PROVIDER', 'groq');


/* ── GROQ (Recommended – Free) ─────────────────────
 * 1. Go to https://console.groq.com
 * 2. Sign up for free (no credit card needed)
 * 3. Create API Key → paste it below
 * Free limits: 14,400 requests/day, ~60 requests/minute
 * Models: llama3-8b-8192 (fast) | mixtral-8x7b-32768 (smarter)
 */
define('GROQ_API_KEY', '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');


/* ── HUGGING FACE (Alternative – Free) ──────────────
 * 1. Go to https://huggingface.co/settings/tokens
 * 2. Create a free "Read" token
 * 3. Paste it below
 * Free limits: ~1000 requests/day
 */
define('HF_API_KEY', 'hf_YOUR_HUGGINGFACE_TOKEN_HERE');
define('HF_MODEL',   'mistralai/Mistral-7B-Instruct-v0.2');  // or 'HuggingFaceH4/zephyr-7b-beta'


/* ── OLLAMA (Local – 100% Free, No Internet) ────────
 * 1. Install Ollama: https://ollama.com
 * 2. Run: ollama pull llama3
 * 3. Start: ollama serve
 * 4. Only works if PHP and Ollama run on same machine
 */
define('OLLAMA_URL',   'http://localhost:11434');
define('OLLAMA_MODEL', 'llama3');


/* ── Session config ─────────────────────────────────*/
define('SESSION_MAX_HISTORY', 20);  // Max conversation turns to remember
