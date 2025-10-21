# 🔐 Modern Authentication Platform

![App Preview](https://images.unsplash.com/photo-1614064641938-3bbee52c42c7?w=1200&h=300&fit=crop&auto=format)

A sophisticated authentication and user management platform featuring modern login/signup flows, secure authentication, and dynamic user profiles powered by Cosmic CMS.

## ✨ Features

- 🔐 **Secure Authentication** - Complete login/signup system with email validation
- 🌐 **Google Sign-in** - Optional social authentication integration
- 👤 **User Profiles** - Beautiful profile cards with avatars and bios
- ⚙️ **Dynamic Settings** - Authentication configuration from Cosmic CMS
- 📱 **Fully Responsive** - Mobile-first design for all screen sizes
- 🎨 **Modern UI** - Clean, professional interface with smooth animations
- 🔒 **Password Requirements** - Configurable password validation rules
- ✉️ **Email Verification** - Optional email verification flow
- 📊 **User Management** - Admin dashboard for user status control
- 🖼️ **Optimized Images** - imgix integration for fast profile picture loading

## 🚀 Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=68f73758a0601497d624eb56&clone_repository=68f7396d278bb75aded0558e)

## 📝 Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "hey clone this and add login page with this ui theme and add authentication also and use which ever database u like"

### Code Generation Prompt

> "Based on the content model I created for 'hey clone this and add login page with this ui theme and add authentication also and use which ever database u like', now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies Used

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Cosmic
- **Image Optimization**: imgix
- **Authentication**: Custom implementation with bcrypt
- **Icons**: Lucide React
- **Runtime**: Bun

## 📋 Prerequisites

- Node.js 18+ or Bun installed
- A Cosmic account with bucket access
- Basic knowledge of React and Next.js

## 🚀 Getting Started

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd modern-auth-platform
```

2. **Install dependencies**
```bash
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. **Run the development server**
```bash
bun run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Cosmic SDK Examples

### Fetching Authentication Settings

```typescript
import { cosmic } from '@/lib/cosmic'

// Get authentication settings (singleton)
const { object: authSettings } = await cosmic.objects
  .findOne({
    type: 'auth-settings',
    slug: 'authentication-settings'
  })
  .props(['id', 'title', 'metadata'])

// Access settings
const welcomeMessage = authSettings.metadata.welcome_message
const allowGoogle = authSettings.metadata.allow_google_signin
const requirements = authSettings.metadata.password_requirements
```

### Fetching Users

```typescript
// Get all users
const { objects: users } = await cosmic.objects
  .find({ type: 'users' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Get a specific user by slug
const { object: user } = await cosmic.objects
  .findOne({
    type: 'users',
    slug: 'john-doe'
  })
  .props(['id', 'title', 'metadata'])
```

### Creating a New User

```typescript
const newUser = await cosmic.objects.insertOne({
  type: 'users',
  title: 'Jane Smith',
  slug: 'jane-smith',
  metadata: {
    full_name: 'Jane Smith',
    email: 'jane.smith@example.com',
    bio: 'Product designer and UX enthusiast',
    account_status: true
  }
})
```

### Updating User Status

```typescript
await cosmic.objects.updateOne(userId, {
  metadata: {
    account_status: false
  }
})
```

## 🔌 Cosmic CMS Integration

This application uses Cosmic as a headless CMS for:

1. **Authentication Settings** (Singleton)
   - Welcome messages and subtitles
   - Google Sign-in toggle
   - Email verification requirements
   - Password validation rules

2. **Users Collection**
   - User profiles with full names and emails
   - Profile pictures (file metafield)
   - Bio information
   - Account status toggle

### Content Structure

**Auth Settings Object Type:**
- Welcome Message (text)
- Welcome Subtitle (text)
- Allow Google Sign-in (switch)
- Require Email Verification (switch)
- Password Requirements (textarea)

**Users Object Type:**
- Full Name (text, required)
- Email Address (text with validation, required)
- Profile Picture (file, image only)
- Bio (textarea)
- Account Status (switch)

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Deploy to Netlify

1. Push your code to GitHub
2. Import your repository in Netlify
3. Add environment variables in Netlify dashboard
4. Set build command: `bun run build`
5. Set publish directory: `.next`
6. Deploy

### Environment Variables for Production

Make sure to set these in your hosting platform:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## 📱 Features Walkthrough

### Authentication Flow
1. Users land on the login page with dynamic welcome message
2. Can toggle between login and signup modes
3. Password validation based on CMS requirements
4. Optional Google Sign-in (configurable via CMS)
5. Email verification option (configurable via CMS)

### User Management
1. Admin dashboard displays all registered users
2. Profile cards show avatars, names, emails, and bios
3. Toggle user account status directly from dashboard
4. Responsive grid layout adapts to screen size

### Profile Display
1. Optimized profile pictures using imgix
2. Hover effects for interactive feedback
3. Account status badges
4. Professional card-based layout

## 🎨 Customization

### Styling
All styles use Tailwind CSS. Customize colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

### Authentication Settings
Update authentication behavior directly in Cosmic CMS dashboard without code changes.

### User Fields
Add or modify user fields in Cosmic CMS to extend user profiles automatically.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Support

For issues or questions:
- Check the [Cosmic documentation](https://www.cosmicjs.com/docs)
- Review the code comments for implementation details
- Open an issue in the repository

---

Built with ❤️ using [Cosmic](https://www.cosmicjs.com) headless CMS

<!-- README_END -->