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

- Expo 55，React 19，React Native 0.83。
- Expo Router，入口为 `expo-router/entry`。
- TypeScript 严格模式。
- Supabase JS v2，配置从 `app.config.js` 的 `extra.supabaseUrl` 和 `extra.supabaseAnonKey` 注入。
- 本地状态目前由 React Context + seed 数据驱动，主要在 `src/data/app-store.tsx`。

## 常用命令

- 安装依赖：`npm install`
- 启动开发：`npm start`
- Web 启动：`npm run web`
- Android：`npm run android`
- iOS：`npm run ios`
- Lint：`npm run lint`

不要随意运行 `npm run reset-project`，它是模板重置脚本，可能移动/改写 starter 目录结构。

## 目录导览

- `src/app/_layout.tsx`：挂载主题、`AppStoreProvider`、启动动画和标签导航。
- `src/app/index.tsx`：发现页。筛选拼车/拼房帖子，展开帖子协作区，加入/退出帖子，生成邀请，发布留言，发布新帖子。
- `src/app/my-posts.tsx`：我的帖子页。展示当前用户已加入的帖子和邀请码。
- `src/app/ledgers.tsx`：独立 AA 账本页。展示账本、余额、费用、结算，支持新增费用和创建账本。
- `src/app/profile.tsx`：我的页面。展示个人资料、登录状态、Apple/Google 登录按钮和 MVP 边界说明。
- `src/components/mvp-ui.tsx`：MVP 共用 UI 组件与配色，包括 `Screen`、`Header`、`Card`、`Pill`、`Button`、`Field`、`EmptyState`。
- `src/components/app-tabs.tsx`：原生端 tabs。
- `src/components/app-tabs.web.tsx`：Web 端自定义 tabs。
- `src/data/seed.ts`：演示数据。
- `src/data/app-store.tsx`：本地 store、查询方法和写入方法。
- `src/types/domain.ts`：领域类型定义。
- `src/lib/supabase.ts`：Supabase client 和演示模式判断。
- `supabase/schema.sql`：数据库 schema、RLS policy、realtime publication。

## 当前数据和“对话”内容

项目里没有独立的完整群聊模块；当前对话能力是帖子留言 `postComments`，用于行程协作。

现有留言 seed：

- `post-carpool-1`：Mika 留言「我可以带一副备用雪镜，后排放板包够吗？」
- `post-carpool-1`：Tai 回复「够，板包放后备箱。我们提前一天确认油费估算。」
- `post-lodging-1`：Lina 留言「房东说可以晚一点 check-in，大家周五下班后到也可以。」

后续如果扩展聊天，请优先延续“轻量行程协作留言”的产品边界，不要直接做公开陌生人群聊或完整实时群聊，除非需求明确升级。

## 领域模型

主要类型在 `src/types/domain.ts`：

- `Profile`：用户资料，含昵称、头像、常去雪场。
- `Post`：拼车/拼房帖子，含类型、标题、雪场、日期、文字地点、人数上限、说明、创建者和状态。
- `PostMember`：帖子成员，角色为 `owner` 或 `member`。
- `PostInvite`：帖子邀请码，含过期时间和使用次数。
- `PostComment`：帖子留言。
- `Ledger`：独立账本，支持 `USD`、`CAD`、`CNY`。
- `LedgerMember`：账本成员。
- `Expense`：费用，含垫付人、参与分摊人、日期和备注。
- `Settlement`：结算记录，含付款人、收款人、金额和完成状态。

## 本地 Store 行为

`useAppStore()` 必须在 `AppStoreProvider` 内使用。当前用户固定为 `u-tai`。

重要方法：

- `membersForPost(postId)`：返回帖子成员资料。
- `commentsForPost(postId)`：按 `createdAt` 升序返回留言。
- `ledgersForCurrentUser()`：返回当前用户参与的账本。
- `membersForLedger(ledgerId)`：返回账本成员资料。
- `expensesForLedger(ledgerId)`：返回账本费用。
- `settlementsForLedger(ledgerId)`：返回账本结算。
- `createPost(input)`：创建帖子，并自动把当前用户加入为 owner。
- `joinPost(postId)`：当前用户加入帖子；如果已加入则不重复添加。
- `leavePost(postId)`：当前用户只能退出非 owner 成员关系。
- `createInvite(postId)`：生成一条邀请码。
- `addComment(postId, content)`：空留言会被忽略。
- `createLedger(input)`：创建账本，并自动把当前用户加入为账本成员。
- `addExpense(input)`：新增费用，并按参与人平均分摊生成结算。
- `toggleSettlement(settlementId)`：切换结算完成状态。

注意：当前 `addExpense` 的结算生成是简单平均分摊，不会抵消历史债务，也没有处理四舍五入尾差的精细分配。

## Supabase 设计

`supabase/schema.sql` 已定义：

- 表：`profiles`、`posts`、`post_members`、`post_invites`、`post_comments`、`ledgers`、`ledger_members`、`expenses`、`expense_splits`、`settlements`。
- 枚举：`post_type`、`post_status`、`member_role`。
- helper function：`is_post_member(target_post_id)`、`is_ledger_member(target_ledger_id)`。
- RLS：成员只能读自己参与的帖子/账本相关内容；创建者管理帖子、邀请、账本成员；账本成员可管理结算。
- Realtime publication：`post_comments`、`post_members`、`expenses`、`settlements`。

前端目前尚未把本地 store 替换为 Supabase CRUD；实现时要先保持本地类型和 SQL schema 对齐。

## UI 和产品风格

- 当前 UI 是安静、实用的移动优先 MVP：白色卡片、8px 圆角、frost/teal/coral/gold 小标签。
- 不要把简单工具页改成营销落地页。
- 表单、按钮、标签尽量复用 `src/components/mvp-ui.tsx`。
- 文案以中文为主，产品名和少量英文 eyebrow 可保留。
- 地点仍是文字字段，MVP 不接地图。
- 帖子类型目前只支持 `carpool` 和 `lodging`。

## 开发约束

- 不要批量删除文件或目录。
- 禁止使用 `del /s`、`rd /s`、`rmdir /s`、`Remove-Item -Recurse`、`rm -rf`。
- 需要删除文件时，只能一次删除一个明确路径的文件，例如 `Remove-Item "C:\path\to\file.txt"`。
- 如果需要批量删除文件，应停止并让用户手动删除。
- 不要回滚用户已有改动；当前仓库可能有大量未提交/新增文件。
- 尽量避免编辑 `dist`、`.expo`、`node_modules` 等生成目录。
- 保持 UTF-8 编码，尤其是中文文案文件。

## 后续开发建议

- 如果接 Supabase，先实现 profile/session 同步，再逐步迁移 posts、comments、ledgers。
- 如果做邀请加入，补齐邀请码输入和过期/使用次数校验。
- 如果增强账本，优先处理结算净额抵消、尾差、币种展示和成员变更。
- 如果扩展留言，优先做帖子内实时留言订阅，而不是完整群聊。
- 如果上线前做安全审查，重点检查 RLS policy 是否覆盖 insert/update/delete 的所有路径。
