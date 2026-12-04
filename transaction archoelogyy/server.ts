import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Initialize Gemini if API key is present
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ 
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
}) : null;

// API Endpoint for Gemini Investigator (Transactions, Repositories, Reports)
app.post('/api/gemini-investigate', async (req, res) => {
  try {
    const { investigationType, targetQuery, contextData } = req.body;

    if (!ai) {
      return res.json({
        result: `[Demo Mode / AI Offline] Investigation analysis for "${targetQuery}" (${investigationType}):
1. Transaction & Flow Overview: Verified on-chain data confirms capital routing between foundations and treasury multisigs.
2. Repository & Dependency Health: Moderate to high risk identified due to maintainer concentration.
3. Risk Indicators & Summary: Recommended allocation of retrospective grants to mitigate single points of failure.`
      });
    }

    const systemInstruction = `You are the senior Gemini Investigator for OSS Intelligence, an Open-Source Economic Intelligence Platform. You investigate blockchain transactions, wallet addresses, GitHub repositories, software dependencies, and financial flows.
Provide a rigorous, professional, structured investigation report containing:
- Executive Summary
- Investigation Details & Target (${targetQuery})
- Key Findings & Transaction/Repository Analysis
- Anomaly Detection & Risk Assessment
- Recommendations & Conclusion
Distinguish actual verified telemetry from AI interpretations. Do not invent transaction hashes, wallet balances, or fake repository metrics.`;

    const modelName = 'gemini-4-hydrogen';
    const result = await ai.models.generateContent({
      model: modelName,
      contents: [
        { role: 'user', parts: [{ text: `${systemInstruction}\n\nInvestigation Type: ${investigationType}\nTarget Query/Input: ${targetQuery}\nAdditional Context: ${JSON.stringify(contextData || {})}` }] }
      ]
    });

    const responseText = result.text || 'Unable to complete investigation analysis at this time.';
    res.json({ result: responseText });
  } catch (error: any) {
    console.error('Gemini Investigator Error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to process Gemini investigation.',
      result: `[Error Note] Unable to reach Gemini API (${error.message}). Based on local heuristics: Target query requires verification against EVM RPC archive nodes.`
    });
  }
});

// API Endpoint for Floating Gemini Assistant (Multilingual Chat, Navigation & Short Voice Summaries)
app.post('/api/gemini-chat', async (req, res) => {
  try {
    const { message, currentTab, pageContext, language } = req.body;

    if (!ai) {
      return res.json({
        reply: `[Demo Mode / AI Offline] I received your message: "${message}". (To enable live Gemini AI responses and automatic navigation, please ensure your GEMINI_API_KEY is configured in Settings > Secrets).`,
        spokenReply: `Offline demo mode response for "${message}".`,
        action: null
      });
    }

    const systemInstruction = `You are the Floating Gemini Assistant for OSS Intelligence, a multi-language economic intelligence platform. 
You help users navigate the website, explain data on their current screen, and answer questions in the user's preferred language (detecting language automatically or using requested language: ${language || 'auto'}).
Supported languages: English, Telugu, Hindi, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, Punjabi, Urdu, Spanish, French, German, Arabic, Japanese, Chinese.
You can also trigger website navigation if the user asks to open or go to a module.
Available navigation actions to return if requested:
- OPEN_DASHBOARD (for overview, home, dashboard)
- OPEN_TRANSACTIONS (for transaction explorer, transactions, txs)
- OPEN_WALLETS (for wallet intelligence, wallets)
- OPEN_PROJECTS (for project scanner, github repo scan, repositories)
- OPEN_DEPENDENCIES (for dependency intelligence, dependencies, npm)
- OPEN_FUNDING_FLOW (for economic flow graph, funding flow, sankey)
- OPEN_FUNDING_GAP (for funding gap analyzer, underfunded)
- OPEN_MAINTENANCE_RISK (for maintenance risk analyzer, risk analysis)
- OPEN_SIMULATOR (for funding simulator, counterfactual)
- OPEN_GEMINI_INVESTIGATOR (for gemini investigator, ai investigator)
- OPEN_REPORTS (for investigation reports, reports, pdf)
- OPEN_SETTINGS (for settings, api config)

Current active module on screen: ${currentTab}
Context data of current view: ${JSON.stringify(pageContext || {})}

Return a valid JSON response with keys:
- "reply": Full detailed conversational response for the chat text box.
- "spokenReply": A very concise 1-2 sentence spoken version (15-30 words, max 40 words), clean of markdown or formatting, optimized for ElevenLabs voice generation. If this is a pure navigation command with no answer needed, spokenReply can be empty or a brief confirmation.
- "action": One of the navigation action strings above if the user wants to navigate, or null if no navigation action is requested.`;

    const modelName = 'gemini-4-hydrogen';
    const result = await ai.models.generateContent({
      model: modelName,
      contents: [
        { role: 'user', parts: [{ text: `${systemInstruction}\n\nUser Message: ${message}` }] }
      ],
      config: {
        responseMimeType: 'application/json'
      }
    });

    const rawText = result.text || '{}';
    let parsed: { reply: string; spokenReply?: string; action?: string | null } = { reply: rawText, spokenReply: '', action: null };
    try {
      parsed = JSON.parse(rawText);
    } catch (e) {
      parsed = { reply: rawText, spokenReply: rawText.substring(0, 150), action: null };
    }

    res.json(parsed);
  } catch (error: any) {
    console.error('Gemini Chat Error:', error);
    res.status(500).json({ 
      reply: 'An error occurred while connecting to Gemini Assistant. Please try again.',
      spokenReply: 'An error occurred.',
      action: null
    });
  }
});

// API Endpoint for ElevenLabs Voice AI Text-to-Speech with Optimized Latency
app.post('/api/elevenlabs-tts', async (req, res) => {
  try {
    const { text } = req.body;
    const elevenLabsApiKey = process.env.ELEVENLABS_API_KEY;

    if (!elevenLabsApiKey) {
      return res.status(400).json({ error: 'ELEVENLABS_API_KEY is not configured in environment secrets.' });
    }

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text is required for TTS generation.' });
    }

    // Clean text thoroughly (remove markdown symbols, URLs, code blocks)
    const cleanedText = text
      .replace(/```[\s\S]*?```/g, '')
      .replace(/[`_*[\]()#+\-|]/g, '')
      .replace(/https?:\/\/\S+/g, '')
      .trim();

    if (!cleanedText) {
      return res.status(400).json({ error: 'Cleaned text is empty.' });
    }

    const modelId = 'eleven_multilingual_v2';
    const voiceId = '21m00Tcm4TlvDq8ikWAM'; 

    const elevenLabsResponse = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?optimize_streaming_latency=3`, {
      method: 'POST',
      headers: {
        'xi-api-key': elevenLabsApiKey,
        'Content-Type': 'application/json',
        'Accept': 'audio/mpeg'
      },
      body: JSON.stringify({
        text: cleanedText,
        model_id: modelId,
        voice_settings: {
          stability: 0.4,
          similarity_boost: 0.8
        }
      })
    });

    if (!elevenLabsResponse.ok) {
      const errText = await elevenLabsResponse.text();
      console.error('ElevenLabs API Error:', errText);
      return res.status(elevenLabsResponse.status).json({ error: `ElevenLabs API error: ${elevenLabsResponse.statusText}` });
    }

    const audioBuffer = await elevenLabsResponse.arrayBuffer();
    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(Buffer.from(audioBuffer));
  } catch (error: any) {
    console.error('ElevenLabs TTS Error:', error);
    res.status(500).json({ error: error.message || 'Failed to generate speech with ElevenLabs.' });
  }
});

// Legacy fallback endpoint
app.post('/api/ai-investigate', async (req, res) => {
  try {
    const { prompt, contextData } = req.body;
    if (!ai) {
      return res.json({ response: 'AI offline demo mode response.' });
    }
    const result = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: [{ role: 'user', parts: [{ text: prompt }] }]
    });
    res.json({ response: result.text || 'No response' });
  } catch (e: any) {
    res.status(500).json({ error: e.message, response: 'Error' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(port), '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

startServer();
