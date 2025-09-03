# Nextra Usage Guide for Your Project

## Current Nextra Setup Status

Your project has **Nextra** and **@nextra/theme-docs** installed:
- `nextra@4.4.0` 
- `@nextra/theme-docs@4.3.0`

However, there's a **version mismatch issue** that needs to be resolved first.

## What is Nextra?

Nextra is a simple, powerful and flexible site generator built on top of Next.js. It's perfect for creating documentation websites, blogs, and static content with:

- 📝 **MDX Support**: Write content in Markdown with React components
- 🎨 **Beautiful Themes**: Pre-built themes for documentation and blogs
- ⚡ **Fast**: Built on Next.js with excellent performance
- 🔍 **Full-text Search**: Built-in search functionality
- 📱 **Responsive**: Works great on all devices
- 🌙 **Dark Mode**: Built-in dark/light theme switching

## Step-by-Step Setup Guide

### Step 1: Fix Version Compatibility

First, update your packages to compatible versions:

```bash
npm install nextra@latest @nextra/theme-docs@latest
```

Or use specific compatible versions:

```bash
npm install nextra@4.4.0 @nextra/theme-docs@4.4.0
```

### Step 2: Configure Next.js for Nextra

You already have `next.config.mjs` with basic Nextra setup, but it needs completion:

```javascript
// next.config.mjs
import nextra from 'nextra'

const withNextra = nextra({
  theme: '@nextra/theme-docs',
  themeConfig: './theme.config.jsx',
  // Optional: Enable static exports for GitHub Pages
  // output: 'export',
  // trailingSlash: true,
  // images: { unoptimized: true }
})

export default withNextra({
  // Add your Next.js config here
  reactStrictMode: true,
  swcMinify: true,
})
```

### Step 3: Create Theme Configuration

Create `theme.config.jsx` in your project root:

```jsx
// theme.config.jsx
export default {
  logo: <span>卿诗雨Book Documentation</span>,
  project: {
    link: 'https://github.com/your-username/qsynextjs'
  },
  docsRepositoryBase: 'https://github.com/your-username/qsynextjs/tree/main',
  useNextSeoProps() {
    return {
      titleTemplate: '%s – 卿诗雨Book'
    }
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="卿诗雨Book Documentation" />
      <meta property="og:description" content="Documentation for 卿诗雨Book" />
    </>
  ),
  sidebar: {
    titleComponent({ title, type }) {
      if (type === 'separator') {
        return <span className="cursor-default">{title}</span>
      }
      return <>{title}</>
    },
    defaultMenuCollapseLevel: 1,
    toggleButton: true
  },
  footer: {
    text: (
      <span>
        {new Date().getFullYear()} ©{' '}
        <a href="https://nextra.site" target="_blank">
          卿诗雨Book
        </a>
        .
      </span>
    )
  },
  // Add search functionality
  search: {
    placeholder: 'Search documentation...'
  },
  // Add edit link
  editLink: {
    text: 'Edit this page on GitHub →'
  },
  // Add feedback link
  feedback: {
    content: 'Question? Give us feedback →',
    labels: 'feedback'
  },
  // Dark mode
  darkMode: true,
  // Navigation
  navigation: {
    prev: true,
    next: true
  }
}
```

### Step 4: Create Documentation Structure

Create your documentation pages structure. You have two options:

#### Option A: Separate Docs App (Recommended)
Create a separate app route for documentation:

```
src/app/docs/
├── page.mdx          # Main docs page (/docs)
├── getting-started/
│   └── page.mdx      # Getting started (/docs/getting-started)
├── api/
│   └── page.mdx      # API docs (/docs/api)
├── guides/
│   └── page.mdx      # Guides (/docs/guides)
└── _meta.js          # Navigation configuration
```

#### Option B: Root-level Documentation
Use your existing pages structure:

```
pages/
├── index.mdx         # Home page
├── docs/
│   ├── index.mdx     # Docs home
│   ├── installation.mdx
│   └── usage.mdx
├── guides/
│   └── index.mdx
└── _meta.js
```

### Step 5: Create Your First Documentation Pages

Create `src/app/docs/page.mdx`:

```mdx
# 卿诗雨Book Documentation

Welcome to the official documentation for 卿诗雨Book!

## Features

- **User Authentication**: Secure login and registration
- **Profile Management**: Personal user profiles
- **Responsive Design**: Works on all devices

## Getting Started

<Cards>
  <Card href="/docs/installation" title="Installation" />
  <Card href="/docs/configuration" title="Configuration" />
  <Card href="/docs/deployment" title="Deployment" />
</Cards>

## Quick Example

```jsx
import { useAuth } from '@/context/authcontext'

export default function MyComponent() {
  const { session, status } = useAuth()
  
  if (status === 'loading') return <div>Loading...</div>
  if (status === 'unauthenticated') return <div>Please log in</div>
  
  return <div>Hello, {session?.user?.name}!</div>
}
```

## API Reference

Check out our [API documentation](/docs/api) for detailed information about available endpoints and methods.
```

### Step 6: Add Navigation Configuration

Create `src/app/docs/_meta.js`:

```javascript
export default {
  index: 'Introduction',
  'getting-started': 'Getting Started',
  installation: 'Installation',
  configuration: 'Configuration',
  api: {
    title: 'API Reference',
    type: 'separator'
  },
  users: 'User Management',
  authentication: 'Authentication',
  guides: 'Guides',
  deployment: 'Deployment'
}
```

### Step 7: Integration with Your Existing App

Since you already have an app with authentication, you can integrate Nextra in several ways:

#### Method 1: Documentation Subdirectory
Keep your main app routes (`/`, `/login`, `/[username]`) and add documentation under `/docs`:

```javascript
// In your existing navbar component, add:
<NavigationMenuItem>
  <NavigationMenuLink href="/docs" className={navigationMenuTriggerStyle()}>
    Documentation
  </NavigationMenuLink>
</NavigationMenuItem>
```

#### Method 2: Conditional Layout
Create a layout that switches between your main app and docs:

```jsx
// src/app/layout.tsx
import { AuthProvider } from '@/context/authcontext'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <AuthProvider>
          {/* Your existing navbar for non-docs pages */}
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
```

### Step 8: Advanced Nextra Features

#### Custom Components
Create custom MDX components in `components/mdx.jsx`:

```jsx
// components/mdx.jsx
export function Callout({ children, type = 'info' }) {
  return (
    <div className={`callout callout-${type}`}>
      {children}
    </div>
  )
}

export function Steps({ children }) {
  return <div className="steps">{children}</div>
}
```

Then use in your MDX files:

```mdx
<Callout type="warning">
  Make sure to update your environment variables before deployment!
</Callout>

<Steps>
### Step 1
Install the required packages.

### Step 2
Configure your settings.
</Steps>
```

#### Code Highlighting
Nextra supports advanced code highlighting:

````mdx
```jsx filename="components/UserProfile.tsx" {3,7-9}
export default function UserProfile() {
  const { session } = useAuth()
  
  return (
    <div>
      <h1>{session?.user?.name}</h1>
      <p>Email: {session?.user?.email}</p>
      <img src={session?.user?.image} alt="Avatar" />
    </div>
  )
}
```
````

### Step 9: Deployment Considerations

For static export (GitHub Pages, Netlify, etc.):

```javascript
// next.config.mjs
const withNextra = nextra({
  theme: '@nextra/theme-docs',
  themeConfig: './theme.config.jsx',
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true }
})
```

### Step 10: Common Use Cases for Your Project

1. **User Guide**: How to use your authentication system
2. **API Documentation**: Document your user management API
3. **Developer Guide**: Setup instructions for contributors
4. **Component Library**: Document your UI components
5. **Configuration Reference**: Environment variables and settings

## Example Documentation Structure for Your Project

```
docs/
├── index.mdx                 # Welcome & overview
├── getting-started/
│   ├── installation.mdx      # How to set up the project
│   ├── configuration.mdx     # Environment variables
│   └── first-steps.mdx       # Basic usage
├── authentication/
│   ├── overview.mdx          # Auth system overview
│   ├── login.mdx            # Login process
│   ├── registration.mdx     # User registration
│   └── session-management.mdx
├── user-profiles/
│   ├── viewing-profiles.mdx  # How [username] pages work
│   ├── editing-profiles.mdx  # Profile management
│   └── privacy.mdx          # Privacy settings
├── api/
│   ├── users.mdx            # User API endpoints
│   ├── authentication.mdx   # Auth API endpoints
│   └── rate-limiting.mdx    # API limits
├── components/
│   ├── navbar.mdx           # Navbar component docs
│   ├── avatar.mdx           # Avatar component docs
│   └── buttons.mdx          # Button components
└── deployment/
    ├── development.mdx       # Local development
    ├── production.mdx        # Production deployment
    └── environment.mdx       # Environment setup
```

## Troubleshooting

### Common Issues

1. **Version Mismatch**: Ensure Nextra and theme versions are compatible
2. **Build Errors**: Check that all MDX files have proper frontmatter
3. **Navigation Issues**: Verify `_meta.js` files are correctly configured
4. **Styling Conflicts**: Ensure Tailwind CSS doesn't conflict with Nextra styles

### Quick Commands

```bash
# Install compatible versions
npm install nextra@latest @nextra/theme-docs@latest

# Development
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

## Next Steps

1. Fix the version compatibility issue
2. Create your theme configuration
3. Set up your first documentation pages
4. Add navigation to your existing navbar
5. Start documenting your authentication system
6. Add API documentation for your user management features

Your documentation will be available at `/docs` alongside your existing application routes!