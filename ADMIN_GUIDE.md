# Divya News Admin Guide

## Accessing the Admin Panel

1. Navigate to: `http://your-domain.com/admin/` or open `admin/index.html`
2. Enter the admin password: `#############`
3. Click "Login"

## Publishing News

### Step 1: Fill in News Details

After logging in, you'll see the news publishing form with the following fields:

#### Required Fields:
- **Title (Nepali)**: Enter the news headline in Nepali
  - Example: `संसदमा नयाँ विधेयक पेश`

- **Title (English)**: Enter the news headline in English
  - Example: `New Bill Presented in Parliament`

- **Description (Nepali)**: Full news article in Nepali
  - Write a detailed description of the news event

- **Description (English)**: Full news article in English
  - Translate the Nepali description to English

- **Category**: Select the appropriate category
  - Politics (राजनीति)
  - Society (समाज)
  - Business (व्यापार)
  - Sports (खेलकुद)
  - Technology (प्रविधि)

- **Image URL**: Enter the full URL of the news image
  - Example: `https://example.com/images/news-image.jpg`
  - Image should be at least 800x600px for best quality
  - Supported formats: JPG, PNG, WebP

#### Optional Fields:
- **Featured News**: Select "Yes" to make this news appear in the hero section
  - Only one featured news should be active at a time

- **Video URL**: YouTube embed URL (optional)
  - Example: `https://www.youtube.com/embed/VIDEO_ID`
  - Use the embed format, not the regular watch URL

### Step 2: Publish

1. Review all the information you've entered
2. Click the "Publish News" button
3. You'll see a success message confirming the news was published
4. The form will reset, ready for the next article

### Step 3: Verify

1. Click "Back to Website" to view the published news
2. The new article will appear at the top of the news list
3. Check both Nepali and English versions using the language toggle

## Managing Images

### Best Practices:
- **Image Size**: 1200x800px (3:2 ratio) recommended
- **File Size**: Keep under 500KB for fast loading
- **Format**: JPG for photos, PNG for graphics
- **Quality**: High quality but optimized for web

### Image Hosting Options:
1. **Upload to your server**: Place images in `assets/images/` folder
   - URL format: `assets/images/your-image.jpg`

2. **Use image hosting services**:
   - Imgur: https://imgur.com
   - Cloudinary: https://cloudinary.com
   - ImgBB: https://imgbb.com

3. **Use existing URLs**: Link to images already on the web
   - Make sure you have permission to use the image

## Video Embedding

### YouTube Videos:
1. Go to the YouTube video
2. Click "Share" → "Embed"
3. Copy the URL from the `src` attribute
4. Example: `https://www.youtube.com/embed/dQw4w9WgXcQ`

### Important Notes:
- Use the `/embed/` format, not `/watch?v=`
- Videos will appear as embedded players in the news article
- Leave blank if no video

## Technical Details

### How News Storage Works:
- Published news is stored in the browser's localStorage
- This allows immediate updates without server-side code
- News persists across browser sessions
- Each browser stores its own copy

### Limitations:
- localStorage has a ~5-10MB limit
- News is stored locally per browser
- For production, consider implementing a backend database

### Changing the Admin Password:
1. Open `admin/admin.js` in a text editor
2. Find the line: `const ADMIN_PASSWORD = 'divyanews2026';`
3. Change `'divyanews2026'` to your new password
4. Save the file

## Troubleshooting

### Problem: Can't login
- **Solution**: Make sure you're using the correct password: `divyanews2026`
- Check for typos and ensure caps lock is off

### Problem: News not appearing
- **Solution**: 
  - Clear your browser cache and reload
  - Check browser console for errors (F12)
  - Verify all required fields were filled

### Problem: Images not loading
- **Solution**:
  - Verify the image URL is correct and accessible
  - Check if the image URL starts with `http://` or `https://`
  - Try opening the image URL in a new browser tab

### Problem: Language not switching
- **Solution**:
  - Make sure both Nepali and English fields are filled
  - Check that you entered text in both language fields

## Best Practices

### Writing News:
1. **Be Accurate**: Verify all facts before publishing
2. **Be Concise**: Keep titles under 100 characters
3. **Be Balanced**: Present multiple perspectives
4. **Be Timely**: Publish news as soon as possible
5. **Be Professional**: Use proper grammar and spelling

### SEO Tips:
1. Use descriptive titles with relevant keywords
2. Write comprehensive descriptions (at least 150 words)
3. Choose appropriate categories
4. Use high-quality, relevant images
5. Update news regularly

### Content Guidelines:
1. Verify sources before publishing
2. Avoid sensationalism
3. Respect privacy and dignity
4. Follow journalistic ethics
5. Proofread before publishing

## Security Notes

⚠️ **Important Security Information**:

1. **Change the default password** immediately in production
2. The current authentication is client-side only (for demo purposes)
3. For production use, implement server-side authentication
4. Consider using HTTPS for secure connections
5. Regularly backup your news data

## Support

For technical support or questions:
- Email: admin@divyanews.com
- Check the README.md file for setup instructions
- Review the code comments in `admin/admin.js`

---

**Last Updated**: February 3, 2026
**Version**: 1.0.0
