export type PostType = 'carpool' | 'lodging';
export type PostStatus = 'open' | 'full' | 'closed';
export type MemberRole = 'owner' | 'member';

export type Profile = {
  id: string;
  nickname: string;
  avatarUrl?: string;
  resortPreference: string;
  createdAt: string;
};

export type Post = {
  id: string;
  type: PostType;
  title: string;
  resort: string;
  tripDate: string;
  locationText: string;
  capacity: number;
  description: string;
  creatorId: string;
  status: PostStatus;
  createdAt: string;
};

export type PostMember = {
  postId: string;
  profileId: string;
  role: MemberRole;
  joinedAt: string;
};

export type PostInvite = {
  id: string;
  postId: string;
  code: string;
  expiresAt: string;
  useCount: number;
};

export type PostComment = {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
};

export type Ledger = {
  id: string;
  title: string;
  currency: 'USD' | 'CAD' | 'CNY';
  creatorId: string;
  linkedPostIds: string[];
  createdAt: string;
};

export type LedgerMember = {
  ledgerId: string;
  profileId: string;
};

export type Expense = {
  id: string;
  ledgerId: string;
  title: string;
  amount: number;
  paidByProfileId: string;
  participantIds: string[];
  date: string;
  note?: string;
};

export type Settlement = {
  id: string;
  ledgerId: string;
  fromProfileId: string;
  toProfileId: string;
  amount: number;
  completed: boolean;
};
