# Modern Academy - Complete School Website

A professional, responsive school website built with HTML5, CSS3, and vanilla JavaScript. Perfect for any educational institution looking for a modern web presence.

## 📁 Project Structure

```
modern-academy/
│
├── index.html              # Home page
├── about.html              # About page
├── academics.html          # Academics page
├── admissions.html         # Admissions page
├── gallery.html            # Gallery page
├── contact.html            # Contact page
│
├── css/
│   └── main.css           # Main stylesheet (complete styling)
│
├── js/
│   └── main.js            # JavaScript functionality
│
└── README.md              # This file
```

## 🚀 Quick Start Guide

### 1. **Create Project Folder**
   - Create a folder named `modern-academy` (or any name you prefer)
   - Place all the HTML files in the root directory
   - Create two subfolders: `css` and `js`
   - Place `main.css` in the `css` folder
   - Place `main.js` in the `js` folder

### 2. **Open in Browser**
   - Right-click on `index.html`
   - Select "Open with" → Choose your browser
   - Or drag and drop `index.html` into your browser
   - Or press `Ctrl+O` and browse to `index.html`

### 3. **Using VS Code**
   ```
   1. Open VS Code
   2. File → Open Folder → Select the project folder
   3. Right-click on index.html
   4. Select "Open with Live Server" (if extension installed)
   5. Or use F5 to open in browser
   ```

### 4. **Install Live Server Extension (Optional)**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install the extension by Ritwick Dey
   - Right-click on index.html and select "Open with Live Server"

## 📄 File Descriptions

### HTML Pages

#### **index.html** - Home Page
- Hero section with welcome message
- 6 highlight cards showcasing school features
- Statistics section
- Complete footer with quick links
- Fully responsive design

#### **about.html** - About Page
- School history and background
- Mission and vision statements
- 6 core values with descriptions
- Principal's message
- School achievements section

#### **academics.html** - Academics Page
- Classes offered (Primary to Senior Secondary)
- School facilities details
- Teaching methodology
- Faculty information
- Assessment methods

#### **admissions.html** - Admissions Page
- Admission process (4 steps)
- Required documents
- Fee structure (with table)
- Complete admission form
- Important dates and scholarships

#### **gallery.html** - Gallery Page
- Grid gallery of school images with hover effects
- Interactive image overlays
- Recent events section
- 6 event cards with icons

#### **contact.html** - Contact Page
- School address and contact details
- Contact form with validation
- FAQ section (8 questions)
- Map location placeholder
- Office hours and contact information

### Stylesheet

#### **css/main.css** - Main Stylesheet (1000+ lines)
Includes:
- Global styles and resets
- Header and navigation styling
- Hero section with animations
- Responsive grid layouts
- Card components
- Form styling and animations
- Footer styling
- Mobile-first responsive design
- Custom animations and transitions
- Color scheme: Blue (#1a5490) and Gold (#ffc107)

### JavaScript

#### **js/main.js** - Interactivity
Features:
- Form validation and submission
- Active navigation highlighting
- Smooth scrolling
- Intersection observer animations
- Gallery modal functionality
- Button animations
- Mobile responsiveness detection
- Keyboard accessibility
- Success/error messages
- Number animation on scroll

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: `#1a5490` (headers, buttons)
- **Dark Blue**: `#0d2d4a` (dark accents)
- **Gold**: `#ffc107` (highlights, borders)
- **Light Gray**: `#fafafa` (background)
- **White**: `#ffffff` (cards)

### Typography
- Font Family: Segoe UI, Tahoma, Geneva, Verdana
- Line Height: 1.6
- Professional and readable

### Responsiveness
- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px - 1199px (adjusted layout)
- **Mobile**: 480px - 767px (single column)
- **Small Mobile**: Below 480px (minimal layout)

## ⚙️ Features Included

✅ **Fully Responsive Design** - Works on all devices
✅ **Modern UI/UX** - Clean and professional interface
✅ **Smooth Animations** - Scroll animations and transitions
✅ **Form Validation** - Client-side validation for forms
✅ **Interactive Elements** - Hover effects and modal windows
✅ **Sticky Navigation** - Navigation stays visible while scrolling
✅ **Accessibility** - Semantic HTML and keyboard navigation
✅ **SEO Ready** - Proper HTML structure for search engines
✅ **Fast Loading** - Optimized CSS and JavaScript
✅ **Cross-browser** - Works in all modern browsers

## 🔧 Customization Guide

### Change School Name
Find and replace "Modern Academy" with your school name in all HTML files:
```html
<span>Your School Name</span>
```

### Change Colors
Edit color values in `css/main.css`:
```css
/* Primary color */
background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);

/* Highlight color */
color: #YOUR_HIGHLIGHT_COLOR;
```

### Update Contact Information
In all HTML files, update footer and contact details:
- Address: 123 Education Street → Your Address
- Phone: +1 (555) 123-4567 → Your Phone
- Email: info@modernacademy.edu → Your Email

### Add Your Content
- Replace placeholder text with your school information
- Update statistics (students, teachers, etc.)
- Modify subject offerings and facilities
- Update principal's message
- Change admission timeline and fees

### Add Images
Replace colored placeholder divs with actual images:
```html
<!-- From this: -->
<div style="background: gradient..."></div>

<!-- To this: -->
<img src="path/to/image.jpg" alt="Description">
```

## 📱 Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ⚠️ IE 11 (Limited support)

## 🚀 Deployment Options

### 1. **GitHub Pages** (Free)
```
1. Create GitHub account
2. Create new repository
3. Push all files to repository
4. Enable GitHub Pages in settings
5. Site goes live at: username.github.io/repo-name
```

### 2. **Netlify** (Free)
```
1. Go to netlify.com
2. Sign up with GitHub
3. Connect your repository
4. Deploy automatically
```

### 3. **Vercel** (Free)
```
1. Go to vercel.com
2. Import your GitHub repository
3. Deploy with one click
```

### 4. **Traditional Hosting** (Paid)
```
1. Purchase domain and hosting
2. Upload files via FTP (FileZilla)
3. Update domain DNS settings
4. Website goes live
```

## 💡 Customization Tips

### Add More Sections
1. Create new HTML file in root directory
2. Copy header and footer from existing page
3. Add your content in the middle
4. Update navigation links to include new page

### Modify Forms
- Update form fields as needed
- Modify submissions handler in `main.js`
- Connect to backend using fetch API

### Add Database
- Use Firebase for backend without servers
- Use Node.js with MongoDB for custom backend
- Update `sendFormDataToServer()` function in `main.js`

### SEO Optimization
Add to `<head>` of each page:
```html
<meta name="description" content="Your school description">
<meta name="keywords" content="school, education, academy">
<meta name="author" content="Your Name">
```

## 📞 Support & Help

### Common Issues

**Images not loading?**
- Check file path is correct
- Use relative paths: `../images/photo.jpg`
- Ensure image files exist in correct folder

**Styles not applying?**
- Clear browser cache (Ctrl+F5)
- Check CSS file path in HTML
- Verify CSS syntax is correct

**Forms not working?**
- Check browser console (F12) for errors
- Verify form field names match JavaScript
- Ensure JavaScript file is linked correctly

**Mobile layout broken?**
- Check viewport meta tag in HTML head
- Verify CSS media queries
- Test in browser dev tools (F12 → Toggle device toolbar)

## 📜 License

This website template is free to use and modify for educational purposes. Feel free to customize it for your school.

## 🎓 Made with ❤️ for Education

This project was created to help schools establish their online presence with a modern, professional website.

---

## File Size Reference

- **CSS File**: ~15 KB
- **JavaScript File**: ~10 KB
- **Each HTML**: 8-15 KB
- **Total Size**: ~100 KB (without images)

## Performance Tips

1. Minify CSS and JavaScript in production
2. Optimize images (compress before uploading)
3. Use CDN for faster delivery
4. Enable caching in browser
5. Use lazy loading for images

## Future Enhancements

Consider adding:
- Student portal with login
- Online fee payment
- Digital library
- Admission portal
- Online classes (integration with Zoom/Meet)
- Blog section for news
- Alumni section
- Mobile app wrapper

---

**Last Updated**: 2025
**Version**: 1.0
**Status**: Production Ready

For questions or updates, feel free to modify and adapt this template to your needs!
