# Circle of Care 💙

A warm, compassionate web application where people can share photos of their loved ones who are unwell, along with their names and messages. Visitors can leave supportive comments, prayers, and words of encouragement to create a community of care and support.

![Circle of Care](https://img.shields.io/badge/React-18.3.1-blue) ![License](https://img.shields.io/badge/License-MIT-green) ![Status](https://img.shields.io/badge/Status-Live-brightgreen)

## 🌟 Features

- **Share Loved Ones**: Upload photos and share names with personal messages
- **Community Support**: Leave supportive comments, prayers, and words of encouragement
- **Warm Design**: Calming, respectful interface with soft colors and gentle animations
- **Responsive Layout**: Works beautifully on desktop, tablet, and mobile devices
- **Local Storage**: No backend required - data persists in your browser
- **Simple Navigation**: Easy-to-use interface focused on compassion

## 🚀 Live Demo

Visit the live application: [Circle of Care](https://your-demo-url.com)

## 🛠️ Tech Stack

- **Frontend**: React 18.3.1
- **Routing**: React Router v6
- **Styling**: CSS3 with custom properties
- **Build Tool**: Create React App
- **Storage**: Browser localStorage (no database required)

## 📦 Installation & Setup

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/circle-of-care.git
   cd circle-of-care
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 📱 How to Use

### Adding a Loved One
1. Click "Add Loved One" in the navigation
2. Enter the person's name
3. Add an optional short message about their situation
4. Provide a photo URL (hosted image link)
5. Submit to add them to the community

### Leaving Support
1. Click on any person's card from the home page
2. Scroll to the "Messages of Support" section
3. Enter your name (optional) and a supportive message
4. Submit to share your care with the community

## 🎨 Design Philosophy

Circle of Care is designed with compassion at its core:

- **Warm Colors**: Soft rose and gentle teal create a calming atmosphere
- **Respectful Layout**: Clean, uncluttered design that honors each person
- **Accessible**: High contrast, readable fonts, and keyboard navigation
- **Mobile-First**: Responsive design that works on all devices

## 🔧 Configuration

### Image Hosting
The app uses photo URLs for images. Recommended hosting services:
- [Imgur](https://imgur.com) - Free image hosting
- [Cloudinary](https://cloudinary.com) - Professional image management
- [Firebase Storage](https://firebase.google.com/products/storage) - Google's cloud storage

### Data Storage
Currently uses browser localStorage. For production deployment with multiple users, consider:
- [Firebase Firestore](https://firebase.google.com/products/firestore)
- [Supabase](https://supabase.com)
- [MongoDB Atlas](https://www.mongodb.com/atlas)

## 🚀 Deployment

### Netlify (Recommended)
1. Build the project: `npm run build`
2. Drag the `build` folder to [Netlify Drop](https://app.netlify.com/drop)
3. Your app is live!

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts: `"deploy": "gh-pages -d build"`
3. Run `npm run deploy`

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Guidelines
- Follow React best practices
- Maintain the warm, compassionate design theme
- Add comments for complex logic
- Test on multiple devices and browsers

## 📝 Roadmap

- [ ] Image upload functionality (drag & drop)
- [ ] User authentication and profiles
- [ ] Email notifications for new comments
- [ ] Admin moderation tools
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Progressive Web App (PWA) features

## 🐛 Known Issues

- Images must be hosted externally (URL-based)
- Data is stored locally (clearing browser data removes all submissions)
- No user authentication (all submissions are public)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💝 Acknowledgments

- Inspired by communities that come together during difficult times
- Built with love for families and friends supporting their loved ones
- Special thanks to the React community for excellent documentation

## 📞 Support

If you have questions or need help:

- Open an [issue](https://github.com/yourusername/circle-of-care/issues)
- Email: your-email@example.com
- Twitter: [@yourusername](https://twitter.com/yourusername)

---

**Made with 💙 for families everywhere**

*"In the circle of care, no one stands alone."*
