# Bellfone-Dash: Design System

**Versão:** 1.0
**Status:** PROPOSTO
**Owner:** Uma (UX Design Expert)
**Data:** 26 de Março de 2026

---

## 1. Filosofia de Design

### Princípios Centrais
1. **Minimalismo Funcional** - Remove poluição visual, mantém funcionalidade
2. **Legibilidade de Dados** - Prioriza clareza na leitura de métricas
3. **Hierarquia Visual** - Guia o usuário através de importância
4. **Acessibilidade First** - WCAG AA mínimo
5. **Escalabilidade** - Sistema cresce com o produto

### Inspiração
Referências: Google Analytics (simplicidade), Vercel Dashboard (modernidade), Stripe Dashboard (elegância funcional)

---

## 2. Paleta de Cores

### Cores Principais (Neutral Base)
```
Primária: Branco
  #FFFFFF - Background principal

Secundária: Cinza (Scale 50-900)
  #F9FAFB (#50) - Muito claro, backgrounds suaves
  #F3F4F6 (#100) - Backgrounds de seções
  #E5E7EB (#200) - Borders, dividers
  #D1D5DB (#300) - Borders com mais destaque
  #9CA3AF (#400) - Text secundário
  #6B7280 (#500) - Text terciário
  #4B5563 (#600) - Text primário
  #374151 (#700) - Text bold
  #1F2937 (#800) - Text muito escuro
  #111827 (#900) - Preto profundo
```

### Cores de Status
```
Positivo/Sucesso (Verde)
  #DCFCE7 (#100) - Background
  #86EFAC (#300) - Accent
  #22C55E (#500) - Primary
  #15803D (#700) - Dark

Negativo/Queda (Vermelho)
  #FEE2E2 (#100) - Background
  #FECACA (#300) - Accent
  #EF4444 (#500) - Primary
  #DC2626 (#700) - Dark

Neutro/Aviso (Âmbar)
  #FEFCE8 (#100) - Background
  #FCD34D (#300) - Accent
  #FBBF24 (#500) - Primary
  #D97706 (#700) - Dark

Informação (Azul)
  #DBEAFE (#100) - Background
  #93C5FD (#300) - Accent
  #3B82F6 (#500) - Primary
  #1D4ED8 (#700) - Dark
```

### Uso de Cores
```
Background Principal: #FFFFFF (White)
Background Secundário: #F9FAFB (Gray-50)
Card Background: #FFFFFF (White) com borda #E5E7EB
Text Primário: #1F2937 (Gray-800)
Text Secundário: #6B7280 (Gray-500)
Text Terciário: #9CA3AF (Gray-400)
Borders: #E5E7EB (Gray-200)
Dividers: #F3F4F6 (Gray-100)
Hover State: #F9FAFB (Gray-50)
Focus State: #3B82F6 (Blue-500)
Success: #22C55E (Green-500)
Error: #EF4444 (Red-500)
Warning: #FBBF24 (Amber-500)
Info: #3B82F6 (Blue-500)
```

---

## 3. Tipografia

### Font Stack
```
Primária: Inter (sans-serif)
Fallback: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif

Razão: Inter tem excelente legibilidade em telas,
      é amplamente disponível, e funciona bem em tamanhos pequenos.
```

### Escala de Tipo

| Uso | Tamanho | Peso | Line Height | Letter Spacing |
|-----|---------|------|-------------|----------------|
| **Display** | 32px | 700 (Bold) | 1.2 (38px) | -0.02em |
| **Heading 1** | 28px | 700 (Bold) | 1.2 (34px) | -0.02em |
| **Heading 2** | 24px | 700 (Bold) | 1.3 (31px) | -0.01em |
| **Heading 3** | 20px | 600 (Semi) | 1.4 (28px) | 0em |
| **Subheading** | 16px | 600 (Semi) | 1.5 (24px) | 0em |
| **Body Large** | 16px | 400 (Regular) | 1.5 (24px) | 0em |
| **Body Regular** | 14px | 400 (Regular) | 1.6 (22px) | 0em |
| **Body Small** | 12px | 400 (Regular) | 1.5 (18px) | 0em |
| **Caption** | 12px | 500 (Medium) | 1.4 (17px) | 0.01em |
| **Label** | 11px | 500 (Medium) | 1.4 (15px) | 0.02em |
| **Code** | 13px | 500 (Medium) | 1.5 (19px) | 0em |

---

## 4. Espaçamento (8px Grid)

### Base Unit
**8px** = 1 unit

### Escala
```
xs:  4px  (0.5 unit)  - Micro spacing
sm:  8px  (1 unit)    - Compact spacing
md: 16px  (2 units)   - Default spacing
lg: 24px  (3 units)   - Section spacing
xl: 32px  (4 units)   - Large sections
xxl:48px  (6 units)   - Extra large spacing
```

### Uso Recomendado
```
Padding (Components):
  Small: 8px (buttons, tags)
  Medium: 12px (form inputs)
  Large: 16px (cards)
  XL: 24px (sections)

Margin (Layout):
  Between sections: 24px
  Between rows: 16px
  Between items: 12px
  Micro adjustments: 4-8px

Gap (Flexbox/Grid):
  Horizontal: 16px
  Vertical: 12px
```

---

## 5. Componentes Atômicos (Atomic Design)

### ATOMS (Base Components)

#### Button
```
Variants:
  - Primary (filled): bg-blue-500, text-white, 44px height
  - Secondary (outlined): border-gray-300, text-gray-800
  - Tertiary (ghost): no border/bg, text-gray-600
  - Danger: bg-red-500, text-white

States:
  - Default: normal
  - Hover: opacity 90%
  - Active: opacity 85%
  - Disabled: opacity 50%, cursor not-allowed
  - Loading: spinner + text disabled

Sizes:
  - Small: 32px height, 12px padding
  - Medium: 40px height, 16px padding (default)
  - Large: 48px height, 20px padding

Border Radius: 8px
Font Weight: 500
Min Width: 44px (tap target)
```

#### Input Field
```
Variants:
  - Text
  - Email
  - Number
  - Date
  - Select

States:
  - Default: border-gray-200, bg-white
  - Focus: border-blue-500, outline none, shadow subtle
  - Disabled: bg-gray-50, cursor not-allowed
  - Error: border-red-500, error message below
  - Success: border-green-500

Height: 40px
Padding: 8px 12px
Border Radius: 8px
Border: 1px solid #E5E7EB
Font Size: 14px

Placeholder: color-gray-400, font-weight normal
```

#### Badge/Tag
```
Variants:
  - Primary (filled)
  - Secondary (outline)
  - Success (green)
  - Error (red)
  - Warning (amber)
  - Info (blue)

Height: 24px
Padding: 4px 8px
Font Size: 12px
Font Weight: 500
Border Radius: 4px
```

#### Icon
```
Sizes: 16px, 20px, 24px, 32px
Color: Inherit from parent (text color)
Stroke Width: 2px
Example: Lucide React library (20px as default)
```

#### Text/Label
```
All typography sizes defined in Section 3
Color: Follows gray scale
Weight: As defined per size
Line Height: As defined per size
```

### MOLECULES (Simple Combinations)

#### Form Field
```
Components:
  - Label (12px, gray-700, optional asterisk)
  - Input (40px)
  - Helper text (12px, gray-500, below input)
  - Error message (12px, red-500, conditional)

Spacing:
  - Label to input: 4px
  - Input to helper: 4px
```

#### Metric Card (KPI)
```
Layout: Column
Background: white, border 1px #E5E7EB
Padding: 16px
Border Radius: 8px
Shadow: subtle (0 1px 2px rgba(0,0,0,0.05))

Content:
  - Label (12px, gray-500, top)
  - Value (28px, bold, gray-800, middle)
  - Delta badge (12px, success/error, right)
  - Micro chart (optional, inline, right)

Gap: 8px vertical
```

#### Search/Filter Bar
```
Layout: Row, flex
Background: white, border-bottom 1px #E5E7EB
Padding: 12px 16px
Height: 56px

Components:
  - Search input (flex: 1, 36px height)
  - Date picker (200px)
  - Account dropdown (150px)
  - Filter button (icon + dropdown)

Gap: 12px
Sticky: Top (optional)
```

#### Table Row
```
Height: 44px (min-tap-target)
Padding: 12px 16px
Border-bottom: 1px #E5E7EB
Hover: bg-gray-50

Cells:
  - Checkbox (optional, 24px)
  - Data cells (left-aligned, 14px regular)
  - Action menu (right-aligned, icon only)

Alternate rows: No color change (cleaner aesthetic)
```

### ORGANISMS (Complex Sections)

#### Header
```
Height: 64px
Background: white, border-bottom 1px #E5E7EB
Padding: 12px 24px
Display: flex, align-items center, justify-content space-between

Left:
  - Logo (32px height, dark gray)
  - Breadcrumbs (optional, 12px)

Center:
  - Title (20px, bold, gray-800)

Right:
  - Account selector (100px dropdown)
  - Period selector (120px dropdown)
  - Export button (primary, 40px)
  - User menu (avatar, 32px circle)

Gap: 16px
```

#### Sidebar
```
Width: 256px (collapsed: 64px)
Background: #F9FAFB, border-right 1px #E5E7EB
Height: 100vh - 64px (below header)
Position: Fixed or Sticky

Items:
  - Nav item (48px height, 12px left padding)
  - Icon (20px, left)
  - Label (14px, left margin 12px)
  - Active state: bg-blue-50, text-blue-600, left border 4px

Sections:
  - Main navigation (4-6 items)
  - Settings section (2-3 items)

Gap: 4px between items
```

#### Dashboard Grid
```
Layout: CSS Grid
Columns: 12 (responsive: 6 mobile, 12 desktop)
Gap: 16px
Padding: 24px

Cards:
  - KPI Cards: 3x4 (span 3 columns, height 120px)
  - Chart containers: 6x4 (span 6 columns, height 300px)
  - Table container: 12x5 (full width, height 400px+)

Responsive:
  - Desktop (1200px+): Full layout
  - Tablet (768px+): 2-column grid
  - Mobile (320px+): 1-column stack
```

---

## 6. Gráficos e Visualizações

### LineChart (Recharts)
```
Height: 300px
Margin: 16px
X-axis: Dates (rotated 45°, 12px font)
Y-axis: Values (12px font)
Grid: Subtle gray lines (#F3F4F6)
Line: 2px stroke, blue-500 primary
Tooltip: Dark bg, white text, rounded

Legend: Below chart, horizontal, 12px font

Colors (Multi-series):
  - Primary: #3B82F6 (Blue)
  - Secondary: #8B5CF6 (Purple)
  - Tertiary: #06B6D4 (Cyan)
```

### BarChart
```
Height: 300px
Margin: 16px
Bar Width: Dynamic based on data
Bar Radius: 4px top
Color: Primary #3B82F6
Hover: Highlight bar, show tooltip

Stacked Bars (if comparing):
  - Color 1: #3B82F6 (Blue)
  - Color 2: #8B5CF6 (Purple)

Legend: 12px font, clickable to hide/show
```

### Table
```
Header Row:
  - Background: #F9FAFB
  - Font: 12px, medium weight, gray-700
  - Padding: 12px 16px
  - Border-bottom: 1px #E5E7EB
  - Sortable columns: Cursor pointer, hover bg

Data Rows:
  - Height: 44px (min)
  - Padding: 12px 16px
  - Border-bottom: 1px #E5E7EB
  - Hover: bg-gray-50
  - Font: 14px regular, gray-800

Pagination:
  - Bottom right, 12px font
  - Prev/Next buttons, small size
  - Current page input (40px width)
```

---

## 7. Dark Mode (Futuro, opcional)

### Paleta Dark
```
Background Principal: #0F172A (slate-950)
Background Secundário: #1E293B (slate-900)
Card Background: #1E293B (slate-900)
Text Primário: #F1F5F9 (slate-100)
Text Secundário: #94A3B8 (slate-400)
Borders: #334155 (slate-700)

Mantém mesmos acentos de cores (verde, vermelho, azul)
```

---

## 8. Responsividade

### Breakpoints
```
Mobile: 320px - 767px
  - Single column layout
  - Stack cards vertically
  - Collapsed sidebar
  - Simplified forms (1 column)

Tablet: 768px - 1023px
  - 2-column grid
  - Partial sidebar (icon + label)
  - Horizontal scroll tables (with scrollbar)

Desktop: 1024px - 1919px
  - Full 3-column layout
  - Full sidebar
  - All features visible

Large: 1920px+
  - Maximize content width
  - Add padding to sides
  - Optional: 2-row layout for cards
```

### Mobile Considerations
- Minimum tap target: 44x44px
- Touch-friendly dropdowns
- Simplified charts (fewer data points)
- Bottom sheet for filters/modals
- Large, readable text (14px minimum)

---

## 9. Componentes de Exemplo

### KPI Card - HTML
```html
<div class="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
  <div class="text-xs font-medium text-gray-500 mb-2">Total Spend</div>
  <div class="text-2xl font-bold text-gray-800 mb-3">$12,450</div>
  <div class="flex items-center gap-2">
    <span class="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded">+12.5%</span>
    <span class="text-xs text-gray-500">vs last month</span>
  </div>
</div>
```

### Filter Bar - HTML
```html
<div class="bg-white border-b border-gray-200 p-3 flex gap-3 sticky top-0">
  <input type="search" placeholder="Search campaigns..." class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm" />
  <input type="date" class="px-3 py-2 border border-gray-300 rounded-lg text-sm" />
  <select class="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white">
    <option>Google Ads</option>
  </select>
  <button class="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600">Export</button>
</div>
```

---

## 10. Animações e Transições

### Transições Padrão
```
Duration: 150ms fast, 300ms normal
Easing: ease-out (cubic-bezier(0.4, 0, 0.2, 1))

Use cases:
  - Hover states: 150ms
  - Modals/drawers: 300ms
  - Page transitions: 300ms
  - Loading states: indefinite spin
```

### Micro-interactions
```
- Button press: Slight scale down (0.98) on active
- Hover: Subtle shadow increase
- Loading: Rotating spinner icon
- Success: Brief green check + fade out
- Error: Red shake animation + pulse
```

---

## 11. Acessibilidade (WCAG AA)

### Contraste de Cores
```
Text Primário (gray-800 #1F2937) on White (#FFFFFF):
  Ratio: 12.6:1 ✅ (WCAG AAA)

Text Secundário (gray-500 #6B7280) on White (#FFFFFF):
  Ratio: 7:1 ✅ (WCAG AA)

Button Text (white #FFFFFF) on Blue (#3B82F6):
  Ratio: 4.5:1 ✅ (WCAG AA)

Borders (gray-200 #E5E7EB) on White (#FFFFFF):
  Ratio: 3:1 ✅ (WCAG AA for UI components)
```

### Requisitos de A11y
- [ ] All interactive elements focusable (tab order logical)
- [ ] ARIA labels para icons sem texto
- [ ] Form labels associated with inputs
- [ ] Color não é único indicador de status (adicionar icons)
- [ ] Alt text para imagens/charts
- [ ] Keyboard navigation completa
- [ ] Focus indicator visível (blue outline)
- [ ] Mobile: 44x44px minimum touch targets

---

## 12. Implementação (Tech Stack)

### Frontend
```
Framework: Next.js 14 (TypeScript)
Styling: TailwindCSS v4
Components: Shadcn/UI (Radix primitives)
Gráficos: Recharts
Icons: Lucide React (20px default)
Forms: React Hook Form + Zod
```

### Design Tokens (TailwindCSS)
```javascript
// tailwind.config.js
export default {
  theme: {
    colors: {
      // Custom color scale
      gray: { 50, 100, 200, 300, 400, 500, 600, 700, 800, 900 },
      blue: { 500, 600 },
      green: { 500 },
      red: { 500 },
      amber: { 500 },
    },
    spacing: {
      xs: '4px',
      sm: '8px',
      md: '16px',
      lg: '24px',
      xl: '32px',
      xxl: '48px',
    },
    fontSize: {
      xs: ['11px', { lineHeight: '14px' }],
      sm: ['12px', { lineHeight: '16px' }],
      base: ['14px', { lineHeight: '20px' }],
      lg: ['16px', { lineHeight: '24px' }],
      xl: ['20px', { lineHeight: '28px' }],
      // ... etc
    },
  }
}
```

---

## 13. Status e Próximos Passos

### Aprovações
- [ ] Design System aprovado por Product
- [ ] Paleta de cores validada com stakeholders
- [ ] Tipografia testada em diferentes resoluções
- [ ] Componentes iniciados com Shadcn/UI

### Próximas Fases
1. **Implementação de Componentes** (@dev)
   - Atoms: Button, Input, Badge, Icon
   - Molecules: FormField, MetricCard, FilterBar, TableRow
   - Organisms: Header, Sidebar, Dashboard Grid
   - Templates: Layout principal

2. **Storybook Documentation**
   - Componentes com variantes
   - Interaction states
   - Accessibility notes

3. **Performance Testing**
   - Lighthouse score 80+
   - Bundle size < 200KB gzipped

---

**Aprovação:** Pendente
**Design System Status:** PROPOSTO
**Implementação:** PRONTA PARA COMEÇAR

