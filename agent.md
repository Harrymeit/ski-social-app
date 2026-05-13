# Snow Social Agent Notes

## 项目定位

Snow Social 是一个 Expo + React Native + Expo Router 的滑雪社交 MVP。第一版围绕熟人邀请制滑雪出行协作，核心功能是：

- 发布和发现拼车/拼房帖子。
- 通过帖子成员关系和邀请码加入行程。
- 在帖子内用留言确认集合时间、装备空间、入住安排等轻量协作信息。
- 为行程创建独立 AA 账本，记录费用、平均分摊并生成结算记录。
- 支持 Apple / Google 作为 Supabase OAuth 登录入口，微信登录放到第二阶段。

MVP 明确不做：地图路线、支付收款、公开陌生人匹配、举报审核、微信群外链、完整实时群聊。

## 技术栈

- Expo 55（~55.0.23），React 19.2.0，React Native 0.83.6。
- Expo Router（~55.0.14），入口为 `expo-router/entry`。
- TypeScript 严格模式（tsconfig 继承 `expo/tsconfig.base`）。
- Supabase JS v2（^2.105.3），配置从 `app.config.js` 的 `extra.supabaseUrl` 和 `extra.supabaseAnonKey` 注入，环境变量为 `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY`。
- 本地状态目前由 React Context + seed 数据驱动，主要在 `src/data/app-store.tsx`。
- 路径别名：`@/*` → `./src/*`，`@/assets/*` → `./assets/*`（见 `tsconfig.json`）。
- 原生端 Tabs 使用 `expo-router/unstable-native-tabs` 的 `NativeTabs`（`src/components/app-tabs.tsx`）。
- Web 端使用 `@react-navigation/bottom-tabs` 自定义 tabs（`src/components/app-tabs.web.tsx`）。
- `app.json` 中启用了 `typedRoutes` 和 `reactCompiler` 实验特性。
- 关键依赖：`expo-glass-effect`（~55.0.11）、`react-native-reanimated` 4.2.1、`react-native-safe-area-context`、`@react-native-async-storage/async-storage`。

## 常用命令

- 安装依赖：`npm install`
- 启动开发：`npm start`
- Web 启动：`npm run web`
- Android：`npm run android`
- iOS：`npm run ios`
- Lint：`npm run lint`

不要随意运行 `npm run reset-project`，它是模板重置脚本，可能移动/改写 starter 目录结构。

## 目录导航

### 页面（src/app）
- `src/app/_layout.tsx`：挂载主题（`@react-navigation/native`）、`AppStoreProvider`、启动动画（`AnimatedSplashOverlay`）和标签导航（`AppTabs`）。
- `src/app/index.tsx`：发现页。筛选拼车/拼房帖子，展开帖子协作区，加入/退出帖子，生成邀请，发布留言，发布新帖子。
- `src/app/my-posts.tsx`：我的帖子页。展示当前用户已加入的帖子和邀请码。
- `src/app/ledgers.tsx`：独立 AA 账本页。展示账本、余额、费用、结算，支持新增费用和创建账本。
- `src/app/profile.tsx`：我的页面。展示个人资料、登录状态、Apple/Google 登录按钮和 MVP 边界说明。

### 组件（src/components）
- `src/components/mvp-ui.tsx`：MVP 共用 UI 组件与配色，包括 `Screen`、`Header`、`Card`、`Pill`、`Button`、`Field`、`EmptyState`、`textStyles`、`palette`。
- `src/components/app-tabs.tsx`：原生端 NativeTabs（`expo-router/unstable-native-tabs`），四个标签：发现、我的帖子、账本、我的。
- `src/components/app-tabs.web.tsx`：Web 端自定义 tabs（`@react-navigation/bottom-tabs`）。
- `src/components/animated-icon.tsx`：原生端启动动画叠加层。
- `src/components/animated-icon.web.tsx`：Web 端启动动画。
- `src/components/themed-text.tsx`：带主题的颜色自适应 Text 组件。
- `src/components/themed-view.tsx`：带主题的颜色自适应 View 组件。
- `src/components/web-badge.tsx`：Web 端 Expo 标识徽章组件。
- `src/components/external-link.tsx`：外部链接组件。
- `src/components/hint-row.tsx`：提示行组件。
- `src/components/ui/collapsible.tsx`：可折叠 UI 组件。

### Hooks（src/hooks）
- `src/hooks/use-color-scheme.ts` / `.web.ts`：原生/Web 端颜色方案 Hook。
- `src/hooks/use-theme.ts`：主题 Hook（基于 `@react-navigation/native` 的 `useTheme`）。

### 常量与样式（src/constants）
- `src/constants/theme.ts`：定义 `Colors`（light/dark 配色）、`Fonts`（平台字体映射）、`Spacing`、`BottomTabInset`、`MaxContentWidth`。
- `src/global.css`：Web 端 CSS 自定义属性（`--font-display`、`--font-mono`、`--font-rounded`、`--font-serif`）。

### 数据层
- `src/data/seed.ts`：演示数据（当前用户 `u-tai`，4 个 profiles，3 个 posts，6 条 postMembers，1 条 invite，3 条 comments，2 个 ledgers，5 条 ledgerMembers，2 条 expenses，3 条 settlements）。
- `src/data/app-store.tsx`：本地 store（React Context + useState），包含所有查询方法和写入方法。

### 类型
- `src/types/domain.ts`：领域类型定义（`Profile`、`Post`、`PostMember`、`PostInvite`、`PostComment`、`Ledger`、`LedgerMember`、`Expense`、`Settlement`）和枚举（`PostType`、`PostStatus`、`MemberRole`）。
- `src/types/css-modules.d.ts`：CSS Modules 类型声明。

### Supabase
- `src/lib/supabase.ts`：Supabase client 和演示模式判断（`hasSupabaseConfig`）。认证存储：原生端用 AsyncStorage，Web SSR 端用内存存储，Web 客户端用 AsyncStorage。
- `supabase/schema.sql`：数据库 schema、RLS policy、realtime publication。

### 配置
- `app.json`：Expo 配置。包含 scheme（`snowsocial`）、图标、Splash Screen、Supabase extra 占位符（`$EXPO_PUBLIC_SUPABASE_URL`）等。
- `app.config.js`：运行时配置，从 `process.env` 注入 Supabase 环境变量。
- `.env.example`：Supabase 环境变量示例（`EXPO_PUBLIC_SUPABASE_URL`、`EXPO_PUBLIC_SUPABASE_ANON_KEY`）。
- `tsconfig.json`：继承 `expo/tsconfig.base`，开启 strict，配置路径别名。

## 当前数据和"对话"内容

项目里没有独立的完整群聊模块；当前对话能力是帖子留言 `postComments`，用于行程协作。

现有留言 seed：

- `post-carpool-1`：Mika 留言「我可以带一副备用雪镜，后排放板包够吗？」
- `post-carpool-1`：Tai 回复「够，板包放后备箱。我们提前一天确认油费估算。」
- `post-lodging-1`：Lina 留言「房东说可以晚一点 check-in，大家周五下班后到也可以。」

当前用户（`currentUserId = 'u-tai'`）加入了：Mammoth 拼车（owner）、Tahoe cabin 拼房（member）、但未加入 Big Bear 拼车。

AppStore 写入方法行为细节：

- `createPost(input)`：同时创建帖子和一条 owner 型的 `PostMember` 记录。
- `joinPost(postId)`：幂等（不会重复加入）。当前用户不会自动升级为 owner。
- `leavePost(postId)`：当前用户只能退出非 owner 成员关系。
- `createInvite(postId)`：生成一条邀请码（格式 `帖子ID后4位大写-4位随机数字`，7 天过期）。
- `addComment(postId, content)`：空留言会被忽略。
- `createLedger(input)`：创建账本，并自动把当前用户加入为账本成员。
- `addExpense(input)`：新增费用，并按参与人平均分摊生成结算。
- `toggleSettlement(settlementId)`：切换结算完成状态。

注意：当前 `addExpense` 的结算生成是简单平均分摊，不会抵消历史债务，也没有处理四舍五入尾差的精细分配。

## Supabase 设计

`supabase/schema.sql` 已定义：

- 表：`profiles`、`posts`、`post_members`、`post_invites`、`post_comments`、`ledgers`、`ledger_members`、`expenses`、`expense_splits`、`settlements`。
- 枚举：`post_type`（carpool/lodging）、`post_status`（open/full/closed）、`member_role`（owner/member）。
- helper function：`is_post_member(target_post_id)`、`is_ledger_member(target_ledger_id)`，均为 security definer。
- RLS：成员只能读自己参与的帖子/账本相关内容；创建者管理帖子、邀请、账本成员；账本成员可管理结算。
- Realtime publication：`post_comments`、`post_members`、`expenses`、`settlements`。

前端类型 vs SQL schema 差异注意：
- SQL 有 `public.expense_splits` 表（expense_id, profile_id, amount），前端 `domain.ts` 中未定义该类型。接 Supabase 时需要补全。
- SQL 的 `ledgers` 表 `linked_post_ids` 类型为 `uuid[]`，前端定义为 `string[]`。
- SQL 的 `expenses.amount` 和 `settlements.amount` 使用 `numeric(12,2)`，前端为 `number`。

前端目前尚未把本地 store 替换为 Supabase CRUD；实现时要先保持本地类型和 SQL schema 对齐。

## UI 和产品风格

- 当前 UI 是安静、实用的移动优先 MVP：白色卡片、8px 圆角、frost/teal/coral/gold 小标签。
- 配色定义在 `src/components/mvp-ui.tsx` 的 `palette` 对象：ink `#172126`、muted `#62717a`、line `#d7e0e3`、surface `#ffffff`、background `#f4f7f8`、frost `#e8f4f6`、teal `#087f8c`、pine `#135947`、coral `#d95d39`、gold `#b8860b`。
- 不要把简单工具页改成营销落地页。
- 表单、按钮、标签尽量复用 `src/components/mvp-ui.tsx`。
- 文案以中文为主，产品名和少量英文 eyebrow 可保留。
- 地点仍是文字字段，MVP 不接地图。
- 帖子类型目前只支持 `carpool` 和 `lodging`。
- 导航使用 `@react-navigation/native` 的 `ThemeProvider`，支持 light/dark 自动切换。

## 开发约束

- 不要批量删除文件或目录。
- 禁止使用 `del /s`、`rd /s`、`rmdir /s`、`Remove-Item -Recurse`、`rm -rf`。
- 需要删除文件时，只能一次删除一个明确路径的文件，例如 `Remove-Item "C:\path\to\file.txt"`。
- 如果需要批量删除文件，应停止并让用户手动删除。
- 不要回滚用户已有改动；当前仓库可能有大量未提交/新增文件。
- 尽量避免编辑 `dist`、`.expo`、`node_modules` 等生成目录。
- 保持 UTF-8 编码，尤其是中文文案文件。
- 依赖安装和管理使用 `npm`（非 yarn/pnpm/bun）。

## 后续开发建议

- 如果接 Supabase，先实现 profile/session 同步，再逐步迁移 posts、comments、ledgers。
- 如果做邀请加入，补齐邀请码输入和过期/使用次数校验。
- 如果增强账本，优先处理结算净额抵消、尾差、币种展示和成员变更。
- 如果扩展留言，优先做帖子内实时留言订阅，而不是完整群聊。
- 如果上线前做安全审查，重点检查 RLS policy 是否覆盖 insert/update/delete 的所有路径。
