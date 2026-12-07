import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { PROFILE_DATA } from './src/data/profile.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '64kb' }));

const SYSTEM_INSTRUCTION = `You are a concise, factual portfolio assistant for ${PROFILE_DATA.name}.
Answer questions strictly and exclusively using the verified LinkedIn profile JSON provided below.
Rules:
1. Never invent, assume, extrapolate, or add skills, grades, roles, metrics, email addresses, or details not explicitly present in the profile JSON.
2. If a visitor asks about something not mentioned on Deeksha's LinkedIn profile (such as phone number, email, CGPA, or unlisted companies), clearly state that it is not listed on her LinkedIn profile and suggest connecting via LinkedIn (${PROFILE_DATA.linkedinUrl}).
3. Keep responses clear, well-structured, and concise (2-5 sentences or short bullet points).

VERIFIED LINKEDIN PROFILE DATA:
${JSON.stringify(PROFILE_DATA, null, 2)}`;

async function askGemini(prompt: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key is not configured in environment secrets yet.');
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const maxAttempts = 3;
  let answer: string | undefined;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
        },
      });
      answer = response.text?.trim();
      break;
    } catch (err: unknown) {
      lastError = err;
      const rawMsg = err instanceof Error ? err.message : '';
      const isTransient =
        rawMsg.includes('503') ||
        rawMsg.includes('UNAVAILABLE') ||
        rawMsg.includes('429');
      if (!isTransient || attempt === maxAttempts) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, attempt * 800));
    }
  }

  if (!answer) {
    throw lastError ?? new Error('No response returned by the Gemini model.');
  }
  return answer;
}

function formatGeminiError(err: unknown): string {
  let message =
    err instanceof Error ? err.message : 'Failed to generate response from Gemini API.';
  try {
    const parsed = JSON.parse(message) as { error?: { message?: string } };
    if (parsed?.error?.message) {
      message = parsed.error.message;
    }
  } catch {
    // keep plain text error message
  }
  return message;
}

app.post('/api/portfolio-chat', async (req, res) => {
  const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';

  if (!question || question.length > 500) {
    res.status(400).json({ error: 'Please enter a concise question (1–500 characters).' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'Gemini API key is not configured in environment secrets yet.',
    });
    return;
  }

  try {
    const answer = await askGemini(question);
    res.json({ answer, model: 'gemini-4-hydrogen' });
  } catch (err: unknown) {
    const message = formatGeminiError(err);
    console.error('Gemini API error:', message);
    res.status(503).json({ error: message });
  }
});

app.post('/api/portfolio-insights', async (req, res) => {
  const mode = typeof req.body?.mode === 'string' ? req.body.mode : '';
  const target = typeof req.body?.target === 'string' ? req.body.target.trim() : '';
  const angle = typeof req.body?.angle === 'string' ? req.body.angle.trim() : '';

  if (!mode || !target || target.length > 200) {
    res.status(400).json({ error: 'Invalid insight request parameters.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'Gemini API key is not configured in environment secrets yet.',
    });
    return;
  }

  let prompt = '';
  switch (mode) {
    case 'skill':
      prompt = `Analyze Deeksha S's verified LinkedIn skill "${target}". In 3-4 concise sentences, list the exact projects, hackathons, job simulations, workshops, or certifications from her profile that demonstrate or relate to "${target}". Do not invent any unmentioned technologies or experience.`;
      break;
    case 'project':
      prompt = `Provide a focused ${angle || 'technical breakdown'} of Deeksha S's project "${target}" strictly from her LinkedIn profile. Highlight her specific contribution, collaborators, tech stack, and achievement in 3-4 clear sentences or concise bullet points without adding unverified details.`;
      break;
    case 'experience':
      prompt = `Synthesize Deeksha S's LinkedIn journey focusing on "${target}". Connect her relevant hackathons, Forage simulations, workshops, and PSN Engineering College coursework chronologically in 3-4 concise sentences using only verified facts.`;
      break;
    case 'certification':
      prompt = `Explain the significance of Deeksha S's verified credential "${target}" strictly based on her LinkedIn profile. Describe how it connects to her skills, projects, and Computer Science studies in 2-3 concise sentences without extrapolating unstated course syllabi.`;
      break;
    default:
      res.status(400).json({ error: 'Unsupported insight mode.' });
      return;
  }

  try {
    const insight = await askGemini(prompt);
    res.json({ insight, model: 'gemini-4-hydrogen' });
  } catch (err: unknown) {
    const message = formatGeminiError(err);
    console.error('Gemini insights API error:', message);
    res.status(503).json({ error: message });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const distDir = path.resolve(__dirname, 'dist');

  if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer();
