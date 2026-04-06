# Quiz Mobile — Project Context

## Project
- Quiz app built with Expo SDK 54, React Native 0.81.5
- New Architecture enabled (`newArchEnabled: true`)
- React Compiler enabled (`experiments.reactCompiler: true`)
- Expo Router for file-based navigation

## Tech Stack
- **UI**: Gluestack UI (`@gluestack-ui/themed`) — config at `gluestack.config.ts`
- **Navigation**: Expo Router (Stack-based, no tabs currently)
- **Fonts**: Plus Jakarta Sans (400/500/600/700/800) + Playfair Display (700 Bold + Bold Italic) — loaded in `_layout.tsx` via `@expo-google-fonts/plus-jakarta-sans`
- **Blur**: `expo-blur` (BlurView)
- **Gradient**: `expo-linear-gradient`
- **Icons**: `@expo/vector-icons` (Ionicons)
- **Safe area**: `react-native-safe-area-context` — always use `useSafeAreaInsets()`

## Design System
`theme.ts` at project root is the **single source of truth**. Never hardcode hex values in components.

| Export | Description |
|--------|-------------|
| `colors` | Full palette — primary (green #53B175), secondary (orange), neutrals, semantic |
| `fontFamily` | Plus Jakarta Sans weights (Regular/Medium/SemiBold/Bold/ExtraBold) |
| `fontSize` | h1(32)→overline(10) |
| `lineHeight` | Matched to fontSize scale |
| `fontWeight` | 400→800 |
| `letterSpacing` | tight/normal/wide/wider/widest |
| `textStyles` | Pre-composed: h1, h2, h3, subtitle, bodyLg, body, caption, overline, price, buttonLabel, inputLabel, placeholder |
| `spacing` | 8px grid — numeric keys + xs/sm/md/lg/xl/xxl aliases |
| `radius` | none/xs/sm/md/lg/xl/xxl/full(999) |
| `shadows` | none/sm/md/lg — includes both iOS shadow props + Android elevation |
| `layout` | Button heights (sm=36,md=52,lg=60), inputHeight(52), icon sizes, avatar sizes |
| `zIndex` | base(0)→toast(50) |
| `animation` | durationFast(150)/Normal(250)/Slow(400) |

## Component Library
All reusable UI lives in `components/ui/`. Import from `@/theme`, never hardcode values.

| Component | Variants / Notes |
|-----------|-----------------|
| `Text.tsx` | variant: h1/h2/h3/subtitle/bodyLg/body/caption/overline |
| `Button.tsx` | variant: primary/secondary/outline/ghost · size: sm/md/lg · loading/disabled |
| `Input.tsx` | label, error, focus state, leftIcon/rightIcon slots |

## Routing
Expo Router file-based. Route groups (currently empty placeholders):
- `(auth)`, `(onboarding)`, `(quiz)`, `(user)`, `(payment)`

**Navigation flow:**
```
sign-in → index (Home) → product-detail → quiz
                       → search → product-detail
                       → favourites → product-detail
```

**Current screens:**
- `app/index.tsx` — Home/Dashboard (greeting, featured course, continue learning, bottom nav)
- `app/sign-in.tsx` — Google sign-in, navigates to Home on success
- `app/search.tsx` — 2-column course grid with live search
- `app/favourites.tsx` — Favourites list with search bar
- `app/product-detail.tsx` — Course detail (React JS), navigates to quiz
- `app/quiz.tsx` — Quiz question screen with progress bar, 4 options, check button

## Screen Patterns
- **Home**: dark featured card + light content cards + bottom nav bar (4 tabs, Stack navigator — no Tab navigator)
- **Dreamy screens**: `ImageBackground` with `assets/images/bg.png` + full-screen `BlurView` overlay
- **Display headings**: Playfair Display Bold Italic (`fontFamily="PlayfairDisplay_700Bold_Italic"`)
- **Body copy**: Plus Jakarta Sans
- **Always**: `useSafeAreaInsets()` for top/bottom padding
- **Buttons**: pill shape (`radius.full`), blur effect via `BlurView` wrapping

## Gluestack Setup
- Config: `gluestack.config.ts` — maps all `theme.ts` tokens
- Provider: `GluestackUIProvider` in `app/_layout.tsx`
