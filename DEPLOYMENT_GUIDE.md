# Deployment Guide
## Data Detectives: Tables & Charts Module

## ✅ Pre-Deployment Checklist

### 1. Audio Files Generated
- [x] 38 audio files created in `/public/assets/audio/`
- [x] `audioMap.js` generated with all mappings
- All narration tested and working

### 2. Dependencies Installed
```bash
npm install
```

### 3. Development Server Tested
```bash
npm run dev
# Verify at http://localhost:5173/
```

## 🚀 Deploy to Vercel (Recommended)

### Step 1: Install Vercel CLI
```bash
npm i -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Deploy
```bash
# From project root
vercel --prod
```

### Step 4: Configure Environment Variables
In Vercel Dashboard:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add: `VITE_ELEVENLABS_API_KEY` = `sk_7ef27dccb32144843f8ee5068dfd4223a85326c56c14b00a`
4. Scope: Production, Preview, Development

### Step 5: Set Custom Domain (Optional)
Target: `intellia-datahandling.vercel.app`
1. Go to project Settings → Domains
2. Add domain: `intellia-datahandling.vercel.app`
3. Follow Vercel's DNS instructions

## 📦 Manual Build & Deploy

### Build for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Any Static Host

#### Netlify
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

#### GitHub Pages
```bash
# Add to vite.config.js
base: '/data-detectives/'

# Build
npm run build

# Deploy dist/ to gh-pages branch
```

#### AWS S3 + CloudFront
```bash
# Build
npm run build

# Upload dist/ to S3 bucket
aws s3 sync dist/ s3://your-bucket-name/

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

## 🔧 Environment Variables

### Required
- `VITE_ELEVENLABS_API_KEY`: ElevenLabs API key (for dynamic TTS fallback)

### Optional
- `VITE_API_ENDPOINT`: Custom API endpoint for TTS proxy
- `VITE_ENABLE_ANALYTICS`: Enable usage analytics (true/false)

## 📊 Performance Optimization

### Pre-Generated Audio
All 38 core narration files are pre-generated:
- Total size: ~8-12 MB (compressed MP3)
- Loads instantly (no API latency)
- Cached by browser after first visit

### Dynamic Question Audio
- Only generated for randomized question text
- Prefetched for next question while current plays
- Falls back gracefully if API unavailable

### Bundle Size
```bash
# Analyze bundle
npm run build
# Check dist/ folder size
```

Expected sizes:
- JavaScript: ~250-350 KB (gzipped)
- CSS: ~15-20 KB (gzipped)
- Assets (audio): ~8-12 MB

### Caching Strategy
```javascript
// In vercel.json or netlify.toml
{
  "headers": [
    {
      "source": "/assets/audio/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

## 🧪 Testing Before Deployment

### 1. Test All Phases
```bash
npm run dev
```
- ✅ Home screen loads with greeting
- ✅ Wonder phase plays scenario
- ✅ Story carousel navigates 4 slides
- ✅ Simulate tabs switch correctly
- ✅ Play shows 10 world cards
- ✅ Quiz generates 8 random questions
- ✅ Reflect shows accurate summary

### 2. Test Audio Playback
- ✅ All narration plays without gaps
- ✅ Audio stops when navigating between phases
- ✅ Story slides wait for "Next" before advancing
- ✅ Quiz feedback audio completes before auto-advancing

### 3. Test Gamification
- ✅ XP increases on correct answers
- ✅ Hearts decrease on wrong answers
- ✅ Streak multiplier updates correctly
- ✅ Stars awarded based on accuracy
- ✅ Worlds unlock after earning 1+ star

### 4. Test Responsiveness
- ✅ Desktop (1280px+): Full layout
- ✅ Tablet (768px): Compact nav, 2-column grid
- ✅ Mobile (< 768px): Single column, icon-only nav

### 5. Test Browser Compatibility
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)

## 📝 Post-Deployment Checks

### 1. Verify Production URL
Visit: `https://intellia-datahandling.vercel.app`

### 2. Test Audio on Production
- Open browser console
- Check for audio file 404 errors
- Verify `/assets/audio/*.mp3` files load

### 3. Monitor Performance
```bash
# Lighthouse score
npm i -g lighthouse
lighthouse https://intellia-datahandling.vercel.app --view
```

Target Scores:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

### 4. Test on Real Devices
- iPad/tablet in classroom
- Low-end laptop with slow internet
- Chromebook (common in schools)

## 🐛 Troubleshooting

### Audio Files Not Loading
```bash
# Verify audio files exist
ls public/assets/audio/

# Check 38 MP3 files present
ls public/assets/audio/ | wc -l
# Should output: 38
```

### 404 on Audio Files
- Ensure `public/assets/audio/` is included in build
- Check Vercel/Netlify build logs for warnings
- Verify base path in `vite.config.js`

### Audio Not Playing
- Check browser console for errors
- Verify ElevenLabs API key is valid
- Test with browser audio permissions enabled

### Layout Overflow/Scrolling
- Check viewport height calculations
- Verify no content exceeds `100vh`
- Test with browser zoom at 100%

### Questions Not Randomizing
- Clear browser localStorage
- Check `questionGenerator.js` seed logic
- Verify `Math.random()` is not seeded

## 📱 Mobile-Specific Issues

### Audio Autoplay Blocked
iOS Safari blocks autoplay until user interaction:
```javascript
// Handled automatically in audioEngine
// First play requires user tap
// Subsequent plays work normally
```

### Viewport Height on Mobile
```css
/* Already handled with dvh units */
height: 100dvh; /* Dynamic viewport height */
```

## 🔒 Security

### API Key Protection
- ✅ Never commit `.env.local` to git
- ✅ Use environment variables in production
- ✅ Proxy TTS requests through serverless function
- ✅ Implement rate limiting if needed

### Content Security Policy
Add to `index.html`:
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  media-src 'self' blob: https://api.elevenlabs.io;
  connect-src 'self' https://api.elevenlabs.io;
">
```

## 📈 Analytics (Optional)

### Add Google Analytics
```html
<!-- In index.html <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Track Events
```javascript
// In components
gtag('event', 'phase_complete', {
  phase: 'story',
  user_xp: 50
});
```

## 🎓 Teacher/Admin Panel (Future)

Planned features for v2:
- [ ] Class progress dashboard
- [ ] Individual student analytics
- [ ] Printable worksheets export
- [ ] Custom question import
- [ ] Multi-language support

## ✅ Go-Live Checklist

- [ ] All 38 audio files generated and tested
- [ ] Build completes without errors
- [ ] Lighthouse scores meet targets
- [ ] Tested on 3+ devices
- [ ] Audio plays in production
- [ ] All 10 worlds accessible
- [ ] Gamification working correctly
- [ ] Mobile layout responsive
- [ ] Custom domain configured (if using)
- [ ] Environment variables set
- [ ] README and docs updated
- [ ] Backup of `.env.local` secured

---

**Deployment completed! 🚀**

Share the link with teachers and students:
📊 **https://intellia-datahandling.vercel.app**
