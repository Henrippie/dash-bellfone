# Bellfone-Dash: Component Specifications

**Versão:** 1.0
**Methodology:** Atomic Design (Atoms → Molecules → Organisms → Templates → Pages)
**Status:** PROPOSTO
**Owner:** Uma (UX Design Expert)

---

## 1. ATOMS (Base Components)

### 1.1 Button

**Purpose:** Interactive trigger for actions

#### Variants

| Variant | Background | Text | Border | Use Case |
|---------|-----------|------|--------|----------|
| **Primary** | Blue-500 | White | None | Main CTA, Export, Save |
| **Secondary** | Transparent | Gray-800 | Gray-300 | Secondary action |
| **Tertiary** | Transparent | Gray-600 | None | Low priority actions |
| **Danger** | Red-500 | White | None | Delete, Reset |
| **Success** | Green-500 | White | None | Confirm, Done |

#### Sizes

| Size | Height | Padding (H/V) | Font |
|------|--------|---------------|------|
| Small | 32px | 12px / 6px | 12px semi |
| Medium | 40px | 16px / 8px | 14px semi |
| Large | 48px | 20px / 12px | 16px semi |

#### States

```
Default:
  opacity: 100%
  cursor: pointer

Hover:
  opacity: 90%
  shadow: 0 2px 4px rgba(0,0,0,0.1)

Active/Pressed:
  opacity: 85%
  transform: scale(0.98)

Disabled:
  opacity: 50%
  cursor: not-allowed
  pointer-events: none

Loading:
  opacity: 80%
  content: spinner icon
  text: hidden
```

#### Props
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'success';
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
}
```

#### Examples
```tsx
// Primary CTA
<Button variant="primary" size="medium">
  Export Report
</Button>

// Danger action
<Button variant="danger" size="small">
  Delete Campaign
</Button>

// With icon
<Button icon={<Download />} variant="primary">
  Download
</Button>
```

---

### 1.2 Input Field

**Purpose:** Text entry for forms and filters

#### Variants

| Type | Input Type | Example |
|------|-----------|---------|
| Text | text | Campaign name |
| Email | email | user@example.com |
| Number | number | Spend amount |
| Date | date | Campaign start date |
| Search | search | Search campaigns |

#### States

```
Default:
  border: 1px #E5E7EB
  bg: white
  cursor: text

Focus:
  border: 2px #3B82F6
  bg: white
  outline: none
  box-shadow: 0 0 0 3px rgba(59,130,246,0.1)

Disabled:
  bg: #F9FAFB
  color: #9CA3AF
  cursor: not-allowed
  opacity: 60%

Error:
  border: 2px #EF4444
  bg: #FEF2F2
  color: #DC2626

Success:
  border: 2px #22C55E
  bg: #F0FDF4
  color: #15803D
```

#### Specs

```
Height: 40px
Padding: 8px 12px
Font: 14px regular
Border Radius: 8px
Min Width: 120px
Placeholder: gray-400, italic
```

#### Props
```typescript
interface InputProps {
  type: 'text' | 'email' | 'number' | 'date' | 'search';
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  error?: string;
  success?: boolean;
  icon?: React.ReactNode;
  label?: string;
}
```

---

### 1.3 Badge/Tag

**Purpose:** Display status, category, or label

#### Variants

| Type | Color | Use Case |
|------|-------|----------|
| Primary | Blue | Default status |
| Success | Green | Positive metric (↑ trend) |
| Error | Red | Negative metric (↓ trend) |
| Warning | Amber | Caution |
| Info | Blue | Information |

#### Specs

```
Height: 24px
Padding: 4px 8px
Font: 12px medium
Border Radius: 4px
Min Width: 24px (for single char)

Backgrounds:
  Primary: #DBEAFE (blue-100)
  Success: #DCFCE7 (green-100)
  Error: #FEE2E2 (red-100)
  Warning: #FEFCE8 (amber-100)
```

#### Props
```typescript
interface BadgeProps {
  variant: 'primary' | 'success' | 'error' | 'warning' | 'info';
  children: React.ReactNode;
  icon?: React.ReactNode;
}
```

#### Examples
```tsx
// Positive trend
<Badge variant="success">
  +12.5%
</Badge>

// Status
<Badge variant="warning">
  Pending
</Badge>
```

---

### 1.4 Icon

**Purpose:** Visual representation of concepts

#### Specs

```
Font: Lucide React
Default Size: 20px
Sizes: 16px, 20px, 24px, 32px
Color: Inherit from parent
Stroke Width: 2px
```

#### Common Icons

| Icon | Component | Use |
|------|-----------|-----|
| Download | Download | Export |
| Filter | Filter | Filtros |
| Search | Search | Busca |
| TrendingUp | TrendingUp | Positive metric |
| TrendingDown | TrendingDown | Negative metric |
| Calendar | Calendar | Date selector |
| Settings | Settings | Settings page |
| Menu | Menu | Mobile menu |

---

### 1.5 Text/Typography

**Purpose:** Display text in various hierarchy levels

#### Variants (From Design System Section 3)

| Type | Size | Weight | Use |
|------|------|--------|-----|
| Display | 32px | 700 | Page title |
| H1 | 28px | 700 | Section header |
| H2 | 24px | 700 | Subsection |
| H3 | 20px | 600 | Card title |
| Body Large | 16px | 400 | Primary content |
| Body Regular | 14px | 400 | Default text |
| Body Small | 12px | 400 | Secondary info |
| Caption | 12px | 500 | Labels, helper text |

---

## 2. MOLECULES (Combinations of Atoms)

### 2.1 Metric Card (KPI)

**Purpose:** Display key performance indicator

#### Layout

```
┌─────────────────────────┐
│ Label (12px gray)       │ ← Helper text
│ Value (28px bold)       │ ← Main number
│ +12.5% | vs last month  │ ← Delta + context
└─────────────────────────┘
```

#### Specs

```
Background: white
Border: 1px #E5E7EB
Border Radius: 8px
Padding: 16px
Shadow: 0 1px 2px rgba(0,0,0,0.05)
Hover: bg-gray-50, shadow increase
```

#### Props
```typescript
interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  delta?: {
    percent: number;
    direction: 'up' | 'down';
    label: string;
  };
  chart?: React.ReactNode; // optional sparkline
}
```

#### Example

```tsx
<MetricCard
  label="Total Spend"
  value={12450}
  unit="USD"
  delta={{ percent: 12.5, direction: 'up', label: 'vs last month' }}
/>
```

---

### 2.2 Form Field

**Purpose:** Label + Input + Helper/Error text

#### Layout

```
Label (12px, gray-700)
↓
Input (40px)
↓
Helper text (12px, gray-500) OR Error message (12px, red-500)
```

#### Spacing

```
Label to Input: 4px
Input to Helper: 4px
```

#### Props
```typescript
interface FormFieldProps {
  label: string;
  required?: boolean;
  input: React.ReactNode; // Input component
  helper?: string;
  error?: string;
}
```

---

### 2.3 Search/Filter Bar

**Purpose:** Consolidated filtering interface

#### Layout (Desktop)

```
[Search...] | [Date picker] | [Account ▼] | [Filter ▼] | [Export]
```

#### Layout (Mobile)

```
[Search...]
[Date picker | Account ▼ | Filter ▼]
```

#### Specs

```
Height: 56px (desktop), 48px (mobile)
Background: white
Border-bottom: 1px #E5E7EB
Padding: 12px 16px
Position: sticky top-0 (below header)
Gap: 12px

Components:
  - Search Input (flex: 1)
  - Date picker (200px)
  - Account dropdown (150px)
  - Filter button (icon)
  - Export button (primary, 40px)
```

---

### 2.4 Table Row

**Purpose:** Display data in tabular format

#### Layout

```
[✓] | Campaign Name | Platform | Spend | Conv | ROAS | [⋮]
```

#### Specs

```
Height: 44px (min tap target)
Padding: 12px 16px
Border-bottom: 1px #E5E7EB
Hover: bg-gray-50, transition 150ms

Columns:
  - Checkbox (optional): 24px
  - Data cells: left-aligned, 14px regular
  - Action menu: right-aligned, icon-only (⋮)

Font: 14px regular, gray-800
```

#### Props
```typescript
interface TableRowProps {
  data: Record<string, any>;
  columns: ColumnDefinition[];
  selectable?: boolean;
  onSelect?: (selected: boolean) => void;
  onAction?: (action: string) => void;
}
```

---

## 3. ORGANISMS (Complex Sections)

### 3.1 Header

**Purpose:** Top navigation and controls

#### Layout

```
┌──────────────────────────────────────────────────────────┐
│ Logo | Breadcrumb | Title | Account ▼ | Period ▼ | Export | User ⊙ │
└──────────────────────────────────────────────────────────┘
```

#### Specs

```
Height: 64px
Background: white
Border-bottom: 1px #E5E7EB
Padding: 12px 24px
Display: flex, align-items: center, justify-content: space-between
Box-shadow: optional subtle shadow

Logo: 32px height, dark gray
Breadcrumb: 12px gray-500
Title: 20px bold gray-800
Dropdowns: 120px width
Export button: primary, 40px
User avatar: 32px circle, clickable
```

#### Props
```typescript
interface HeaderProps {
  title: string;
  breadcrumb?: Breadcrumb[];
  accountSelected: Account;
  periodSelected: Period;
  onAccountChange: (account: Account) => void;
  onPeriodChange: (period: Period) => void;
  onExport: () => void;
  onUserClick: () => void;
}
```

---

### 3.2 Sidebar

**Purpose:** Navigation menu

#### Layout

```
Dashboard
  └─ Overview
  └─ Campaigns
  └─ Reports

Settings
  └─ Accounts
  └─ Preferences
```

#### Specs

```
Width: 256px (collapsed: 64px)
Background: #F9FAFB
Border-right: 1px #E5E7EB
Height: 100vh - 64px
Position: sticky

Nav Items:
  - Height: 48px
  - Icon: 20px left
  - Label: 14px left margin 12px
  - Active: bg-blue-50, text-blue-600, left border 4px blue

Gap: 4px between items
Section gap: 12px

Sections:
  - Main navigation (4-6 items)
  - Settings (2-3 items)
```

---

### 3.3 Dashboard Grid

**Purpose:** Responsive layout container

#### Layout (Desktop)

```
┌─────────────────────────────────────────────┐
│ KPI1 | KPI2 | KPI3 | KPI4 | KPI5 | KPI6    │
├──────────────────────┬──────────────────────┤
│   LineChart (50%)    │    BarChart (50%)    │
├──────────────────────────────────────────────┤
│      Campaigns Table (100%)                 │
└──────────────────────────────────────────────┘
```

#### Specs

```
Display: CSS Grid
Columns: 12
Gap: 16px
Padding: 24px

Cards:
  - KPI Cards: span 2 (6 cards = 12 columns)
  - Charts: span 6 each (2 per row)
  - Table: span 12 (full width)

Responsive:
  Desktop (1200px+): 12 columns
  Tablet (768px+): 6 columns
  Mobile (320px+): 1 column (stack)
```

---

### 3.4 Chart Container

**Purpose:** Render and display charts

#### LineChart Example

```
Title: "Spend Trend (Last 30 Days)"

┌─────────────────────────────────┐
│         Line Chart              │
│    [Legend: Google | Meta]      │
│                                 │
│  $12K ─────────────────         │
│  $10K ────╱──────────╲───       │
│   $8K ───╱────────────╲──       │
│   $6K ──╱──────────────╲─       │
│       Mar 1  10  20  31         │
└─────────────────────────────────┘
```

#### Specs

```
Height: 300px
Padding: 16px
Font: 12px
Grid: subtle gray #F3F4F6
Line width: 2px
Tooltip: dark bg, white text

Colors:
  Primary: #3B82F6 (Blue)
  Secondary: #8B5CF6 (Purple)
  Tertiary: #06B6D4 (Cyan)
```

---

## 4. TEMPLATES (Page Layouts)

### 4.1 Main Dashboard Template

**Purpose:** Standard dashboard page layout

#### Layout

```
┌──────────────────────────────────────────────────────┐
│                    HEADER                            │
├─────┬────────────────────────────────────────────────┤
│     │                                                │
│     │  ┌──────────────────────────────────────────┐ │
│SIDE │  │  Filter Bar                              │ │
│BAR  │  └──────────────────────────────────────────┘ │
│     │  ┌────────────────────────────────────────┐  │
│     │  │  Dashboard Grid (KPIs + Charts + Table)│ │
│     │  │                                        │  │
│     │  └────────────────────────────────────────┘  │
│     │                                                │
└─────┴────────────────────────────────────────────────┘
```

#### Components

1. Header (64px)
2. Sidebar (256px fixed)
3. Main content area
   - Filter bar (56px sticky)
   - Dashboard grid (responsive)
   - Footer/Pagination

#### Responsive

- Desktop: Sidebar left, main right
- Tablet: Sidebar collapsed (icon only)
- Mobile: Sidebar hidden (hamburger menu)

---

## 5. Implementação TypeScript

### Component Folder Structure

```
src/
├── components/
│   ├── atoms/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Icon.tsx
│   │   └── Text.tsx
│   ├── molecules/
│   │   ├── MetricCard.tsx
│   │   ├── FormField.tsx
│   │   ├── SearchBar.tsx
│   │   └── TableRow.tsx
│   ├── organisms/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── DashboardGrid.tsx
│   │   └── ChartContainer.tsx
│   ├── templates/
│   │   └── DashboardLayout.tsx
│   └── pages/
│       └── Dashboard.tsx
```

### Component Example (Button)

```tsx
// src/components/atoms/Button.tsx
import React from 'react';

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'tertiary' | 'danger' | 'success';
  size: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}

const sizeClasses = {
  small: 'h-8 px-3 text-xs',
  medium: 'h-10 px-4 text-sm',
  large: 'h-12 px-5 text-base',
};

const variantClasses = {
  primary: 'bg-blue-500 text-white hover:bg-blue-600 disabled:bg-blue-300',
  secondary: 'border border-gray-300 text-gray-800 hover:bg-gray-50 disabled:bg-gray-50',
  tertiary: 'text-gray-600 hover:bg-gray-100 disabled:text-gray-400',
  danger: 'bg-red-500 text-white hover:bg-red-600 disabled:bg-red-300',
  success: 'bg-green-500 text-white hover:bg-green-600 disabled:bg-green-300',
};

export const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  disabled = false,
  loading = false,
  children,
  onClick,
}) => {
  return (
    <button
      className={`
        rounded-lg font-medium transition-all duration-150
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${disabled || loading ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
      `}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? '⟳' : children}
    </button>
  );
};
```

---

## 6. Validação e Qualidade

### Component QA Checklist

- [ ] Props documentadas com TypeScript
- [ ] Acessibilidade (WCAG AA)
- [ ] Estados (default, hover, active, disabled, loading)
- [ ] Responsividade testada
- [ ] Unit tests com 80%+ coverage
- [ ] Storybook stories criadas
- [ ] Performance validada
- [ ] Cross-browser compatibility

---

## 7. Status e Próximos Passos

### Aprovações
- [ ] Component specs aprovadas por produto
- [ ] Atomic Design metodologia validada
- [ ] TypeScript props interfaces confirmadas

### Próximas Fases
1. **Implementação com Shadcn/UI**
2. **Setup Storybook**
3. **Unit tests com Jest + React Testing Library**
4. **Integration com dashboard real**

---

**Status:** PROPOSTO
**Owner:** Uma (UX Design Expert)
**Pronto para:** Implementação (@dev)

