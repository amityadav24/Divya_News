# Divya News - Quick Deployment Guide

## 🚀 Deploy to Vercel in 5 Minutes

### Prerequisites
- GitHub account
- Vercel account (free)
- Git installed on your computer

---

## Step 1: Prepare Your Project

### A. Configure EmailJS (Optional but Recommended)

1. Go to [EmailJS.com](https://www.emailjs.com/) and create account
2. Create email service and template
3. Get your credentials:
   - Service ID
   - Template ID
   - Public Key

4. Update in your files:
   - `contact.html` line 26: Replace `YOUR_PUBLIC_KEY`
   - `js/script.js` lines 97-99: Replace credentials

### B. Change Admin Password

1. Open `admin/admin.js`
2. Line 8: Change `'divyanews2026'` to your secure password
3. Save file

---

## Step 2: Initialize Git Repository

Open terminal/command prompt in `d:\Divya_News` folder:

```bash
# Initialize Git
git init

# Add all files
git add .

# Create first commit
git commit -m "Initial commit - Divya News website"
```

---

## Step 3: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `divya-news`
3. Description: "Divya News - Nepal's Trusted News Portal"
4. **Public** repository
5. **Don't** check "Initialize with README"
6. Click "Create repository"

---

## Step 4: Push to GitHub

Copy the commands from GitHub (or use these):

```bash
# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/divya-news.git

# Push code
git branch -M main
git push -u origin main
```

**Refresh GitHub page** - you should see all your files!

---

## Step 5: Deploy to Vercel

1. Go to https://vercel.com
2. Click "Sign Up" and choose "Continue with GitHub"
3. After login, click "Add New..." → "Project"
4. Find `divya-news` repository and click "Import"
5. Configure:
   - **Project Name:** divya-news (or your choice)
   - **Framework Preset:** Other
   - **Root Directory:** `./`
   - Leave build settings empty
6. Click "Deploy"

**Wait 30-60 seconds** for deployment to complete!

---

## Step 6: View Your Live Website

After deployment:
1. You'll see "Congratulations" screen
2. Click "Visit" or copy the URL
3. Your site is live at: `https://divya-news.vercel.app`

**Test everything:**
- ✅ Home page loads
- ✅ Language toggle works
- ✅ News pages work
- ✅ Contact form works
- ✅ Mobile responsive

---

## 🎉 You're Live!

Your website is now publicly accessible at:
- **Vercel URL:** `https://divya-news.vercel.app`
- **Custom domain:** (optional, configure in Vercel settings)

---

## Adding New News Articles

### Method 1: Edit JSON File (Recommended)

1. Open `d:/Divya_News/js/news.json`
2. Add new article at the top:

```json
{
  "id": "news021",
  "title": {
    "ne": "तपाईंको नयाँ समाचार शीर्षक",
    "en": "Your New News Title"
  },
  "description": {
    "ne": "नेपालीमा पूर्ण विवरण यहाँ लेख्नुहोस्...",
    "en": "Write full description in English here..."
  },
  "category": "politics",
  "image": "assets/images/news-021.jpg",
  "video": "",
  "date": "2026-02-03",
  "featured": false
}
```

3. Save file
4. Commit and push:

```bash
git add js/news.json
git commit -m "Add new news article"
git push
```

5. **Vercel auto-deploys in 30 seconds!**

### Method 2: Add Images

1. Add image to `assets/images/` folder
2. Reference in news.json: `"image": "assets/images/your-image.jpg"`
3. Commit and push:

```bash
git add assets/images/your-image.jpg js/news.json
git commit -m "Add news with image"
git push
```

---

## Adding Videos

### Use YouTube (Recommended)

1. Upload video to YouTube
2. Click "Share" → "Embed"
3. Copy the URL from `src="..."`
4. Add to news.json:

```json
"video": "https://www.youtube.com/embed/YOUR_VIDEO_ID"
```

---

## Updating Contact Details

If you have actual contact info from Facebook:

1. Open all HTML files (index.html, news.html, about.html, contact.html)
2. Find: `+977-9876543210`
3. Replace with your actual phone number
4. Commit and push

---

## Custom Domain (Optional)

1. Buy domain (e.g., from Namecheap, GoDaddy)
2. In Vercel dashboard:
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your domain
   - Follow DNS configuration instructions
3. Wait for DNS propagation (5-30 minutes)

---

## Troubleshooting

### "Permission denied" when pushing to GitHub
```bash
# Use HTTPS with token, or set up SSH keys
# See: https://docs.github.com/en/authentication
```

### Vercel deployment failed
- Check build logs in Vercel dashboard
- Ensure all files are committed to GitHub
- Verify no syntax errors in HTML/CSS/JS

### Images not loading
- Verify image paths are correct
- Check image files are committed to Git
- Use relative paths: `assets/images/...`

### Contact form not working
- Verify EmailJS credentials are correct
- Check browser console for errors
- Test EmailJS connection

---

## Next Steps

### Immediate
- [ ] Share your website URL with friends
- [ ] Test on different devices
- [ ] Add more news articles
- [ ] Replace placeholder images

### Soon
- [ ] Set up custom domain
- [ ] Add Google Analytics
- [ ] Optimize images for faster loading
- [ ] Add more news content

### Later
- [ ] Add backend database (Firebase/Supabase)
- [ ] Enable real-time publishing
- [ ] Add search functionality
- [ ] Implement comment system

---

## Important Commands Reference

```bash
# Check Git status
git status

# Add files
git add .

# Commit changes
git commit -m "Your message here"

# Push to GitHub (triggers Vercel deployment)
git push

# View Git history
git log --oneline

# Create new branch
git checkout -b feature-name
```

---

## Support

- **Vercel Docs:** https://vercel.com/docs
- **GitHub Guides:** https://guides.github.com
- **Git Tutorial:** https://git-scm.com/book/en/v2

---

## Summary

✅ **What you have:**
- Live website on Vercel
- Auto-deployment from GitHub
- Free hosting
- HTTPS enabled
- Global CDN

✅ **How to update:**
1. Edit files locally
2. Commit changes
3. Push to GitHub
4. Vercel auto-deploys

✅ **Cost:**
- **Free** for your current usage
- Vercel free tier: 100GB bandwidth/month
- More than enough for a news site

**Congratulations! Your news website is live! 🎉**
