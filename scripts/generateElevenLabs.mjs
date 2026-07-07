import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Import data
import { questionTemplates } from '../src/data/questionTemplates.js';
import { storySlides } from '../src/data/storyContent.js';

// Get API Key from .env.local if possible, or fallback to the one user specified
const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || 'sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL = 'eleven_multilingual_v2';

const AUDIO_DIR = path.join(__dirname, '../public/audio');
const AUDIO_MAP_FILE = path.join(__dirname, '../src/utils/audioMap.js');

if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

function getHash(text) {
  return crypto.createHash('md5').update(text).digest('hex');
}

async function generateAudioForText(text, style = 'statement') {
  if (!text || text.trim() === '') return null;
  const cleanText = text.replace(/[\n\r]/g, ' ').trim();
  const hash = getHash(cleanText);
  const filePath = path.join(AUDIO_DIR, `${hash}.mp3`);
  const publicUrl = `/audio/${hash}.mp3`;

  if (fs.existsSync(filePath)) {
    return { text: cleanText, url: publicUrl };
  }

  const VOICE_SETTINGS = {
    celebration: { stability: 0.4, similarity_boost: 0.75, style: 0.6 },
    encouragement: { stability: 0.5, similarity_boost: 0.75, style: 0.5 },
    question: { stability: 0.6, similarity_boost: 0.8, style: 0.3 },
    emphasis: { stability: 0.5, similarity_boost: 0.75, style: 0.5 },
    thinking: { stability: 0.6, similarity_boost: 0.75, style: 0.4 },
    statement: { stability: 0.7, similarity_boost: 0.8, style: 0.2 },
  };

  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY,
        },
        body: JSON.stringify({
          text: cleanText,
          model_id: MODEL,
          voice_settings: settings,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs API error: ${response.statusText} - ${await response.text()}`);
    }

    const audioBuffer = await response.arrayBuffer();
    fs.writeFileSync(filePath, Buffer.from(audioBuffer));
    console.log(`Generated: ${cleanText.substring(0, 50)}...`);
    
    // Rate limit
    await new Promise(r => setTimeout(r, 500));
    
    return { text: cleanText, url: publicUrl };
  } catch (error) {
    console.error(`Error generating audio for "${cleanText}":`, error.message);
    return null;
  }
}

async function run() {
  const textsToGenerate = new Set();
  
  // 1. Home
  textsToGenerate.add("Welcome to Data Detectives! I'm Professor Hoot. Are you ready to learn about tables and charts?");
  
  // 2. Wonder
  textsToGenerate.add("Jiya asked her classmates about their favourite fruit. She got 8 votes for Apple, 5 for Mango, and 12 for Orange. How can she show this clearly to the whole class?");
  textsToGenerate.add("What if some numbers are too big to count one by one?");
  textsToGenerate.add("We might need a bar graph with a bigger scale!");
  
  // 3. Story
  for (const slide of storySlides) {
    if (slide.paragraph) textsToGenerate.add(slide.paragraph);
    if (slide.thoughtBubble) textsToGenerate.add(slide.thoughtBubble);
    if (slide.hootTip) textsToGenerate.add(slide.hootTip);
  }
  
  // 4. Reflect
  textsToGenerate.add("Amazing work, data champion! You've mastered tables and charts!");
  textsToGenerate.add("Great job! You're becoming a data detective!");
  textsToGenerate.add("Good start! Try the worlds again to improve your score and earn more stars!");
  textsToGenerate.add("Journey complete! You finished all 5 phases!");
  
  // 5. Quiz Static
  textsToGenerate.add("Correct!");
  textsToGenerate.add("Not quite!");

  // 6. Question Templates (Dynamic text)
  for (const template of questionTemplates) {
    const data = template.generateData();
    const questionText = typeof template.template === 'function'
      ? template.template(data)
      : template.template;
    textsToGenerate.add(questionText);
  }

  // 7. Simulate Stations
  textsToGenerate.add("Click the rows to add tally marks. Match the target numbers!");
  textsToGenerate.add("Look closely at the table and the graph. One of the bars is wrong! Tap the incorrect bar to fix it.");
  textsToGenerate.add("Click the bars to make them grow! Match the heights to the target numbers.");
  textsToGenerate.add("Drag the slider to change the scale of the bar graph. Set the scale to 2 so the data fits perfectly!");
  textsToGenerate.add("Drag the slider to change the scale of the bar graph. Set the scale to 5 so the data fits perfectly!");
  textsToGenerate.add("Drag the slider to change the scale of the bar graph. Set the scale to 10 so the data fits perfectly!");

  // 8. Phase Intros
  textsToGenerate.add("Welcome to the Simulate phase! Here you can explore and discover with no wrong answers. Try each station and see how tables and charts work.");
  textsToGenerate.add("Choose your world! Answer questions in each world to earn stars and XP.");

  console.log(`Found ${textsToGenerate.size} unique strings to narrate.`);

  const audioMap = {};
  for (const text of textsToGenerate) {
    const result = await generateAudioForText(text);
    if (result) {
      audioMap[result.text] = result.url;
    }
  }

  const fileContent = `// Auto-generated mapping from text to local ElevenLabs audio file
export const audioMap = ${JSON.stringify(audioMap, null, 2)};
`;

  fs.writeFileSync(AUDIO_MAP_FILE, fileContent);
  console.log(`Saved audio mapping to ${AUDIO_MAP_FILE}`);
}

run().catch(console.error);
