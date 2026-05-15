# Snow Social Agent Notes

## 项目定位

Snow Social 是一个 Expo + React Native + Expo Router 的滑雪社交 MVP。当前版本已经从最初的熟人邀请制拼车/拼房工具，扩展成更偏高端户外社区的产品原型：

- 首页信息流：滑雪生活方式内容、热门话题、雪场/装备/攻略/视频分类、推荐 Feed。
- 发现页：雪况、目的地、装备、路线、教学等内容入口。
- 发布页：模拟上传图片/视频、填写内容、装备标签。
- 消息页：私信与通知中心的静态原型。
- 我的主页：户外身份主页、统计数据、内容网格和 Supabase OAuth 登录入口。
- 详情页：雪场详情、缆车状态、地图/路线推荐和用户评价。
- 装备商城：高端装备分类和精选商品展示。
- 旧版协作能力仍保留在数据层和部分页面：拼车/拼房帖子、帖子留言、邀请码、独立 AA 账本。

MVP 仍然不做：真实支付收款、地图路线导航、公开陌生人匹配审核、完整实时聊天、真实商城下单、真实雪场数据接入。

## 技术栈

- Expo 55（~55.0.23），React 19.2.0，React Native 0.83.6。
- Expo Router（~55.0.14），入口为 `expo-router/entry`。
- TypeScript 严格模式（`tsconfig.json` 继承 `expo/tsconfig.base`）。
- Supabase JS v2（^2.105.3），配置从 `app.config.js` 的 `extra.supabaseUrl` 和 `extra.supabaseAnonKey` 注入。
- 环境变量：`EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY`。
- 本地状态目前由 React Context + seed 数据驱动，主要在 `src/data/app-store.tsx`。
- 静态产品内容集中在 `src/data/product-design.ts`。
- 路径别名：`@/*` -> `./src/*`，`@/assets/*` -> `./assets/*`。
- 原生端 tabs 使用 `expo-router/unstable-native-tabs` 的 `NativeTabs`。
- Web 端 tabs 使用 `expo-router/ui` 的 `Tabs` / `TabList` / `TabTrigger` / `TabSlot`。
- `app.json` 中启用了 `typedRoutes` 和 `reactCompiler` 实验特性。
- 关键依赖：`expo-image`、`expo-glass-effect`、`expo-auth-session`、`expo-web-browser`、`react-native-reanimated`、`react-native-safe-area-context`、`@react-native-async-storage/async-storage`。

## 常用命令

- 安装依赖：`npm install`
- 启动开发：`npm start`
- Web 启动：`npm run web`
- Android：`npm run android`
- iOS：`npm run ios`
- Lint：`npm run lint`

不要随意运行 `npm run reset-project`，它是模板重置脚本，可能移动或改写 starter 目录结构。

## 目录导航

### 页面（src/app）

- `src/app/_layout.tsx`：挂载 `ThemeProvider`、`AppStoreProvider`、启动动画 `AnimatedSplashOverlay` 和 `AppTabs`。
- `src/app/index.tsx`：首页信息流。包含 hero、分类导航（雪场/装备/攻略/视频）、热门话题、推荐 Feed、雪场推荐。
- `src/app/discover.tsx`：发现页。展示搜索、话题、今日雪况、热门目的地和装备推荐。
- `src/app/create.tsx`：发布页。模拟媒体上传、内容输入、内容标签、装备标签。
- `src/app/messages.tsx`：消息页。展示私信列表和通知中心。
- `src/app/profile.tsx`：我的主页。展示头像封面、统计、Apple/Google Supabase OAuth 登录入口、个人发布内容。
- `src/app/resort-detail.tsx`：雪场详情页。展示 Mammoth Mountain 雪况、缆车开放、地图路线和用户评价。
- `src/app/shop.tsx`：装备商城页。展示装备分类和精选装备卡片。
- `src/app/settings.tsx`：设置页。展示通用、账户安全、关于等静态设置项。
- `src/app/my-posts.tsx`：旧版我的帖子页。展示当前用户已加入的拼车/拼房帖子和邀请码。
- `src/app/ledgers.tsx`：独立 AA 账本页。展示账本、余额、费用、结算，支持新增费用和创建账本。

### 组件（src/components）

- `src/components/mvp-ui.tsx`：当前主要 UI 组件库和配色，包含 `Screen`、`Header`、`Card`、`MediaCard`、`HeroCard`、`Pill`、`Button`、`Field`、`ChipRow`、`Stat`、`ListItem`、`QuickLink`、`EmptyState`、`textStyles`、`palette`、`images`。
- `src/components/app-tabs.tsx`：原生端 NativeTabs。当前主 tabs：`index`、`discover`、`create`、`messages`、`profile`。
- `src/components/app-tabs.web.tsx`：Web 端自定义底部 tabs，使用胶囊式浮动导航。
- `src/components/animated-icon.tsx`：原生端启动动画叠加层。
- `src/components/animated-icon.web.tsx`：Web 端启动动画。
- `src/components/themed-text.tsx` / `themed-view.tsx`：主题自适应基础组件。
- `src/components/web-badge.tsx`、`external-link.tsx`、`hint-row.tsx`、`ui/collapsible.tsx`：Expo starter 保留组件。

### 数据层

- `src/data/product-design.ts`：社区化产品静态内容，包括 `feedPosts`、`resorts`、`topics`、`gear`、`notifications`、`conversations`。
- `src/data/seed.ts`：旧版协作数据。当前用户 `u-tai`，4 个 profiles，3 个 posts，6 条 postMembers，1 条 invite，3 条 comments，2 个 ledgers，5 条 ledgerMembers，2 条 expenses，3 条 settlements。
- `src/data/app-store.tsx`：本地 store（React Context + useState），包含旧版帖子/账本的查询与写入方法。

### 类型

- `src/types/domain.ts`：旧版协作领域类型定义：`Profile`、`Post`、`PostMember`、`PostInvite`、`PostComment`、`Ledger`、`LedgerMember`、`Expense`、`Settlement`。
- `src/types/css-modules.d.ts`：CSS Modules 类型声明。

### Hooks 与常量

- `src/hooks/use-color-scheme.ts` / `.web.ts`：原生/Web 端颜色方案 Hook。
- `src/hooks/use-theme.ts`：基于 `@react-navigation/native` 的主题 Hook。
- `src/constants/theme.ts`：定义 `Colors`、`Fonts`、`Spacing`、`BottomTabInset`、`MaxContentWidth`。
- `src/global.css`：Web 端字体 CSS 自定义属性。

### Supabase

- `src/lib/supabase.ts`：Supabase client 和演示模式判断 `hasSupabaseConfig`。认证存储：原生端用 AsyncStorage，Web SSR 端用内存存储，Web 客户端用 AsyncStorage。
- `supabase/schema.sql`：数据库 schema、RLS policy、realtime publication。
- `.env.example`：Supabase 环境变量示例。

## 当前导航状态

当前实际底部主导航为：

- 首页：`/`
- 发现：`/discover`
- 发布：`/create`
- 消息：`/messages`
- 我的：`/profile`

以下页面存在但不是主 tabs：

- `/resort-detail`
- `/shop`
- `/settings`
- `/my-posts`
- `/ledgers`

注意：原生端 `app-tabs.tsx` 的中文 label 在文件里看起来有编码异常风险，如果继续维护 tab 文案，优先检查编辑器编码并保持 UTF-8。

## 当前数据和功能细节

项目里没有真实完整群聊模块。当前对话能力分两类：

- 新版消息页：`src/app/messages.tsx` 读取 `src/data/product-design.ts` 中的静态 `conversations` / `notifications`。
- 旧版帖子留言：`postComments` 用于拼车/拼房行程协作。

现有旧版留言 seed：

- `post-carpool-1`：Mika 留言“我可以带一副备用雪镜，后排放板包够吗？”
- `post-carpool-1`：Tai 回复“够，板包放后备箱。我们提前一天确认油费估算。”
- `post-lodging-1`：Lina 留言“房东说可以晚一点 check-in，大家周五下班后到也可以。”

当前用户（`currentUserId = 'u-tai'`）加入了 Mammoth 拼车（owner）和 Tahoe cabin 拼房（member），未加入 Big Bear 拼车。

AppStore 写入方法行为细节：

- `createPost(input)`：同时创建帖子和一条 owner 型 `PostMember` 记录。
- `joinPost(postId)`：幂等，不会重复加入；当前用户不会自动升级为 owner。
- `leavePost(postId)`：当前用户只能退出非 owner 成员关系。
- `createInvite(postId)`：生成 7 天过期邀请码，格式为 `帖子ID后4位大写-4位随机数字`。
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

前端类型 vs SQL schema 差异：

- SQL 有 `public.expense_splits` 表，前端 `domain.ts` 中未定义该类型。
- SQL 的 `ledgers.linked_post_ids` 类型为 `uuid[]`，前端定义为 `string[]`。
- SQL 的 `expenses.amount` 和 `settlements.amount` 使用 `numeric(12,2)`，前端为 `number`。

前端目前尚未把本地 store 替换为 Supabase CRUD；实现时要先保持本地类型和 SQL schema 对齐。

## UI 和产品风格

- 当前 UI 是移动优先、高端户外社区风格：白色/浅灰背景、蓝色主色、大图媒体卡、圆角较大。
- 配色定义在 `src/components/mvp-ui.tsx` 的 `palette` 对象。当前主色包括 `primary #0058bc`、`primaryBright #0070eb`、`primarySoft #d8e2ff`、`coral #db3237`、`mint #00837c`、`ink #191c1d`。
- 图片资源目前主要是 `mvp-ui.tsx` 中的 Unsplash URL：`hero`、`powder`、`resort`、`gear`、`lodge`、`trail`、`profile`、`map`。
- 新页面应优先复用 `src/components/mvp-ui.tsx`，保持 `Screen`、`Card`、`MediaCard`、`Pill`、`SectionTitle` 等一致性。
- 中文文案为主，产品名、英文 eyebrow 和少量内容分类可保留英文。
- 不要把当前 App 改成营销落地页；它应该打开就是可浏览的产品体验。
- 如果继续扩展社区 Feed，优先把静态 `product-design.ts` 迁移成结构化类型，而不是在页面里散落硬编码。
- 如果继续扩展旧版拼车/拼房能力，需要注意主导航当前没有直接暴露 `/my-posts` 和 `/ledgers`。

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
- 如果要把新版社区数据落库，先为 feed、media、resorts、gear、notifications、conversations 设计单独类型和表，不要强行塞进旧版 `posts`。
- 如果做真实消息，明确区分“私信/通知”和“帖子留言”，再设计实时订阅。
- 如果做邀请加入，补齐邀请码输入和过期/使用次数校验。
- 如果增强账本，优先处理结算净额抵消、尾差、币种展示和成员变更。
- 如果上线前做安全审查，重点检查 RLS policy 是否覆盖 insert/update/delete 的所有路径。
