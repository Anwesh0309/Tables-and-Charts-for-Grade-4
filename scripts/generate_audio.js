import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL = 'eleven_multilingual_v2';

// Voice settings per style
const VOICE_SETTINGS = {
  celebration: { stability: 0.4, similarity_boost: 0.75, style: 0.6 },
  encouragement: { stability: 0.5, similarity_boost: 0.75, style: 0.5 },
  question: { stability: 0.6, similarity_boost: 0.8, style: 0.3 },
  emphasis: { stability: 0.5, similarity_boost: 0.75, style: 0.5 },
  thinking: { stability: 0.6, similarity_boost: 0.75, style: 0.4 },
  statement: { stability: 0.7, similarity_boost: 0.8, style: 0.2 },
};

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .substring(0, 80);
}

async function generateAudio(text, style, filename) {
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
  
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
        text,
        model_id: MODEL,
        voice_settings: settings,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`ElevenLabs API error: ${response.statusText}`);
  }

  const audioBuffer = await response.arrayBuffer();
  const audioDir = path.join(__dirname, '../public/assets/audio');
  
  if (!fs.existsSync(audioDir)) {
    fs.mkdirSync(audioDir, { recursive: true });
  }

  const filepath = path.join(audioDir, filename);
  fs.writeFileSync(filepath, Buffer.from(audioBuffer));
  console.log(`✓ Generated: ${filename}`);
  
  return `/assets/audio/${filename}`;
}

// All narration phrases for the module
const phrases = [
  // Home/Intro
  { text: "Ready to crack the data code? Let's explore tables and charts together!", style: 'encouragement', id: 'home_greeting' },
  
  // Wonder Phase
  { text: "Mei asked her classmates about their favourite fruit. She got 8 votes for Apple, 5 for Mango, and 12 for Orange. How can she show this clearly to the whole class?", style: 'question', id: 'wonder_scenario' },
  { text: "What if some numbers are too big to count one by one?", style: 'thinking', id: 'wonder_question' },
  { text: "We might need a bar graph with a bigger scale!", style: 'emphasis', id: 'wonder_hint' },
  { text: "Let's investigate!", style: 'encouragement', id: 'wonder_cta' },
  
  // Story Phase - Slide 1
  { text: "Mei wants to find out which fruit her classmates like best. She decides to ask everyone and record their votes using tally marks. Each time someone votes, she draws a small line. After four lines, she crosses them with the fifth line to make counting easier later.", style: 'statement', id: 'story_1_para' },
  { text: "How do I turn tallies into a table?", style: 'thinking', id: 'story_1_thought' },
  { text: "Tally marks help us count quickly! Group them in fives to make counting super easy.", style: 'encouragement', id: 'story_1_tip' },
  
  // Story Phase - Slide 2
  { text: "Now Mei creates a neat table with columns and rows. She writes the fruit names in one column and the number of votes in another column. At the bottom, she adds up all the votes to find the total. Her table shows: Apple 8, Mango 5, Orange 12, and a total of 25 votes.", style: 'statement', id: 'story_2_para' },
  { text: "Which fruit got the most votes?", style: 'question', id: 'story_2_thought' },
  { text: "Tables organize data clearly! The biggest number tells you the winner.", style: 'encouragement', id: 'story_2_tip' },
  
  // Story Phase - Slide 3
  { text: "Mei decides to make a bar graph so everyone can see the results at a glance. But if she draws one square for each vote, the graph will be too tall! Instead, she chooses a scale where each square represents 2 votes. Now Apple needs 4 squares, Mango needs 2.5 squares, and Orange needs 6 squares.", style: 'statement', id: 'story_3_para' },
  { text: "What if I use a bigger scale?", style: 'thinking', id: 'story_3_thought' },
  { text: "Using a scale of 2, 5, or 10 makes your graph fit perfectly on the page!", style: 'emphasis', id: 'story_3_tip' },
  
  // Story Phase - Slide 4
  { text: "Now Mei can answer questions quickly by looking at her bar graph! She can see that Orange got the most votes. She can also figure out that Orange got 7 more votes than Mango by subtracting: 12 minus 5 equals 7. Her graph makes comparing the data super easy!", style: 'statement', id: 'story_4_para' },
  { text: "How many more chose Orange than Mango?", style: 'question', id: 'story_4_thought' },
  { text: "Bar graphs let you compare data visually. Just look at which bar is tallest!", style: 'encouragement', id: 'story_4_tip' },
  
  // Simulate Phase Instructions
  { text: "Welcome to the Simulate phase! Here you can explore and discover with no wrong answers. Try each station and see how tables and charts work.", style: 'statement', id: 'simulate_intro' },
  { text: "In this station, click to add tally marks and watch the table update! Group your tallies in fives to practice counting like a data detective.", style: 'statement', id: 'simulate_tally_intro' },
  { text: "Great counting! Your tally marks match the total.", style: 'celebration', id: 'simulate_tally_success' },
  { text: "Keep adding marks to reach the target number!", style: 'encouragement', id: 'simulate_tally_continue' },
  
  { text: "In this station, click the bars to make them grow or shrink until they match the table values. Watch how the numbers change!", style: 'statement', id: 'simulate_bar_intro' },
  { text: "Perfect match! Your bars show the data correctly.", style: 'celebration', id: 'simulate_bar_success' },
  { text: "Try adjusting the bars to match all the values in the table.", style: 'encouragement', id: 'simulate_bar_continue' },
  
  { text: "In this station, drag the slider to change the scale of the bar graph. Watch how the same data looks different with scales of 1, 2, 5, or 10 per square!", style: 'statement', id: 'simulate_scale_intro' },
  { text: "Excellent! This scale makes the graph fit perfectly.", style: 'celebration', id: 'simulate_scale_success' },
  { text: "Try different scales to see how they change the graph height.", style: 'encouragement', id: 'simulate_scale_continue' },
  
  { text: "In this station, look carefully at the table and graph. Can you spot the error? Tap on the mistake to see an explanation!", style: 'statement', id: 'simulate_error_intro' },
  { text: "You found it! Great detective work spotting that error.", style: 'celebration', id: 'simulate_error_success' },
  { text: "Look closely at the numbers and labels. Something doesn't match!", style: 'thinking', id: 'simulate_error_hint' },
  
  // Play Phase
  { text: "Choose your world! Answer questions in each world to earn stars and XP.", style: 'encouragement', id: 'play_intro' },
  { text: "Correct! Well done!", style: 'celebration', id: 'play_correct' },
  { text: "Not quite right. Let's try the next one!", style: 'encouragement', id: 'play_incorrect' },
  { text: "Great job! You're on a streak!", style: 'celebration', id: 'play_streak' },
  
  // Reflect Phase
  { text: "Journey complete! You finished all 5 phases!", style: 'celebration', id: 'reflect_intro' },
  { text: "Amazing work, data champion! You've mastered tables and charts!", style: 'celebration', id: 'reflect_perfect' },
  { text: "Great job! You're becoming a data detective!", style: 'celebration', id: 'reflect_good' },
  { text: "Good start! Try the worlds again to improve your score and earn more stars!", style: 'encouragement', id: 'reflect_try_again' },
];

const audioMap = {};

async function generateAll() {
  console.log(`Starting generation of ${phrases.length} audio files...\\n`);
  
  for (let i = 0; i < phrases.length; i++) {
    const phrase = phrases[i];
    const filename = `${phrase.id}.mp3`;
    
    try {
      const url = await generateAudio(phrase.text, phrase.style, filename);
      audioMap[phrase.text] = url;
      
      // Rate limiting
      if (i < phrases.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      console.error(`✗ Failed to generate ${filename}:`, error.message);
    }
  }
  
  // Write audioMap.js
  const audioMapContent = `// Auto-generated audio map
export const audioMap = ${JSON.stringify(audioMap, null, 2)};
`;
  
  const audioMapPath = path.join(__dirname, '../src/utils/audioMap.js');
  fs.writeFileSync(audioMapPath, audioMapContent);
  console.log(`\\n✓ Generated audioMap.js with ${Object.keys(audioMap).length} entries`);
}

generateAll().catch(console.error);
