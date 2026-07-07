# Quick Start Tutorial
## Data Detectives: Tables & Charts Module

## 🚀 Get Started in 3 Minutes

### Step 1: Verify Installation ✅

Your project is already set up! Check that you have:

```bash
# Check Node.js version (need 16+)
node --version

# Check npm version
npm --version

# Verify dependencies are installed
dir node_modules
```

If `node_modules` folder exists, you're good to go! If not:
```bash
npm install
```

### Step 2: Start the Development Server 🖥️

```bash
npm run dev
```

You should see:
```
VITE v5.4.21  ready in 289 ms
➜  Local:   http://localhost:5173/
```

### Step 3: Open in Browser 🌐

1. Open your web browser
2. Navigate to: **http://localhost:5173/**
3. You should see the **Data Detectives** home screen!

---

## 🎮 Complete User Journey Test

Follow this path to test all features:

### 1. **Home Screen** (Landing Page)
**What you'll see:**
- Title: "Data Handling Tables & Charts"
- Professor Hoot greeting: "Ready to crack the data code?"
- 5-phase journey panel (Wonder, Story, Simulate, Play, Reflect)
- Big gold button: "Begin Your Investigation!"

**What to do:**
- ✅ Verify audio plays: Professor Hoot's greeting
- ✅ Click "Begin Your Investigation!" button

---

### 2. **Wonder Phase** (Phase 1/5)
**What you'll see:**
- Top navigation bar showing all 5 phases
- Professor Hoot: "Hmm... I wonder..."
- Card with Mei's fruit vote scenario
- Gold hint: "We might need a bar graph with a bigger scale!"

**What to do:**
- ✅ Listen to the full narration
- ✅ Notice the question marks and scenario
- ✅ Click "Let's Investigate!" button

**Audio test:** Should hear 4 segments:
1. Scenario about Mei's fruit votes
2. Question about big numbers
3. Hint about bigger scale
4. (CTA plays on button click)

---

### 3. **Story Phase** (Phase 2/5)
**What you'll see:**
- Progress counter: "1 / 4"
- Left side: Colorful illustration
- Right side: Story text + thought bubble + Professor Hoot tip
- 4 dots at top (current one highlighted gold)
- Back/Next buttons

**What to do:**
- ✅ Listen to slide 1 narration (3 segments)
- ✅ **Important**: Click "Next" to advance (doesn't auto-advance)
- ✅ Go through all 4 slides:
  1. Collecting data with tally marks
  2. Creating a table with totals
  3. Drawing a bar graph with scale
  4. Comparing data (Orange > Mango)
- ✅ Click "Continue" after slide 4

**Audio test:** Each slide should narrate:
1. Paragraph (long narration)
2. Thought bubble (question)
3. Professor Hoot tip (encouragement)

---

### 4. **Simulate Phase** (Phase 3/5)
**What you'll see:**
- Title: "Simulate — Explore and discover"
- 4 station tabs: A, B, C, D with icons
- Interactive content area

**What to do:**
- ✅ Click on each tab (A/B/C/D)
- ✅ **Station C (Scale Slider)** is fully functional:
  - Drag the slider left/right
  - Watch numbers update live
  - See calculation: "63 - 28 = 35"
  - Click "New Number" to regenerate
- ✅ Click "Next Station" to continue

**Audio test:** Intro narration plays on entry

**Note:** Stations A, B, D show placeholders (v1 limitation)

---

### 5. **Play Phase** (Phase 4/5)
**What you'll see:**
- Title: "Play — Choose Your World!"
- Grid of 10 world cards (5 columns × 2 rows)
- First world (🍊 Fruit Stall Survey) unlocked with "PLAY" button
- Other 9 worlds locked with 🔒 icon

**What to do:**
- ✅ Click "PLAY" on World 1 (Fruit Stall Survey)
- **Quiz screen opens**:
  - Top HUD: ⭐ score, ❤️❤️❤️ hearts, 🔥 streak
  - Question with 4 answer choices
  - Bold large numbers
- ✅ Answer a question correctly:
  - Tile flashes green
  - Audio: "Correct! Well done!"
  - Auto-advances after 1 second
- ✅ Answer a question incorrectly:
  - Tile flashes red
  - Lose one heart
  - Audio: "Not quite right. Let's try the next one!"
  - Auto-advances after 1 second
- ✅ Complete 8 questions (or lose 3 hearts)
- ✅ Return to world select screen
- ✅ Notice World 1 now has star rating (1-3 stars based on accuracy)
- ✅ Notice World 2 is now unlocked (if you got ≥1 star)

**Audio test:** Question narrates on load, feedback after answer

**Gamification test:**
- XP increases on correct answers
- Hearts decrease on wrong answers
- Streak multiplier updates (1x → 1.5x → 2x)
- Stars awarded at end (90%=3★, 70%=2★, 50%=1★)

---

### 6. **Reflect Phase** (Phase 5/5)
**What you'll see:**
- Confetti animation
- Trophy icon (bouncing)
- Title: "Journey Complete!"
- Circular progress ring with % score
- 3 stat chips: XP Earned, Max Streak, Worlds Mastered
- List of 10 worlds with mini star ratings
- Professor Hoot feedback message
- Two buttons: "Play Again" and "Home"

**What to do:**
- ✅ Check your stats are accurate
- ✅ Listen to Professor Hoot's feedback
- ✅ Click "Play Again" → should return to **Home** (not Wonder)
- ✅ Verify progress persists (refresh page, XP/stars still there)

**Audio test:** Celebration message based on performance:
- 90%+: "Amazing work, data champion!"
- 70%+: "Great job! You're becoming a data detective!"
- <70%: "Good start! Try again to improve!"

---

## 🧪 Feature Testing Checklist

### Audio System
- [ ] All narration plays without errors
- [ ] Audio stops when navigating between phases
- [ ] Story slides wait for "Next" click (don't auto-narrate next slide)
- [ ] Quiz feedback completes before auto-advancing
- [ ] No audio overlap at any point

### Navigation
- [ ] Phase nav bar shows current phase highlighted
- [ ] Completed phases show green checkmark
- [ ] Locked phases are greyed out
- [ ] Home button (top-left) returns to landing page
- [ ] Quiz "back" returns to world select

### Gamification
- [ ] XP increases on correct answers (+10 base)
- [ ] Streak multiplier updates (1x/1.5x/2x)
- [ ] Hearts decrease on wrong answers (3 → 2 → 1 → 0)
- [ ] Game ends at 0 hearts
- [ ] Stars awarded based on accuracy
- [ ] Worlds unlock after earning ≥1 star

### Visual Design
- [ ] No scrollbars on any screen (100vh viewport)
- [ ] Typography is extra-bold and large
- [ ] Numbers are bold and prominent
- [ ] Colors match reference (dark purple, gold accents)
- [ ] Cards have blur effect and glow
- [ ] Animations smooth (no lag)

### Responsive Design
- [ ] Desktop (1280px): Full layout, 5-column grid
- [ ] Tablet (768px): Compact nav, 2-3 column grid
- [ ] All content fits in viewport at both sizes

### Data Persistence
- [ ] Progress saves after each world
- [ ] XP persists after page refresh
- [ ] Stars/unlocks persist after closing tab
- [ ] localStorage used correctly

---

## 🐛 Common Issues & Fixes

### Issue: Audio Not Playing
**Symptoms**: No sound during phases
**Fixes**:
```bash
# 1. Check audio files exist
dir public\assets\audio\*.mp3
# Should show 38 files

# 2. Regenerate if missing
node scripts\generate_audio.js

# 3. Restart dev server
# Press Ctrl+C in terminal, then:
npm run dev
```

### Issue: Vite Build Error
**Symptoms**: "Expected identifier but found {" error
**Fixes**:
- Check for unescaped `<` or `>` in JSX
- Ensure all React fragments use `<>` not `<`
- Restart dev server

### Issue: Questions Not Showing
**Symptoms**: Quiz screen blank or "Loading..."
**Fixes**:
```javascript
// Check browser console (F12)
// Look for errors in questionTemplates.js

// Verify question templates exist:
import { questionTemplates } from './src/data/questionTemplates.js';
console.log(questionTemplates.length); // Should be 100
```

### Issue: Progress Not Saving
**Symptoms**: Stars/XP reset on page refresh
**Fixes**:
```javascript
// Check localStorage in browser DevTools
// Application tab → Local Storage
// Look for key: dataDetectives.progress.v1

// Clear corrupted data:
localStorage.removeItem('dataDetectives.progress.v1');
// Then replay to save fresh data
```

### Issue: Layout Overflow/Scrolling
**Symptoms**: Vertical scrollbar appears
**Fixes**:
- Check viewport at 100% zoom (not 110% or 90%)
- Verify browser window is standard size
- Test with DevTools responsive mode

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `src/styles/tokens.css`:
```css
--accent-gold: #ffb627;  /* Change to your color */
--bg-gradient-start: #1a1140;  /* Background start */
--bg-gradient-end: #2d1b69;    /* Background end */
```

### Change Mascot
Find/replace `🦉` emoji with your mascot emoji throughout:
- `src/components/mascot/ProfessorHoot.jsx`
- Update name "Professor Hoot" → "Your Mascot Name"

### Add More Worlds
Edit `src/data/worlds.js`:
```javascript
{ id: 11, name: "New World", icon: "🎉", range: [101, 110] }
```

Then add 10 questions in `src/data/questionTemplates.js` with `worldId: 11`

### Adjust Difficulty
Edit `src/engine/scoringEngine.js`:
```javascript
// Star thresholds
if (accuracy >= 80) return 3;  // Was 90%
if (accuracy >= 60) return 2;  // Was 70%
if (accuracy >= 40) return 1;  // Was 50%
```

---

## 📱 Mobile Testing

### Test on Real Device
1. Find your computer's local IP:
```bash
ipconfig
# Look for IPv4 Address (e.g., 192.168.1.100)
```

2. Start dev server with host flag:
```bash
npm run dev -- --host
```

3. On mobile device, navigate to:
```
http://192.168.1.100:5173/
```
(Replace with your IP)

### Mobile-Specific Checks
- [ ] Tap targets are large enough (≥44px)
- [ ] Text is readable without zooming
- [ ] No horizontal scrolling
- [ ] Audio plays on tap (iOS Safari may block autoplay)
- [ ] Layout adapts to portrait/landscape

---

## 🚀 Ready to Deploy?

Once all tests pass:

### Deploy to Vercel
```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel --prod
```

### Set Environment Variable
In Vercel dashboard → Settings → Environment Variables:
```
VITE_ELEVENLABS_API_KEY = sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a
```

### Custom Domain
Target: `intellia-datahandling.vercel.app`

---

## 📚 Additional Resources

- **Full Documentation**: `README.md`
- **Deployment Guide**: `DEPLOYMENT_GUIDE.md`
- **Project Summary**: `PROJECT_SUMMARY.md`
- **Audio Manifest**: `AUDIO_FILES_MANIFEST.md`
- **PRD**: (provided in initial prompt)
- **TRD**: (provided in initial prompt)

---

## 🎓 Learning the Codebase

### Key Files to Understand

1. **`src/App.jsx`** - Main router, all routes defined here
2. **`src/state/JourneyContext.jsx`** - Global state (XP, stars, progress)
3. **`src/engine/questionGenerator.js`** - How questions are randomized
4. **`src/utils/audio.js`** - Audio playback engine
5. **`src/pages/Quiz.jsx`** - Quiz gameplay logic

### Code Flow: Quiz Question

```
User clicks PLAY on World 1
  ↓
Quiz.jsx loads
  ↓
generateWorldQuestions(1) called
  ↓
Samples 8 of 10 templates for world 1
  ↓
For each template:
  - Generate random data (values, categories)
  - Compute correct answer
  - Generate 3 distractors
  - Shuffle options
  ↓
Display first question
  ↓
User selects answer
  ↓
checkAnswer() → correct/incorrect
  ↓
Update score, hearts, streak
  ↓
Show feedback (1 sec)
  ↓
Auto-advance to next question
  ↓
After 8 questions or 0 hearts:
  - Award stars based on accuracy
  - Update world status
  - Return to world select
```

---

## 🤝 Contributing

### Adding New Questions
1. Open `src/data/questionTemplates.js`
2. Add new object with:
   - Unique `id`
   - `worldId` (1-10)
   - `type` (directTableRead, comparison, etc.)
   - `template` function returning question text
   - `generateData` function returning randomized values
   - `getAnswer` function computing correct answer
   - `getDistractors` function generating wrong answers
3. Test by playing that world

### Adding New Simulate Station
1. Create `src/components/simulate/YourStation.jsx`
2. Add interactive logic (sliders, click handlers, live calculations)
3. Import in `src/pages/Simulate.jsx`
4. Add to stations array and render in switch case
5. Record narration and add to `audioMap.js`

---

## ✨ You're Ready!

Your Data Detectives module is fully functional and ready to use!

**Quick Commands Reference:**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
vercel --prod        # Deploy to production
```

**Browser DevTools Tips:**
- Press `F12` to open DevTools
- Console tab: See errors and logs
- Network tab: Check audio file loading
- Application tab: View localStorage data

**Need Help?**
- Check browser console for errors
- Review `README.md` for detailed docs
- Read `DEPLOYMENT_GUIDE.md` for deployment issues
- See `PROJECT_SUMMARY.md` for architecture overview

---

**Happy Teaching! 🎓📊🔍**

*"Let's crack the data code together!"* — Professor Hoot 🦉
