# Excellence Academy - School Website

A modern, responsive school website built with HTML5, CSS3, and JavaScript. This is a complete, production-ready website for any educational institution.

## 📁 Project Structure

```
school-website/
├── index.html                 # Homepage
├── about.html                # About Us page
├── academics.html            # Academics page
├── admissions.html           # Admissions page
├── student-life.html         # Student Life & Activities
├── contact.html              # Contact Us page
├── css/
│   └── style.css            # Main stylesheet
├── js/
│   └── script.js            # JavaScript functionality
└── README.md                # This file
```

## 🎨 Pages Included

### 1. **Homepage (index.html)**
- Hero banner with call-to-action buttons
- Quick statistics about the school
- Latest news and announcements
- Features/highlights section
- Call to action section
- Responsive footer

### 2. **About Us (about.html)**
- School history and story
- Mission and vision statements
- Core values
- Leadership team information

### 3. **Academics (academics.html)**
- Curriculum overview for different levels
- Teaching methodology
- Faculty directory
- Assessment methods
- Different subject streams

### 4. **Admissions (admissions.html)**
- Step-by-step admission process
- Required documents
- Fee structure (with table)
- Online admission form
- Important dates and timeline

### 5. **Student Life (student-life.html)**
- Sports programs and facilities
- Student clubs and organizations
- Cultural and annual events
- Photo gallery
- Student support services

### 6. **Contact Us (contact.html)**
- Contact information (phone, email, address)
- Contact form
- Office hours
- Map placeholder
- FAQ section

## 🎯 Features

- ✅ **Fully Responsive Design** - Works on all devices (mobile, tablet, desktop)
- ✅ **Modern UI/UX** - Clean, professional, and user-friendly interface
- ✅ **Easy Navigation** - Sticky header with smooth navigation
- ✅ **Forms** - Contact and admission forms with validation
- ✅ **CSS Grid & Flexbox** - Modern layout techniques
- ✅ **Smooth Animations** - Scroll animations and transitions
- ✅ **Color Scheme** - Professional blue and gold theme
- ✅ **Accessible** - Semantic HTML for better accessibility

## 🎨 Color Scheme

- **Primary Blue**: `#1e3c72` (headers, buttons)
- **Secondary Blue**: `#2a5298` (accents)
- **Gold**: `#ffc107` (highlights, borders)
- **Background**: `#f8f9fa` (light gray)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🚀 How to Use

1. **Extract all files** to a folder
2. **Open `index.html`** in a web browser
3. **Navigate** through different pages using the menu

## 💻 Customization Guide

### Change School Name
Find and replace "Excellence Academy" with your school name in all HTML files.

### Update Colors
Edit the CSS in `css/style.css`:
```css
/* Change primary color */
background: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
```

### Update Contact Information
Edit the footer and contact page in each HTML file:
- Phone: `+1 (555) 123-4567`
- Email: `info@excellenceacademy.edu`
- Address: `123 Education Lane, City, State 12345`

### Add Logo
Add an image file to the `assets/images/` folder and update the header:
```html
<img src="assets/images/logo.png" alt="School Logo" class="logo-img">
```

### Add Background Images
The placeholder images (`https://via.placeholder.com/`) can be replaced with actual images:
```html
<!-- Replace -->
background: url('path/to/image.jpg') center/cover;

<!-- Or use local images -->
background: url('../assets/images/hero-bg.jpg') center/cover;
```

## 📝 Form Integration

The contact and admission forms currently show a success alert. To make them functional:

**Option 1: Use Formspree** (Free, No backend needed)
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

**Option 2: Use Firebase** (Requires setup)
- Add Firebase SDK to `script.js`
- Collect form data and send to Firestore

**Option 3: Use Backend Service** (Node.js, PHP, Python, etc.)
- Create an API endpoint
- Update form action to point to your backend

## 🔧 JavaScript Features

- Form validation
- Email validation
- Active navigation highlighting
- Scroll animations
- Smooth scrolling for anchor links
- Intersection Observer for animations

## 🌐 Deployment

### Deploy to GitHub Pages (Free)
1. Create a GitHub repository
2. Push all files to the repository
3. Enable GitHub Pages in repository settings
4. Your site will be live at `username.github.io/repo-name`

### Deploy to Other Platforms
- **Netlify**: Drag and drop folder
- **Vercel**: Connect GitHub repository
- **AWS S3**: Upload files to S3 bucket
- **Traditional Hosting**: Upload files via FTP

## 🔐 Security Notes

- Current forms don't store data (add backend for functionality)
- No user authentication (add if needed)
- All content is public (password protect if needed)

## 📄 SEO Optimization

Add meta descriptions to each page:
```html
<meta name="description" content="Excellence Academy provides quality education...">
<meta name="keywords" content="school, education, academy, admissions">
```

Add to `<head>`:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="author" content="Your Name">
```

## 🐛 Browser Compatibility

- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- IE 11 (Limited support)

## 📞 Getting Help

For issues or questions:
- Check browser console for errors (F12)
- Verify file paths are correct
- Ensure all CSS and JS files are properly linked
- Test on different browsers

## 📜 License

This template is free to use and modify for your school or educational institution.

## 🎓 Tips for Further Enhancement

1. Add a blog section for news and updates
2. Integrate Google Map for location
3. Add teacher login portal
4. Add student portal with grades/assignments
5. Implement online fee payment
6. Add social media integration
7. Set up email newsletters
8. Add chat support widget

---

**Made with ❤️ for Education**

Last Updated: 2025
