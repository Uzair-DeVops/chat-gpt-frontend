# ChatGPT Clone - Next.js Frontend

A modern, responsive chat application built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Built with shadcn/ui components and Tailwind CSS
- **Real-time Chat**: WebSocket integration for instant messaging
- **Authentication**: JWT-based authentication with refresh tokens
- **Responsive Design**: Mobile-first approach with dark/light themes
- **Type Safety**: Full TypeScript implementation
- **State Management**: Zustand for client state, React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Accessibility**: ARIA-compliant components and keyboard navigation

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   ├── profile/           # User profile pages
│   ├── settings/          # Settings pages
│   ├── admin/             # Admin pages
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── forms/             # Form components
│   ├── layout/            # Layout components
│   ├── features/          # Feature-specific components
│   └── common/            # Common components
├── lib/                   # Utility libraries
│   ├── auth/              # Authentication utilities
│   ├── db/                # Database utilities
│   ├── validations/       # Zod schemas
│   └── utils.ts           # General utilities
├── hooks/                 # Custom React hooks
│   ├── api/               # API-related hooks
│   ├── ui/                # UI-related hooks
│   └── forms/             # Form-related hooks
├── types/                 # TypeScript type definitions
│   ├── api/               # API types
│   ├── auth/              # Authentication types
│   ├── ui/                # UI types
│   └── common.ts          # Common types
├── utils/                 # Utility functions
│   ├── api/               # API utilities
│   ├── format/            # Formatting utilities
│   └── validation/        # Validation utilities
├── styles/                # Styling
│   ├── components/        # Component-specific styles
│   └── globals/           # Global styles
├── constants/             # Application constants
│   ├── api/               # API constants
│   ├── ui/                # UI constants
│   └── config.ts          # App configuration
├── contexts/              # React contexts
│   ├── auth/              # Authentication context
│   ├── theme/             # Theme context
│   └── app/               # App context
├── services/              # API services
│   ├── api/               # API client
│   ├── auth/              # Authentication service
│   └── storage/           # Storage service
└── store/                 # State management
    ├── slices/            # Zustand slices
    └── index.ts           # Store configuration
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: Zustand + React Query
- **Forms**: React Hook Form + Zod
- **Authentication**: JWT
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Testing**: Jest + React Testing Library + Playwright

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MySQL database

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chat-gpt-clone
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env.local
# Edit .env.local with your configuration
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run e2e` - Run end-to-end tests
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## 🎨 UI Components

The project uses a comprehensive set of UI components built with shadcn/ui:

- **Layout**: Sidebar, Header, Footer
- **Forms**: Input, Textarea, Select, Checkbox, Radio
- **Feedback**: Button, Loading Spinner, Toast, Alert
- **Navigation**: Tabs, Breadcrumb, Pagination
- **Data Display**: Table, Card, Badge, Avatar
- **Overlay**: Modal, Dialog, Popover, Tooltip

## 🔐 Authentication

The authentication system includes:

- JWT-based authentication
- Refresh token rotation
- Protected routes
- Role-based access control
- Password reset functionality
- Email verification

## 📱 Responsive Design

- Mobile-first approach
- Breakpoint system: sm, md, lg, xl, 2xl
- Touch-friendly interactions
- Optimized for all screen sizes

## 🌙 Theme Support

- Light and dark themes
- System theme detection
- Theme persistence
- Smooth transitions

## 🧪 Testing

- Unit tests with Jest and React Testing Library
- End-to-end tests with Playwright
- Component testing with Storybook
- Accessibility testing

## 📦 Deployment

The application can be deployed to:

- Vercel (recommended)
- Netlify
- AWS Amplify
- Docker containers

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.
