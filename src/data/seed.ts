import { Expense, Ledger, LedgerMember, Post, PostComment, PostInvite, PostMember, Profile, Settlement } from '@/types/domain';

export const currentUserId = 'u-tai';

export const profiles: Profile[] = [
  {
    id: currentUserId,
    nickname: 'Tai',
    resortPreference: 'Palisades Tahoe / Mammoth',
    createdAt: '2026-01-02T10:00:00.000Z',
  },
  {
    id: 'u-lina',
    nickname: 'Lina',
    resortPreference: 'Mammoth',
    createdAt: '2026-01-04T10:00:00.000Z',
  },
  {
    id: 'u-jay',
    nickname: 'Jay',
    resortPreference: 'Big Bear',
    createdAt: '2026-01-08T10:00:00.000Z',
  },
  {
    id: 'u-mika',
    nickname: 'Mika',
    resortPreference: 'Park City',
    createdAt: '2026-01-09T10:00:00.000Z',
  },
];

export const posts: Post[] = [
  {
    id: 'post-carpool-1',
    type: 'carpool',
    title: '周六去 Mammoth，车上还剩 2 个位置',
    resort: 'Mammoth Mountain',
    tripDate: '2026-05-16',
    locationText: 'Irvine 早上 5:30 出发，可在 Rowland Heights 接人',
    capacity: 4,
    description: '当天往返，车费按油费和停车费 AA。适合能准时出发的雪友。',
    creatorId: currentUserId,
    status: 'open',
    createdAt: '2026-05-06T15:00:00.000Z',
  },
  {
    id: 'post-lodging-1',
    type: 'lodging',
    title: 'Tahoe 两晚 cabin 找 2 人拼房',
    resort: 'Palisades Tahoe',
    tripDate: '2026-05-23',
    locationText: 'Truckee 附近，开车 18 分钟到雪场',
    capacity: 6,
    description: '已有 4 人，房间可睡 6 人。希望一起做饭，房费和清洁费 AA。',
    creatorId: 'u-lina',
    status: 'open',
    createdAt: '2026-05-06T18:00:00.000Z',
  },
  {
    id: 'post-carpool-2',
    type: 'carpool',
    title: 'Big Bear 夜滑拼车',
    resort: 'Snow Summit',
    tripDate: '2026-05-10',
    locationText: 'Pasadena 14:00 出发，晚上回',
    capacity: 3,
    description: '适合初中级，一起练 carving。已有雪链。',
    creatorId: 'u-jay',
    status: 'open',
    createdAt: '2026-05-05T12:00:00.000Z',
  },
];

export const postMembers: PostMember[] = [
  { postId: 'post-carpool-1', profileId: currentUserId, role: 'owner', joinedAt: '2026-05-06T15:00:00.000Z' },
  { postId: 'post-carpool-1', profileId: 'u-mika', role: 'member', joinedAt: '2026-05-07T08:00:00.000Z' },
  { postId: 'post-lodging-1', profileId: 'u-lina', role: 'owner', joinedAt: '2026-05-06T18:00:00.000Z' },
  { postId: 'post-lodging-1', profileId: currentUserId, role: 'member', joinedAt: '2026-05-06T19:00:00.000Z' },
  { postId: 'post-lodging-1', profileId: 'u-jay', role: 'member', joinedAt: '2026-05-06T20:00:00.000Z' },
  { postId: 'post-carpool-2', profileId: 'u-jay', role: 'owner', joinedAt: '2026-05-05T12:00:00.000Z' },
];

export const postInvites: PostInvite[] = [
  {
    id: 'invite-1',
    postId: 'post-carpool-1',
    code: 'MAMMOTH-516',
    expiresAt: '2026-05-15T23:59:59.000Z',
    useCount: 2,
  },
];

export const postComments: PostComment[] = [
  {
    id: 'comment-1',
    postId: 'post-carpool-1',
    authorId: 'u-mika',
    content: '我可以带一副备用雪镜，后排放板包够吗？',
    createdAt: '2026-05-07T10:00:00.000Z',
  },
  {
    id: 'comment-2',
    postId: 'post-carpool-1',
    authorId: currentUserId,
    content: '够，板包放后备箱。我们提前一天确认油费估算。',
    createdAt: '2026-05-07T10:10:00.000Z',
  },
  {
    id: 'comment-3',
    postId: 'post-lodging-1',
    authorId: 'u-lina',
    content: '房东说可以晚一点 check-in，大家周五下班后到也可以。',
    createdAt: '2026-05-07T11:30:00.000Z',
  },
];

export const ledgers: Ledger[] = [
  {
    id: 'ledger-1',
    title: 'Mammoth 周六拼车费用',
    currency: 'USD',
    creatorId: currentUserId,
    linkedPostIds: ['post-carpool-1'],
    createdAt: '2026-05-07T09:00:00.000Z',
  },
  {
    id: 'ledger-2',
    title: 'Tahoe cabin 两晚',
    currency: 'USD',
    creatorId: 'u-lina',
    linkedPostIds: ['post-lodging-1'],
    createdAt: '2026-05-07T09:30:00.000Z',
  },
];

export const ledgerMembers: LedgerMember[] = [
  { ledgerId: 'ledger-1', profileId: currentUserId },
  { ledgerId: 'ledger-1', profileId: 'u-mika' },
  { ledgerId: 'ledger-2', profileId: currentUserId },
  { ledgerId: 'ledger-2', profileId: 'u-lina' },
  { ledgerId: 'ledger-2', profileId: 'u-jay' },
];

export const expenses: Expense[] = [
  {
    id: 'expense-1',
    ledgerId: 'ledger-1',
    title: '油费预估',
    amount: 92,
    paidByProfileId: currentUserId,
    participantIds: [currentUserId, 'u-mika'],
    date: '2026-05-16',
    note: '按实际加油小票调整',
  },
  {
    id: 'expense-2',
    ledgerId: 'ledger-2',
    title: '房费定金',
    amount: 540,
    paidByProfileId: 'u-lina',
    participantIds: [currentUserId, 'u-lina', 'u-jay'],
    date: '2026-05-07',
  },
];

export const settlements: Settlement[] = [
  {
    id: 'settlement-1',
    ledgerId: 'ledger-1',
    fromProfileId: 'u-mika',
    toProfileId: currentUserId,
    amount: 46,
    completed: false,
  },
  {
    id: 'settlement-2',
    ledgerId: 'ledger-2',
    fromProfileId: currentUserId,
    toProfileId: 'u-lina',
    amount: 180,
    completed: false,
  },
  {
    id: 'settlement-3',
    ledgerId: 'ledger-2',
    fromProfileId: 'u-jay',
    toProfileId: 'u-lina',
    amount: 180,
    completed: false,
  },
];
