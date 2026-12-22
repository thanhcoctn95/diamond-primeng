# HRM Mono Frontend - Exploration Index

**Generated:** 2025-04-14  
**Project:** hrm-mono-frontend (Angular 20)  
**Status:** Complete Overview Ready for Development

---

## 📑 Documentation Files Generated

This exploration created **3 comprehensive documentation files** for the hrm-mono-frontend project:

### 1. **HRM_FRONTEND_OVERVIEW.md** (20 KB)
**Complete technical reference guide**

- **Framework & Tech Stack** — Angular 20, TypeScript, PrimeNG, Tailwind CSS, Axios, WebSocket
- **Dependencies Summary** — 13 production + 9 dev dependencies
- **Directory Structure** — 3-level deep hierarchy with all folders explained
- **All Pages & Routes** — 11 main pages + auth routes with descriptions
- **Key Components** — 11 page components + 26 shared UI components
- **Services & API Integration** — 14 API services + 5 utility services
- **Authentication & Security** — JWT flow, token refresh, AuthGuard
- **Environment Configuration** — Dev vs Production settings
- **Application Bootstrap** — App config and providers
- **Build & Deployment** — Docker, Nginx, static hosting
- **Architectural Patterns** — Standalone components, lazy loading, observables
- **File & Document Support** — PDF, Excel, Word, Charts
- **Real-time Features** — WebSocket, chat, notifications
- **Quick Links** — Key file paths for navigation
- **Summary Statistics** — Component count, service count, etc.

**Use this for:** Comprehensive understanding, onboarding, architecture reference

---

### 2. **HRM_FRONTEND_QUICK_SUMMARY.txt** (8 KB)
**Quick reference card**

- **Tech Stack Overview** — One-line descriptions of all technologies
- **Key Features Checklist** — 10+ feature highlights
- **Pages & Routes Table** — All routes with Vietnamese labels and purposes
- **Authentication Flow** — JWT management, token storage, refresh logic
- **Core Services List** — 14 API services with brief descriptions
- **Shared Components Breakdown** — 26 components organized by category
- **Environment Configuration** — Dev vs Production URLs
- **NPM Scripts** — Available development commands
- **Architecture Patterns** — 10 key design patterns used
- **Build & Deployment** — Build process and output locations
- **Statistics** — Component, service, and file counts
- **Real-time Features** — WebSocket and chat capabilities
- **Key Files to Know** — Essential file paths organized by function
- **Highlights** — 12 key achievements and features

**Use this for:** Quick reference, team onboarding, feature lookup, architecture overview

---

### 3. **HRM_FRONTEND_ARCHITECTURE.txt** (19 KB)
**Visual architecture diagrams**

- **Routing Hierarchy** — Complete route tree structure
- **Data Flow & HTTP Layer** — Request/response flow with interceptors
- **Authentication & Token Management** — Visual flow of JWT lifecycle
- **Service Architecture** — 4-layer architecture diagram with all services
- **Component Hierarchy** — Tree structure of all components
- **State Management** — localStorage and observable streams
- **Build & Deployment** — Build pipeline from source to production
- **Key Architectural Decisions** — 8 major design decisions explained
- **Technology Integration Map** — All technologies organized by layer

**Use this for:** Understanding data flow, API integration, component relationships, deployment process

---

## 🎯 Quick Navigation

### For Different Roles

**👨‍💼 Project Manager / Business Analyst**
→ Start with: **QUICK_SUMMARY.txt**
- Overview of all features (pages & routes)
- Technology stack summary
- Real-time capabilities
- Deployment options

**👨‍💻 Frontend Developer (New to Project)**
→ Start with: **QUICK_SUMMARY.txt** → **OVERVIEW.md**
- Understand tech stack and framework
- Learn about routing and components
- Study service layer architecture
- Review shared components library

**🏗️ Architect / Tech Lead**
→ Start with: **ARCHITECTURE.txt** → **OVERVIEW.md**
- Data flow and HTTP layer design
- Service architecture layers
- Authentication & security implementation
- Build & deployment pipeline

**🔧 DevOps / Deployment Engineer**
→ Focus on: **OVERVIEW.md** (sections 8, 11, 16)
- Environment configuration
- Build output structure
- Docker & Nginx setup
- Deployment procedures

**📝 Documentation Writer**
→ Reference: **OVERVIEW.md** (complete reference)
- All technical details
- File locations and structure
- API endpoints
- Configuration examples

---

## 📊 Project at a Glance

| Aspect | Details |
|--------|---------|
| **Framework** | Angular 20 (standalone components) |
| **Language** | TypeScript 5.8.3 (strict mode) |
| **UI Library** | PrimeNG v20 + Tailwind CSS v4.1 |
| **HTTP Client** | Axios v1.11.0 (custom wrapper) |
| **Real-time** | WebSocket (@stomp/stompjs) |
| **Pages** | 11 main pages (branches, employees, chat, etc.) |
| **Components** | 26 reusable shared UI components |
| **Services** | 14 API services + 5 utility services |
| **Authentication** | JWT with auto-refresh token handling |
| **Build Output** | dist/hrm-mono-frontend/ (static files) |
| **Deployment** | Docker + Nginx or static hosting |
| **Dev Server** | Port 4300 (npm start) |
| **API Backend** | localhost:8080/api/v1 (dev) |

---

## 🗺️ Directory Quick Reference

```
src/app/
├── config/               → Configuration files (auth.config.ts)
├── layout/               → Layout components (topbar, sidebar, etc.)
├── pages/                → 11 page modules
│   ├── branches/
│   ├── employees/
│   ├── departments/
│   ├── positions/
│   ├── roles/
│   ├── categories/
│   ├── documents/
│   ├── chat/
│   ├── tasks/
│   ├── notifications/
│   ├── audit-logs/
│   ├── auth/
│   └── pages.routes.ts
├── shared/               → Shared components & services
│   ├── components/       → 26 reusable UI components
│   ├── services/         → 5 utility services
│   ├── http/             → Axios client setup
│   ├── models/           → Type definitions
│   ├── utils/            → Utility functions
│   └── validators/       → Custom validators
├── services/             → 14 API services
├── guards/               → Route guards (auth.guard.ts)
├── models/               → App-wide types
├── app.routes.ts         → Root routing
├── app.config.ts         → Bootstrap config
└── app.component.ts      → Root component
```

---

## 🚀 Getting Started Commands

```bash
# Start development server (port 4300)
npm start

# Build for production
npm run build

# Watch mode development
npm run watch

# Run tests
npm test

# Format code
npm run format
```

---

## 🔑 Key Architectural Concepts

### 1. **Standalone Components** (Angular 20)
- No NgModules
- Components define their own dependencies
- Simpler, more modular approach

### 2. **Lazy Loading**
- Pages loaded on demand
- Auth routes separate from main app
- Reduces initial bundle size

### 3. **Observable Pattern** (RxJS)
- BehaviorSubject for state management
- switchMap for async operations
- Automatic subscription handling

### 4. **Service Layer**
- BaseService provides common functionality
- Each entity has dedicated service
- Clear separation of concerns

### 5. **Component Reusability**
- 26 shared UI components
- Consistent props interface
- Dialog service for dynamic rendering

### 6. **Token Management**
- JWT stored in localStorage
- Auto-refresh on 401
- Request queuing during refresh
- Axios interceptors for automation

---

## 📈 Statistics

- **Page Components:** 11
- **Shared Components:** 26
- **API Services:** 14
- **Utility Services:** 5
- **Layout Components:** 10
- **Routes:** 13+
- **Type Definitions:** 18+
- **Production Dependencies:** 13
- **Dev Dependencies:** 9
- **Total Source Files:** ~80+

---

## 🎨 UI Component Library (26 Components)

### Form Controls (8)
- CustomInput, CustomDropdown, CustomCheckbox
- CustomRadioGroup, CustomToggleSwitch
- CustomDate, CustomNumberInput, CustomButton

### Data Display (4)
- CustomTable (with sorting, pagination, filters)
- TableFilter, CustomTree, CustomTreeSelect

### File/Image (6)
- CustomFileUpload, MultiImageUpload, AvatarUpload
- ImagePreview, ImageViewer, FilePreview

### Dialogs (4)
- CommonDialog, CustomDialog, ViewDialog, MessageError

### Layout (3)
- CommonTabs, CustomPanel, ListDetailLayout

### Plus: NotificationToast

---

## 🔐 Security Features

- ✅ JWT-based authentication
- ✅ Access token + Refresh token
- ✅ Automatic token refresh (60-second buffer)
- ✅ Request interceptor for token injection
- ✅ 401 response handling with auto-refresh
- ✅ AuthGuard for route protection
- ✅ Permission-based UI rendering
- ✅ localStorage for secure token storage
- ✅ No credentials in CORS requests

---

## 🌐 Real-time Capabilities

- **WebSocket Support** via @stomp/stompjs
- **Real-time Chat** (ChatComponent)
- **Live Notifications** (WebSocket)
- **System Event Broadcasting** (WebSocket)
- **Message Queuing** during connection loss

---

## 📦 API Endpoints

All endpoints prefixed with: `{apiBaseUrl}/api/v1/`

### Authentication
- `POST /auth/login` — User login
- `POST /auth/refresh` — Refresh token
- `POST /auth/logout` — User logout
- `GET /auth/me` — Current user profile

### Data Entities
- `/branches/*` — Branch management
- `/employees/*` — Employee management
- `/departments/*` — Department management
- `/positions/*` — Position management
- `/roles/*` — Role management
- `/categories/*` — Category management
- `/documents/*` — Document management
- `/messages/*` — Chat messages (+ WebSocket)
- `/notifications/*` — Notifications
- `/audit-logs/*` — Audit logs
- `/files/*` — File upload/download

---

## 🛠️ Technology Layers

### Presentation Layer
- PrimeNG components
- Tailwind CSS styling
- Aura theme (dark mode)
- 26 reusable shared components

### Business Logic Layer
- 14 API services
- 5 utility services
- Reactive forms
- Custom validators

### HTTP Layer
- Axios HTTP client
- Request/response interceptors
- Token management
- Error handling

### Data Layer
- API endpoints (REST)
- WebSocket for real-time
- localStorage for client state
- RxJS observables

---

## 🚢 Deployment Options

### Option 1: Docker Containerization
```bash
# Build project
npm run build

# Dockerfile available
# Includes Nginx reverse proxy
```

### Option 2: Static Hosting
```bash
# Build static files
npm run build

# Upload dist/hrm-mono-frontend/ to:
# - Nginx / Apache
# - AWS S3 + CloudFront
# - Vercel / Netlify
# - Any static host
```

### Option 3: Development Server
```bash
npm start  # http://localhost:4300
```

---

## 📝 File Locations (Absolute Paths)

| Component | Path |
|-----------|------|
| **Project Root** | `/Users/thanhtq/Documents/project/app-script/emb/hrm-system/hrm-mono/hrm-mono-frontend` |
| **Source Code** | `/src` |
| **App Code** | `/src/app` |
| **Pages** | `/src/app/pages` |
| **Services** | `/src/app/services` |
| **Shared Components** | `/src/app/shared/components` |
| **HTTP Client** | `/src/app/shared/http/axios-client.ts` |
| **Root Routes** | `/src/app.routes.ts` |
| **Auth Config** | `/src/app/config/auth.config.ts` |
| **Build Output** | `/dist/hrm-mono-frontend` |
| **Package Config** | `/package.json` |
| **Angular Config** | `/angular.json` |

---

## 💡 Next Steps for Development

### Phase 1: Understand the Project
1. Read **QUICK_SUMMARY.txt** (5 min overview)
2. Explore `/src/app` directory structure
3. Review **OVERVIEW.md** (comprehensive reference)

### Phase 2: Study Key Files
1. `/src/app/pages/pages.routes.ts` — Understand routing
2. `/src/app/services/auth.service.ts` — Auth flow
3. `/src/app/shared/http/axios-client.ts` — HTTP setup
4. One page component (e.g., `/src/app/pages/branches/branches.component.ts`)

### Phase 3: Local Development
```bash
npm install            # Install dependencies
npm start             # Start dev server on port 4300
npm run lint          # Check code quality
npm run format        # Format code
```

### Phase 4: Development Workflow
1. Modify components/services
2. Test changes in browser
3. Run tests: `npm test`
4. Format code: `npm run format`
5. Build: `npm run build`

---

## 🔍 Finding Specific Information

**Q: Where are all the pages?**
A: `/src/app/pages/` — 11 page modules

**Q: How does authentication work?**
A: See **OVERVIEW.md** § 7 or **ARCHITECTURE.txt** (Auth diagram)

**Q: What shared components are available?**
A: See **QUICK_SUMMARY.txt** (Components section) or **OVERVIEW.md** § 5

**Q: How to add a new page?**
A: Create folder in `/src/app/pages/`, add component, update `/src/app/pages/pages.routes.ts`

**Q: How to call an API?**
A: Create service extending BaseService in `/src/app/services/`, inject into component

**Q: How to deploy?**
A: See **OVERVIEW.md** § 16 or **ARCHITECTURE.txt** (Build & Deployment section)

---

## 📞 Support Resources

- **Angular Docs:** https://angular.dev
- **PrimeNG Docs:** https://primeng.org
- **Tailwind CSS Docs:** https://tailwindcss.com
- **Axios Docs:** https://axios-http.com
- **TypeScript Docs:** https://www.typescriptlang.org

---

## ✅ Quick Checklist for Project Setup

- [ ] Read **QUICK_SUMMARY.txt** (overview)
- [ ] Review **ARCHITECTURE.txt** (understand data flow)
- [ ] Read **OVERVIEW.md** (comprehensive reference)
- [ ] Explore `/src/app` directory
- [ ] Run `npm install` to install dependencies
- [ ] Run `npm start` to start dev server
- [ ] Open browser to http://localhost:4300
- [ ] Review key services in `/src/app/services/`
- [ ] Study authentication flow in `auth.service.ts`
- [ ] Explore shared components in `/src/app/shared/components/`

---

**Generated:** 2025-04-14  
**Project:** hrm-mono-frontend v20.0.0  
**Status:** ✅ Complete Overview Ready

---

## 📎 Related Files

- **Main Overview:** `HRM_FRONTEND_OVERVIEW.md` (20 KB)
- **Quick Summary:** `HRM_FRONTEND_QUICK_SUMMARY.txt` (8 KB)
- **Architecture:** `HRM_FRONTEND_ARCHITECTURE.txt` (19 KB)

All files saved to project root: `/Users/thanhtq/Documents/project/app-script/emb/hrm-system/hrm-mono/hrm-mono-frontend/`

