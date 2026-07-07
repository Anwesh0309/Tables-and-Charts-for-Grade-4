# Data Detectives: Tables & Charts
## Grade 4 Singapore MOE Mathematics Module

A fully gamified, single-topic web learning module teaching **Primary 4 Data Handling — Tables and Bar Graphs** aligned with the Singapore MOE Mathematics Syllabus.

## 🎯 Features

- **5-Phase Learning Journey**: Wonder → Story → Simulate → Play → Reflect
- **Full Audio Narration**: Every paragraph and question narrated using ElevenLabs
- **100 Unique Questions**: 10 themed worlds with 10 randomized questions each
- **Gamification**: XP, hearts, streak multipliers, stars, badges, and unlockable worlds
- **Responsive Design**: Works on desktop, laptop, and tablet
- **No-Scroll Experience**: Every screen fits in one viewport frame
- **High-Contrast Typography**: Extra-bold fonts for young readers

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- ElevenLabs API key (already configured in `.env.local`)

### Installation

```bash
# Install dependencies
npm install

# Generate audio files (IMPORTANT: Run this first!)
npm run generate-audio

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📊 Project Structure

```
data-detectives/
├── public/
│   └── assets/
│       ├── audio/          # Generated narration MP3 files
│       └── illustrations/  # Story phase images
├── scripts/
│   └── generate_audio.js   # Audio generation script
├── src/
│   ├── components/         # Reusable React components
│   ├── data/               # Static content (worlds, questions, story)
│   ├── engine/             # Question generator & scoring logic
│   ├── pages/              # Main route pages
│   ├── state/              # React Context state management
│   ├── styles/             # Global CSS styles
│   ├── utils/              # Audio engine & utilities
│   ├── App.jsx             # Main app router
│   └── main.jsx            # React entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🎮 Learning Journey

### 1. **Wonder Phase**
Spark curiosity with a relatable data scenario
- Question: "How can Mei show fruit votes clearly?"
- Hint: "We might need a bar graph with a bigger scale!"

### 2. **Story Phase**
4-slide illustrated story with Professor Hoot
- Collecting data with tally marks
- Creating a data table
- Drawing a bar graph with scale
- Comparing and analyzing data

### 3. **Simulate Phase**
4 interactive stations with no penalties:
- **A) Tally Table**: Add tally marks, watch totals update
- **B) Bar Builder**: Adjust bars to match table values
- **C) Scale Slider**: Change graph scale (1/2/5/10 per unit)
- **D) Spot Error**: Find mistakes in tables/graphs

### 4. **Play Phase**
10 themed worlds with progressive difficulty:
1. 🍊 Fruit Stall Survey
2. ⭐ Sticker Tally
3. 🐶 Pet Shop Count
4. ☀️ Weather Watch
5. 🏅 Sports Day Scores
6. 🧸 Toy Box Table
7. 🗳️ Class Vote
8. 📚 Library Corner
9. 🍪 Recess Snack Chart
10. 🏰 Rainbow Data Castle

**Game Mechanics:**
- 8 random questions per world attempt
- 3 hearts (lives) per attempt
- Streak multiplier for consecutive correct answers
- Stars awarded based on accuracy (90%=3★, 70%=2★, 50%=1★)
- Worlds unlock sequentially after earning ≥1 star

### 5. **Reflect Phase**
Complete journey summary:
- Overall percentage score
- Total XP earned
- Maximum streak achieved
- Per-world star ratings
- Professor Hoot's personalized feedback

## 🔊 Audio Narration

### Generated Files
The `generate-audio.js` script creates MP3 files for:
- ✅ Home greeting
- ✅ Wonder phase scenario & hint
- ✅ All 4 Story slides (paragraphs, thoughts, tips)
- ✅ Simulate station instructions
- ✅ Play phase feedback
- ✅ Reflect phase celebration

### Audio Strategy
- **Static Content**: Pre-generated MP3 files (instant playback)
- **Dynamic Questions**: Runtime TTS for randomized question numbers
- **Voice**: ElevenLabs "Alice" with multilingual model
- **Styles**: Question, statement, celebration, emphasis, thinking

### Content Policy
✅ **Narrated**: Paragraphs, questions, speech bubbles, instructions
❌ **Not Narrated**: Titles, headings, button labels, world names

## 🎨 Visual Theme

Matching the reference module `intellia-subtraction.vercel.app`:

### Colors
- Background: Dark indigo/purple gradient (`#1a1140 → #2d1b69`)
- Primary accent: Gold (`#ffb627`)
- Success: Green (`#34d399`)
- Error: Red/pink (`#f43f5e`)
- Info: Sky blue (`#38bdf8`)

### Typography
- Font: Nunito (Google Fonts)
- Weights: 700 (semibold), 800 (bold), 900 (black)
- Sizes: Hero 2-3rem, H1 1.5-2.25rem, Body 1-1.25rem
- **Extra-bold mandate**: All headings, numbers, and instructions use 800-900 weight

### Layout
- No-scroll: Every phase fits in 100vh/100vw viewport
- Floating particle background animation
- Card-based UI with blur effects
- Consistent spacing and rounded corners

## 📚 Curriculum Alignment

**Singapore MOE Primary 4 Mathematics Syllabus**

✅ Reading and interpreting data in tables
✅ Reading bar graphs with scales other than 1 (2, 5, 10, 20)
✅ Collecting and organizing data with tally marks
✅ Constructing bar graphs from tables
✅ Comparing data sets (largest/smallest, differences, totals)
✅ Solving 1-step and 2-step word problems
✅ Identifying errors in tables and graphs

❌ **Out of Scope**: Mean/average, line graphs, pie charts, pictograms with fractions

## 🎯 Question Types

Each world includes varied question types:
1. **Direct Table Read**: "How many votes for Apple?"
2. **Direct Bar Read with Scale**: "Bar is 6 squares, scale = 5. Total?"
3. **Comparison**: "How many more X than Y?"
4. **Totals**: "How many altogether?"
5. **Largest/Smallest**: "Which category has the most?"
6. **Two-Step Problems**: "If X has 20 and Y has 5 more, how many Y?"
7. **Scale Conversion**: "Scale = 2. How many squares for 18?"
8. **Spot Error**: True/false about displayed data

## 🔧 Customization

### Adding New Worlds
Edit `src/data/worlds.js`:
```javascript
{ id: 11, name: "New World", icon: "🎉", range: [101, 110] }
```

### Adding Questions
Edit `src/data/questionTemplates.js`:
```javascript
{
  id: 101,
  worldId: 11,
  type: "directTableRead",
  template: (data) => `Your question with ${data.value}?`,
  generateData: () => ({ value: 42 }),
  getAnswer: (data) => data.value,
  getDistractors: (data, answer) => [answer+1, answer-1, answer*2]
}
```

### Changing Mascot
Replace Professor Hoot owl emoji (🦉) in:
- `src/components/mascot/ProfessorHoot.jsx`
- All page greeting messages

### Adjusting Difficulty
Edit `src/engine/scoringEngine.js`:
```javascript
// Star thresholds
if (accuracy >= 90) return 3;  // Change 90 to your threshold
if (accuracy >= 70) return 2;
if (accuracy >= 50) return 1;
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Manual Build
```bash
npm run build
# Upload dist/ folder to your host
```

### Environment Variables
Set in Vercel dashboard:
- `VITE_ELEVENLABS_API_KEY`: Your ElevenLabs API key

## 📝 License

Educational use only. Aligned with Singapore MOE curriculum guidelines.

## 🙏 Credits

- **Curriculum**: Singapore Ministry of Education Primary Mathematics Syllabus
- **Voice**: ElevenLabs "Alice" TTS
- **Design Reference**: intellia-subtraction.vercel.app
- **Architecture Reference**: github.com/dsamyak/numberbound

## 📞 Support

For issues or questions about this module, please refer to the PRD and TRD documents included in the project root.

---

**Ready to investigate data? 🔍 Begin your journey!**
