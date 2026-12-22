# 📚 Angular Frontend Documentation Index

## Overview

Complete documentation for the Angular HRM System Admin UI frontend codebase.  
Generated: 2026-04-09

---

## 📄 Documentation Files

### 1. **START HERE** → [CODEBASE_OVERVIEW.md](./CODEBASE_OVERVIEW.md) (12 KB)
High-level architectural overview, component categories, and quick-start guide.

**What you'll find:**
- 🎯 Quick start for new developers
- 🏗️ Architecture and component hierarchy  
- 📦 All 22 components organized by category
- 🛠️ Services overview (5 total)
- 💡 Common patterns and best practices
- 🔧 Configuration examples
- 📖 Where to find things

**Read this if:** You're new to the project or want a high-level overview.

---

### 2. **API REFERENCE** → [COMPONENT_INVENTORY.md](./COMPONENT_INVENTORY.md) (31 KB)
Comprehensive API documentation for every component, service, model, and utility.

**What you'll find:**
- 📋 All 22 components with full API docs:
  - Inputs (@Input)
  - Outputs (@Output)
  - Methods and their signatures
  - ContentChild templates
- 🛠️ 5 Services with method signatures
- 📦 Model/Interface definitions
- 🏗️ Base component utilities
- 🔗 Component dependency graph

**Read this if:** You need to know exactly what props a component accepts or what methods it has.

**Sections:**
1. Form Input Components (CustomInputComponent, CustomDateComponent, etc.)
2. Table & Data Components (CustomTableComponent, TableFilterComponent)
3. Dialog & Modal Components
4. Image & File Upload Components
5. UI Utility Components
6. Models & Interfaces
7. Services
8. Base Component Class
9. Pages Using Components

---

### 3. **USAGE EXAMPLES** → [COMPONENT_USAGE_EXAMPLES.md](./COMPONENT_USAGE_EXAMPLES.md) (21 KB)
Practical code examples showing how to use each component type.

**What you'll find:**
- 💻 Code examples for every component type
- 📝 HTML templates
- 🔧 TypeScript implementations
- 🎯 Complete page example
- 📋 Import checklist
- 🚀 Common patterns (list with filters, edit dialog, confirm & delete, file upload)

**Read this if:** You want to see real code examples and copy-paste templates.

**Sections:**
1. Form Inputs (CustomInputComponent, CustomDateComponent, etc.)
2. Data Display (CustomTableComponent, TableFilterComponent)
3. Dialogs (CustomDialogComponent, CommonDialogService)
4. File Upload (AvatarUploadComponent, CustomFileUploadComponent, etc.)
5. Layout & Panels
6. Buttons & Utilities
7. Complete Page Example
8. Import Checklist

---

## 🎯 How to Use This Documentation

### Scenario 1: I'm new to this project
1. Read **CODEBASE_OVERVIEW.md** (10 min)
2. Skim **COMPONENT_INVENTORY.md** sections (10 min)
3. Look at **COMPONENT_USAGE_EXAMPLES.md** section 7 for complete page example (10 min)

### Scenario 2: I need to use CustomTableComponent
1. Find in **COMPONENT_INVENTORY.md** section 1.6 for full API
2. Check **COMPONENT_USAGE_EXAMPLES.md** section 2 for examples
3. Look at `/pages/` directory for real usage in other pages

### Scenario 3: I'm building a new list page
1. Copy example from **COMPONENT_USAGE_EXAMPLES.md** section 7
2. Use **ListDetailLayoutComponent** wrapper
3. Add **TableFilterComponent** for filters
4. Add **CustomTableComponent** for data
5. Add **CustomDialogComponent** for edit/create
6. Reference **COMPONENT_INVENTORY.md** for any component API details

### Scenario 4: I need to know what services exist
1. Go to **COMPONENT_INVENTORY.md** section 3
2. See all 5 services with their methods
3. Check **COMPONENT_USAGE_EXAMPLES.md** for usage patterns

### Scenario 5: I want to know the project architecture
1. Read **CODEBASE_OVERVIEW.md** sections "Architecture at a Glance"
2. Check component hierarchy diagram
3. Look at data flow examples

---

## 📊 Quick Reference

### Components Count
- **Total:** 22 standalone components
- **Form Inputs:** 5 (text, date, dropdown, checkbox, tree-select)
- **Data Display:** 2 (table, filter)
- **Dialogs:** 3 (custom, common, view)
- **File Upload:** 5 (avatar, single, multi, preview, viewer)
- **Layout/UI:** 7 (layout, panel, tabs, button, error, toast, tree)

### Services Count
- **Total:** 5 services
- CommonDialogService (dialogs)
- NotificationService (toasts)
- FileService (file upload)
- TreeNodeTransformerService (tree data)
- BaseService (utilities)

### Models Count
- **Dialog Models:** 6 interfaces + 2 constants
- **Table Filter Models:** 5 interfaces + 2 constant templates

---

## 🏗️ Component Hierarchy (Visual)

```
App
├── Pages (30+)
│   ├── Employees
│   ├── Branches
│   ├── Departments
│   └── ... (30+ total)
│
└── Shared Components (22)
    ├── Layout Components
    │   ├── ListDetailLayoutComponent
    │   ├── CustomPanelComponent
    │   └── CommonTabsComponent
    │
    ├── Form Input Components
    │   ├── CustomInputComponent
    │   ├── CustomDateComponent
    │   ├── CustomDropdownComponent
    │   ├── CustomCheckboxComponent
    │   └── CustomTreeSelectComponent
    │
    ├── Data Display
    │   ├── CustomTableComponent
    │   └── TableFilterComponent
    │
    ├── Dialog Components
    │   ├── CustomDialogComponent
    │   ├── CommonDialogComponent
    │   └── ViewDialogComponent
    │
    ├── File Upload
    │   ├── AvatarUploadComponent
    │   ├── CustomFileUploadComponent
    │   ├── MultiImageUploadComponent
    │   ├── ImagePreviewComponent
    │   └── ImageViewerComponent
    │
    └── UI Utilities
        ├── CustomButtonComponent
        ├── MessageErrorCustomComponent
        ├── NotificationToastComponent
        └── CustomTreeComponent
```

---

## 📍 File Organization

```
/admin-ui/src/app/
├── shared/
│   ├── components/          ← All 22 components
│   ├── services/            ← All 5 services
│   ├── models/              ← Dialog & table filter models
│   ├── base.component.ts    ← Base class for all pages
│   ├── utils/               ← Date, URL, validators utilities
│   ├── http/                ← axios-client configuration
│   ├── validators/          ← Custom validators
│   └── ...
│
├── pages/                   ← 30+ page implementations
│   ├── attendance/
│   ├── employees/
│   ├── branches/
│   └── ... (30+ total)
│
├── models/                  ← Domain models (Employee, Branch, etc.)
├── layout/                  ← Layout service
├── app.component.ts
└── app.routes.ts
```

---

## 🔑 Key Concepts

### 1. Standalone Components
All components use Angular's standalone API (`standalone: true`). No modules needed.

### 2. ControlValueAccessor
Form input components implement `ControlValueAccessor` for integration with Reactive Forms.

### 3. Two-Way Binding
Many components support `[(ngModel)]` or `[(visible)]` for two-way binding.

### 4. Content Projection
Components use `<ng-content>` and `@ContentChild()` for template customization.

### 5. Responsive Design
Uses Tailwind CSS grid (12 columns) for responsive layouts. Mobile-aware drawer for filters.

### 6. Data Formatting
Automatic formatting for dates (dd/MM/yyyy), currency (vi-VN), numbers, and images.

---

## 🚀 Getting Started

### Step 1: Understand Architecture (10 min)
→ Read **CODEBASE_OVERVIEW.md**

### Step 2: Pick a Component (5 min)
→ Check **COMPONENT_INVENTORY.md** for full API

### Step 3: See Example Usage (5 min)
→ Find in **COMPONENT_USAGE_EXAMPLES.md**

### Step 4: Look at Real Page (10 min)
→ Browse `/pages/` directory

### Step 5: Build Your Page (30+ min)
→ Copy example structure and adapt

---

## ✅ Documentation Quality

- ✅ **Complete:** All 22 components documented
- ✅ **Accurate:** Read directly from source code
- ✅ **Practical:** Real code examples included
- ✅ **Organized:** Grouped by category with clear index
- ✅ **Searchable:** Full API documentation with clear naming
- ✅ **Maintainable:** All docs generated from actual code

---

## 🔗 External Resources

- **PrimeNG Docs:** Components based on PrimeNG 18+
- **Angular Docs:** Standalone components, reactive forms
- **Tailwind CSS:** Utility-first CSS framework
- **RxJS:** Reactive programming with Observables

---

## 📝 Document Maintenance

These documents are generated from the actual source code. When components are updated:
1. Check if API changed (inputs, outputs, methods)
2. Update **COMPONENT_INVENTORY.md** section 1 (Components)
3. Add/update example in **COMPONENT_USAGE_EXAMPLES.md**
4. Update count in **CODEBASE_OVERVIEW.md** if adding new component

---

## 🎓 Learning Path

**Beginner:**
1. CODEBASE_OVERVIEW.md (architectural overview)
2. COMPONENT_USAGE_EXAMPLES.md section 7 (complete example)
3. Create simple list page with CustomTableComponent

**Intermediate:**
1. COMPONENT_INVENTORY.md (detailed API reference)
2. COMPONENT_USAGE_EXAMPLES.md (all component examples)
3. Create list+edit page with CustomDialogComponent

**Advanced:**
1. Explore base.component.ts for utilities
2. Study service implementations
3. Extend with custom components
4. Optimize with lazy loading, image caching

---

## 💡 Pro Tips

1. **Always inherit from BaseComponent** for date/table/form utilities
2. **Use getDefaultTableConfig()** instead of manual config
3. **Use CommonDialogService** instead of raw PrimeNG dialogs
4. **Use TreeNodeTransformerService** for API → TreeNode conversion
5. **Enable lazy loading** on tables for better performance
6. **Use frozen columns** for IDs and actions
7. **Always provide error messages** with MessageErrorCustomComponent
8. **Use filter auto-search** for better UX

---

## 📞 Questions?

| Question | Answer | File |
|----------|--------|------|
| What components exist? | See categories | CODEBASE_OVERVIEW.md |
| What props does X have? | Full API | COMPONENT_INVENTORY.md |
| How do I use X? | Code example | COMPONENT_USAGE_EXAMPLES.md |
| How do I build a page? | Complete example | COMPONENT_USAGE_EXAMPLES.md #7 |
| What services exist? | All 5 documented | COMPONENT_INVENTORY.md #3 |
| What utilities are available? | All methods | COMPONENT_INVENTORY.md #4 |

---

## 🎉 You're Ready!

You now have:
- ✅ Complete component inventory
- ✅ Full API documentation
- ✅ Practical code examples
- ✅ Architecture overview
- ✅ Quick-start guide
- ✅ Best practices
- ✅ Configuration examples

**Happy coding!** 🚀

