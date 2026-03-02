# Homelab Homepage Setup Guide

This is a beautiful neubrutalism-styled configurable homepage for your homelab with password-protected admin access.

## Features

- **Beautiful Neubrutalism Design**: Bold borders, thick typography, and geometric layouts
- **Configurable Links**: Add, edit, delete, and reorder your homelab services through the admin UI
- **Password Protected**: Simple admin panel requires a password
- **Persistent Configuration**: All settings stored in `config.json`
- **Responsive Design**: Works on desktop, tablet, and mobile

## Getting Started

### Installation

1. Use the shadcn CLI to install this project:
```bash
npx shadcn-ui@latest init -d
# Follow the prompts and when done:
npx shadcn-ui@latest add button card input
```

Or manually install dependencies:
```bash
pnpm install
```

### Configuration

#### 1. Set Admin Password

The default password is `homelab`. To change it:

1. Generate a bcrypt hash of your new password using an online tool or Node:
```bash
node -e "console.log(require('bcryptjs').hashSync('your-new-password', 10))"
```

2. Update the `ADMIN_PASSWORD_HASH` in `/app/api/auth/route.ts`

Or set it via environment variable:
```bash
ADMIN_PASSWORD_HASH=your_bcrypt_hash
```

#### 2. Edit config.json

The `config.json` file stores your services. Default structure:
```json
{
  "title": "My Homelab",
  "links": [
    {
      "id": "1",
      "name": "Service Name",
      "url": "https://service.local:port",
      "icon": "emoji"
    }
  ]
}
```

You can edit this file directly or use the admin panel.

## Usage

### Home Page
- Visit `/` to see all your configured services
- Click any service card to open it in a new tab
- Click "Admin" button to access the admin panel

### Admin Panel
1. Go to `/admin/login`
2. Enter your admin password (default: `homelab`)
3. Manage your services:
   - **Add**: Click "Add Service"
   - **Edit**: Click "Edit" button on a service
   - **Delete**: Click "Delete" button
   - **Reorder**: Use up/down arrows
   - **Save**: Click "Save All Changes"

### Service Configuration

Each service needs:
- **Icon**: Single emoji (🖥️ 🎬 📺 🏠 etc.)
- **Name**: Display name
- **URL**: Full URL to the service (including protocol and port if needed)

## Styling

The homepage uses a **neubrutalism** design system:
- Dark background with high contrast
- Thick 2-4px borders on all interactive elements
- Bold, heavyweight fonts
- No rounded corners (sharp geometric shapes)
- Large padding and generous spacing
- Hover states with color transitions

Design tokens are defined in `app/globals.css` using CSS custom properties.

## File Structure

```
├── config.json              # Service configuration
├── app/
│   ├── page.tsx            # Homepage
│   ├── admin/
│   │   ├── page.tsx        # Admin dashboard
│   │   └── login/
│   │       └── page.tsx    # Admin login
│   ├── api/
│   │   ├── auth/
│   │   │   └── route.ts    # Password verification
│   │   └── config/
│   │       └── route.ts    # Config read/write
│   └── globals.css         # Neubrutalism theme
└── components/
    └── link-card.tsx       # Service card component
```

## Security Notes

1. **Local Access Only**: Design for trusted local network access
2. **Simple Auth**: Uses session storage for auth token - suitable for local networks
3. **Config File**: Located outside public folder for security
4. **HTTPS Recommended**: Use HTTPS when exposing externally

## Customization

### Change Theme Colors
Edit `app/globals.css` to modify the CSS custom properties:
- `--background`: Main background
- `--foreground`: Main text
- `--card`: Card backgrounds
- `--primary`: Primary buttons
- `--border`: Border color

### Change Typography
Modify font settings in `app/layout.tsx` and update `tailwind.config.ts`

### Adjust Grid Layout
Edit the grid in `app/page.tsx`:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

Change `lg:grid-cols-3` to show more/fewer columns on large screens.

## Troubleshooting

**Admin login shows "Invalid password"**
- Make sure you're using the correct password
- Check that `ADMIN_PASSWORD_HASH` is set correctly

**Changes don't persist**
- Ensure `config.json` has write permissions
- Check browser console for API errors

**Services not loading**
- Verify URLs are correct and accessible
- Check network tab in browser dev tools
- Ensure services are running on your network

## License

Free to use and modify for your homelab!
