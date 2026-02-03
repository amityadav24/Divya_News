# Divya News - दिव्य न्यूज

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/divya-news)

🌐 **Live Site:** https://divya-news.vercel.app (Update with your actual URL)

A modern, responsive media house website built with HTML, CSS, and JavaScript. Features bilingual support (Nepali/English), admin panel for news management, and integrated contact form.

## ✨ Features

- ✅ **Bilingual Support**: Seamless toggle between Nepali and English without page reload
- ✅ **Responsive Design**: Mobile-first approach, works on all devices
- ✅ **Modern UI**: Clean, professional design with red, white, and blue theme
- ✅ **News Categories**: Politics, Society, Business, Sports, Technology
- ✅ **Admin Panel**: Password-protected news publishing system
- ✅ **Contact Form**: Working email integration with EmailJS
- ✅ **SEO Optimized**: Proper meta tags and semantic HTML structure

## 🚀 Quick Start

### View Live Website
Visit the live site at: **[Your Vercel URL]**

### Local Development
```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/divya-news.git
cd divya-news

# Open in browser
# Simply open index.html in your web browser
# Or use a local server (recommended):
python -m http.server 8000
# Then visit: http://localhost:8000
```

### Admin Panel
- URL: `/admin/index.html`
- Default password: `divyanews2026`
- See [ADMIN_GUIDE.md](ADMIN_GUIDE.md) for detailed instructions

## 📦 Deployment

This project is configured for easy deployment to Vercel.

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Import repository in Vercel
3. Deploy with one click

**See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.**

### Manual Deployment
The website is static HTML/CSS/JS and can be deployed to any web hosting service:
- Netlify
- GitHub Pages  
- Firebase Hosting
- Any traditional web server

### 2. View the Website
- Open `index.html` in your web browser
- Or use a local server (recommended):
  ```bash
  # Using Python
  python -m http.server 8000
  
  # Using Node.js
  npx http-server
  ```
- Navigate to `http://localhost:8000`

### 3. Access Admin Panel
- Go to `http://localhost:8000/admin/`
- Default password: `divyanews2026`
- See [ADMIN_GUIDE.md](ADMIN_GUIDE.md) for detailed instructions

## EmailJS Configuration

The contact form uses EmailJS for sending emails without a backend server.

### Setup Steps:

1. **Create EmailJS Account**
   - Go to [EmailJS.com](https://www.emailjs.com/)
   - Sign up for a free account

2. **Create Email Service**
   - Add your email service (Gmail, Outlook, etc.)
   - Note your Service ID

3. **Create Email Template**
   - Create a new template
   - Use these variables:
     - `{{from_name}}` - Sender's name
     - `{{from_email}}` - Sender's email
     - `{{message}}` - Message content
   - Note your Template ID

4. **Get Public Key**
   - Go to Account → API Keys
   - Copy your Public Key

5. **Update Configuration**
   - Open `contact.html`
   - Find line: `emailjs.init('YOUR_PUBLIC_KEY');`
   - Replace `YOUR_PUBLIC_KEY` with your actual public key
   
   - Open `js/script.js`
   - Find the EmailJS configuration section:
     ```javascript
     const serviceID = 'YOUR_SERVICE_ID';
     const templateID = 'YOUR_TEMPLATE_ID';
     const publicKey = 'YOUR_PUBLIC_KEY';
     ```
   - Replace with your actual credentials

## Project Structure

```
Divya_News/
├── index.html              # Home page
├── news.html              # News listing page
├── about.html             # About page
├── contact.html           # Contact page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   ├── script.js          # Main JavaScript
│   ├── language.js        # Language toggle system
│   ├── news.js            # News rendering
│   └── news.json          # News data
├── assets/
│   └── images/            # Images and logo
├── admin/
│   ├── index.html         # Admin panel
│   └── admin.js           # Admin functionality
├── ADMIN_GUIDE.md         # Admin documentation
└── README.md              # This file
```

## Technology Stack

- **HTML5**: Semantic markup, SEO-friendly structure
- **CSS3**: Modern styling, flexbox, grid, animations
- **JavaScript (ES6+)**: Vanilla JS, no frameworks
- **EmailJS**: Email sending service
- **Font Awesome**: Icons
- **Google Fonts**: Mukta, Noto Sans Devanagari, Inter

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Features in Detail

### Language Toggle
- Instant switching between Nepali and English
- Saves preference in localStorage
- Updates all text content dynamically
- No page reload required

### News System
- JSON-based data storage
- Dynamic rendering with JavaScript
- Category filtering
- Featured news highlighting
- Responsive news cards

### Admin Panel
- Password-protected access
- Bilingual news entry
- Category selection
- Image and video support
- localStorage integration
- Instant publishing

### Contact Form
- Name, email, message fields
- Client-side validation
- EmailJS integration
- Success/error notifications
- Responsive design

## Customization

### Changing Colors
Edit `css/style.css`:
```css
:root {
  --primary-red: #DC143C;    /* Change main red color */
  --primary-blue: #1E3A8A;   /* Change main blue color */
  --dark-blue: #0F172A;      /* Change dark blue */
}
```

### Changing Admin Password
Edit `admin/admin.js`:
```javascript
const ADMIN_PASSWORD = 'your-new-password';
```

### Adding News Categories
1. Update category translations in `js/news.js`
2. Add category option in `admin/index.html`
3. Add category filter in `news.html`

## Deployment

### Option 1: Static Hosting (Recommended)
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect GitHub repo
- **GitHub Pages**: Push to repository
- **Firebase Hosting**: Use Firebase CLI

### Option 2: Traditional Hosting
1. Upload all files to your web server
2. Ensure proper file permissions
3. Configure EmailJS credentials
4. Test all functionality

### Pre-Deployment Checklist
- [ ] Update EmailJS credentials
- [ ] Change admin password
- [ ] Update contact information
- [ ] Add real news content
- [ ] Test on multiple devices
- [ ] Verify all links work
- [ ] Check image loading
- [ ] Test contact form

## Performance Optimization

- Images are lazy-loaded
- Minimal external dependencies
- Optimized CSS and JavaScript
- Efficient DOM manipulation
- localStorage for data caching

## Security Notes

⚠️ **Important**:
- Current admin authentication is client-side only
- For production, implement server-side authentication
- Use HTTPS in production
- Regularly update dependencies
- Backup news data regularly

## Troubleshooting

### News not loading
- Check browser console for errors
- Verify `news.json` is valid JSON
- Clear browser cache

### Language toggle not working
- Ensure JavaScript is enabled
- Check for console errors
- Verify data attributes are present

### Contact form not sending
- Verify EmailJS credentials
- Check internet connection
- Review browser console for errors

### Admin panel access issues
- Clear sessionStorage
- Verify correct password
- Check browser compatibility

## Future Enhancements

Potential features for future versions:
- Backend database integration
- User authentication system
- Comment system
- Social media sharing
- Search functionality
- Newsletter subscription
- Analytics integration
- Multi-language support (beyond Nepali/English)

## Contributing

This is a production-ready website. For modifications:
1. Test changes locally
2. Verify responsive design
3. Check both language versions
4. Update documentation

## License

© 2026 Divya News. All rights reserved.

## Support

For questions or support:
- Email: info@divyanews.com
- Facebook: [Divya News](https://www.facebook.com/share/17PP6CAA9P/)

## Credits

- Design: Custom design inspired by modern news portals
- Fonts: Google Fonts (Mukta, Noto Sans Devanagari, Inter)
- Icons: Font Awesome
- Email Service: EmailJS

---

**Built with ❤️ for Divya News**

**Version**: 1.0.0  
**Last Updated**: February 3, 2026
