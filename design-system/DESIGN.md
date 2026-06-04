# Design System

axhub-frontend 의 디자인 시스템 가이드. 스택 / 컬러 / 타이포 / 아이콘 / 컴포넌트 / 레이아웃 / 회귀 가드를 한 곳에 정리.
컬러 토큰의 단일 소스는 `src/styles/globals.css`.

## 1. 스택

| 레이어 | 라이브러리 | 역할 |
|---|---|---|
| UI primitive (단순) | `src/components/ui/*` (자체) | Button / Badge / Input / Card / Table / Pagination / Spinner / Breadcrumb / Accordion |
| UI primitive (헤드리스) | Radix UI (`@radix-ui/react-*`) | Tabs / Modal / Drawer / Popover / Select / Tooltip / Switch / Checkbox / RadioGroup / DropdownMenu |
| 토스트 | `sonner` | `<Toaster />` 글로벌 (`src/main.tsx`), 호출은 `toast.success/error/info/warning(...)` |
| 아이콘 | `@phosphor-icons/react` | 기본 `weight="fill"` (`IconContext.Provider` 트리 root), 의도적으로 흐릴 때만 `weight="regular"` |
| CSS 프레임워크 | Tailwind v4 (`@theme inline`) | 유틸리티 클래스 + CSS 변수 노출 |
| 폰트 | Pretendard | 한글 + 영문 통합 |
| 다크 모드 | `[data-theme="dark"]` 속성 | `<html>`에 토글, `src/stores/themeStore.ts` 관리 |

UI 컴포넌트는 모두 **`@/components/ui` 배럴**에서 import. `pnpm lint:axhub` 가 HeroUI / demodev-ui / lucide-react 잔존을 회귀 차단.

## 2. 컬러 토큰

`src/styles/globals.css` 가 단일 소스. 핵심 그룹:

| 그룹 | 토큰 | 용도 |
|---|---|---|
| **표면 4단** | `surface` / `content` / `muted` / `emphasis` | canvas / raised card / subdued / filled |
| **텍스트 4단** | `default` / `secondary` / `muted` / `subtle` | 본문 / 보조 / 메타 / 비활성 |
| **보더** | `default` / `strong` / `divider` | 기본 / 강조 / 구분선 |
| **의미** | `primary` `success` `warning` `danger` `info` (+ `-soft` 변형) | 액션·상태·알림 |
| **도메인 확장** | `waiting` `progress-accent` `progress-track` `layout-bg` `purple` | AXHub 전용 컨텍스트 |

Tailwind 클래스 사용: `bg-content`, `text-default`, `border-default`, `bg-primary`, `bg-danger-soft`, `text-success` 등.

### 2.1 Primary 브랜드 컬러

- light: `#2D64FA`
- dark: `#4B7BFF` (`[data-theme="dark"]`에서 자동 override)

`var(--primary)` 로 가리키므로 컴포넌트는 단일 토큰만 사용.

### 2.2 다크 모드

`<html data-theme="dark">` 속성 하나로 전 토큰이 다크 변형으로 스왑. 컴포넌트 코드에서 `dark:` prefix 사용은 **토큰으로 해결 안 되는 특수 케이스만** (예: 사이드바 호버 강도 미세 조정).

### 2.3 예외 / 같은 줄 allowlist

`// design-token-allow` 또는 `// eslint-disable-next-line no-restricted-syntax -- <사유>` 주석을 **같은 라인**에 두면 lint 통과. 예: PrimaryCTA 강조 색, 외부 connector 벤더 브랜드 컬러.

ALLOWLIST 파일 (외부 데이터/브랜드): `CategoryManagementPage.tsx`, `LoginPage.tsx`, `MembersSettingsPage.tsx`, `DataHubAdminPage.tsx`, `categoryMappings.ts`, `AppIconGuidePage.tsx`, `StoreAppHeader.tsx`, `DashboardPage.tsx` — `scripts/check-design-tokens.sh` 참조.

## 3. 타이포그래피

`Pretendard` 단일 패밀리. `globals.css` 에서 `--font-sans: "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif`.

| 유틸 클래스 | 용도 | 사이즈 |
|---|---|---|
| `.t-page-title` | 페이지 제목 | 22px / 700 |
| `.t-section-title` | 섹션 제목 | 20px / 600 |
| `.t-card-title` | 카드/모달 제목 | 18px / 600 |
| `.t-body` | 본문 | 16px / 400 |
| `.t-body-strong` | 강조 본문 | 16px / 600 |
| `.t-small` | 작은 텍스트 | 14px / 400 (`fg-secondary`) |
| `.t-button` | 버튼 텍스트 | 14px / 600 |
| `.t-caption` | 캡션 | 12px / 400 (`fg-muted`) |

본문은 항상 ≥ 14px. 캡션/배지는 10~12px 허용.

## 4. 아이콘 — Phosphor Icons

`@phosphor-icons/react`. `src/main.tsx` 의 `IconContext.Provider` 가 트리 전체 default 를 `weight: 'fill', size: 16` 으로 설정.

```tsx
import { House } from '@phosphor-icons/react'
<House />                    // 기본 fill (디자인 가이드 준수)
<House weight="regular" />   // 의도적으로 흐릴 때만
<House size={20} />          // 사이즈 override
```

### 사용 패턴

- **글로벌 default = fill** (`IconContext.Provider` 트리 root). 상태 아이콘 (success/warning/danger), 헤더 옆 강조 아이콘, 차트 dot 등 의미가 있는 곳은 그대로 fill.
- **사이드바 메뉴 = 비활성 regular outline / active fill**. active 는 fill + primary tint 배경.
- **보조 영역 = regular**: input leftSlot/rightSlot, EmptyState 아이콘, helper 아이콘, breadcrumb separator, dropdown caret 등. Input/EmptyState 가 자식 default 를 `regular` 로 override.
- **사이즈**: 본문 인라인 12~16px, 버튼 안 16~18px, 빈 상태 강조 24~48px.

Phosphor 의 **font 클래스** (`<i className="ph ph-check">`) 는 사용 금지 — React 패키지만 의존하므로 font 클래스는 빈 노드로 렌더됨. `lint:axhub` 가 차단.

이름 매핑 (참고용):
- `Home → House`, `Search → MagnifyingGlass`, `Settings → Gear`, `Trash2 → Trash`
- `ChevronDown/Right/Left/Up → CaretDown/Right/Left/Up`
- `Activity → Pulse`, `CalendarDays → Calendar`, `KeyRound → Key`, `Layers3 → Stack`

## 5. 컴포넌트 카탈로그

`src/components/ui/index.ts` 배럴이 단일 출입구.

| 자체 (axhub) | 헤드리스 (Radix) |
|---|---|
| Button | Tabs (TabList / TabTrigger / TabContent) |
| Badge / StatusBadge | Modal (Trigger / Content / Header / Body / Footer / Close) |
| Input | Drawer (`side` prop) |
| Card (Header / Title / Body / Footer) | Popover |
| AppCard | Select (Trigger / Value / Content / Item) |
| Table (THead / TBody / TR / TH / TD) | Tooltip (+ TooltipProvider) |
| Pagination | Switch, Checkbox, RadioGroup / RadioItem |
| Spinner | Menu (Trigger / Content / Item / Separator) |
| Breadcrumb | |
| Accordion (Item / Header / Trigger / Content) | |
| Toaster + `toast` 함수 (sonner) | |

### 사용 패턴

- **Button**: `variant: primary | soft | secondary | ghost | danger`, `size: sm | md | lg`. 표준 `onClick`, `disabled` (not `isDisabled`).
  - **size 스펙** (height / font-size / weight): `sm` = h-8 / 14px / **400(normal)**, `md` = h-9 / 14px / **600**, `lg` = h-12 / 16px / **600**. sm 만 normal — 보조/인라인 액션용이라 의도적으로 가볍게. md 가 기본.
  - `size` 미지정 시 `ButtonSizeContext`(부모가 지정한 기본값) → 없으면 `md`. 명시한 `size` prop 이 항상 우선. `PageHeader` 의 `actions` 는 자동으로 `lg`.
- **Badge**: `tone: neutral | primary`, `appearance: filled | soft`. 시맨틱 status 는 `<StatusBadge status="success|warning|danger|info" label />`.
- **Modal / Drawer**: `<Modal open onOpenChange>` + `<ModalContent>` (Radix 시그니처).
- **토스트**: `toast.success(...)`, `toast.error(...)` (sonner — `.danger` 대신 `.error`).
- **검색바**: `<SearchBox value onChange />` (`@/components/ui/SearchBox`). pill · 높이 44px · `bg-muted` · 보더 없음, 검색 아이콘 focus 시 primary, 입력 시 X(clear) 자동. 목록 검색은 `debounceMs={300}`, 너비는 `widthClass`. **패널 내부 서치바는 높이 36px (`height={36}`)** — 좌우 패딩 12px 자동(기본 44px 은 18px), 폰트 14px(`t-small`) 공통. 일반 텍스트 입력은 `<Input>`(둥근 사각형). 스펙: `.ex-search`.
- **테이블**: `<Table>` (THead / TBody / TR / TH / TD). 헤더(TH) 는 **14px / 600 / `text-subtle` / 일반 케이스 (대문자 금지)** · 자간 −0.14px, 본문 행 `h-12`. 스펙: `.ex-table`. (옛 `table-flat-header` 클래스는 no-op — 신규 코드에서 사용 금지.)

## 6. 레이아웃

### 6.0 페이지 본문 세로 간격 (Body gap)

페이지 루트(헤더 + 본문 블록 묶음)의 세로 `gap` 은 콘텐츠 밀도에 따라 3단계로 둔다:

| 간격 | 클래스 | 적용 대상 | 예시 |
|---|---|---|---|
| **40px** | `gap-10` | 데이터 테이블·리스트·매트릭스 중심 (정보 많음) | 앱 관리·앱 심사·사용자/팀·카테고리·로그·정책 매트릭스·서브젝트/리소스/태그 관리·권한 대시보드·게이트웨이 로그·API 카탈로그 |
| **60px** | `gap-[60px]` | 폼·설정·생성·상세·가져오기·준비중·유저 앱 그리드 (정보 적음) | 기업 정보 관리·앱 만들기·서비스/엔드포인트 폼·엔드포인트 상세·OpenAPI/Swagger 가져오기·앱 발행·인사이트·컬렉션/즐겨찾기/공식 검증 앱·준비중 placeholder |
| **80px** | `gap-20` | 유저 홈(대시보드) | 홈 |

60px 은 디자인 토큰 `--section-gap`(60px) 의도. Tailwind 표준 단계가 없어 `gap-[60px]` arbitrary 를 쓴다.

`src/components/layout/`:

| 컴포넌트 | 역할 |
|---|---|
| `AppLayout` | 전체 셸 (sidebar + main) |
| `InnerSidebar` | 좌측 네비 — `src/config/navigation.ts` 의 `NAVIGATION` 사용. active = `weight="fill"` + primary 배경 12%, 비활성 = `weight="regular"` + primary 6% 호버 |
| `TenantSwitcher` | sidebar 헤더의 테넌트 드롭다운 |
| `Topbar` | 브레드크럼 + 검색 + `<TopbarUtility />` |
| `TopbarUtility` | 오른쪽 상단 — 다크 토글 / 알림 / 사용자 메뉴 |
| `ConsoleLayout`, `TabbedLayout`, `PageShell` | 영역별 wrapper |

## 7. 회귀 가드 — pre-push 필수

```bash
pnpm build                                          # tsc + vite 빌드
pnpm exec eslint src --ext .tsx,.ts --quiet         # ESLint (0 warnings 정책)
pnpm lint:design-tokens                             # 인라인/arbitrary hex 검사
pnpm lint:axhub                                     # AXHub migration 회귀 검사
```

`lint:axhub` (`scripts/check-axhub-regressions.sh`) 가 잡는 패턴:
- HeroUI / demodev-ui imports + `HeroUIProvider` / `NextUIProvider`
- 옛 `--app-*` 토큰
- `html.dark` 클래스 토글 (현재는 `[data-theme="dark"]` 속성만)
- 옛 의미 토큰 (`bg-error`, `bg-caution`, `bg-ok`, `bg-brand-*`, `text-foreground`, `bg-error-surface` 등)
- Dead surface 토큰 (`bg-foreground`, `text-background`, `border-foreground`, `bg-border`, `bg-border-strong`)
- `lucide-react` import 잔존
- Phosphor font 클래스 (`<i className="ph ph-...">`)

`lint:design-tokens` (`scripts/check-design-tokens.sh`) 는 Tailwind arbitrary hex (`bg-[#xxx]`) + JSX 인라인 style hex (`color: '#xxx'`) 를 차단. ALLOWLIST 파일과 `// design-token-allow` 동일 라인 예외 지원.
