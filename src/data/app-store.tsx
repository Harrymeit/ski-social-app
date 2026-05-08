import React, { createContext, PropsWithChildren, useContext, useMemo, useState } from 'react';

import * as seed from '@/data/seed';
import { Expense, Ledger, LedgerMember, Post, PostComment, PostInvite, PostMember, Profile, Settlement } from '@/types/domain';

type NewPostInput = Pick<Post, 'type' | 'title' | 'resort' | 'tripDate' | 'locationText' | 'capacity' | 'description'>;
type NewLedgerInput = Pick<Ledger, 'title' | 'currency' | 'linkedPostIds'>;
type NewExpenseInput = Pick<Expense, 'ledgerId' | 'title' | 'amount' | 'paidByProfileId' | 'participantIds' | 'date' | 'note'>;

type AppStore = {
  currentUserId: string;
  profiles: Profile[];
  posts: Post[];
  postMembers: PostMember[];
  postInvites: PostInvite[];
  postComments: PostComment[];
  ledgers: Ledger[];
  ledgerMembers: LedgerMember[];
  expenses: Expense[];
  settlements: Settlement[];
  profileById: (id: string) => Profile | undefined;
  membersForPost: (postId: string) => Profile[];
  commentsForPost: (postId: string) => PostComment[];
  ledgersForCurrentUser: () => Ledger[];
  membersForLedger: (ledgerId: string) => Profile[];
  expensesForLedger: (ledgerId: string) => Expense[];
  settlementsForLedger: (ledgerId: string) => Settlement[];
  createPost: (input: NewPostInput) => void;
  joinPost: (postId: string) => void;
  leavePost: (postId: string) => void;
  createInvite: (postId: string) => PostInvite;
  addComment: (postId: string, content: string) => void;
  createLedger: (input: NewLedgerInput) => void;
  addExpense: (input: NewExpenseInput) => void;
  toggleSettlement: (settlementId: string) => void;
};

const StoreContext = createContext<AppStore | null>(null);

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.round(Math.random() * 10000)}`;
}

export function AppStoreProvider({ children }: PropsWithChildren) {
  const [posts, setPosts] = useState(seed.posts);
  const [postMembers, setPostMembers] = useState(seed.postMembers);
  const [postInvites, setPostInvites] = useState(seed.postInvites);
  const [postComments, setPostComments] = useState(seed.postComments);
  const [ledgers, setLedgers] = useState(seed.ledgers);
  const [ledgerMembers, setLedgerMembers] = useState(seed.ledgerMembers);
  const [expenses, setExpenses] = useState(seed.expenses);
  const [settlements, setSettlements] = useState(seed.settlements);

  const store = useMemo<AppStore>(() => {
    const profileById = (id: string) => seed.profiles.find((profile) => profile.id === id);
    const membersForPost = (postId: string) =>
      postMembers
        .filter((member) => member.postId === postId)
        .map((member) => profileById(member.profileId))
        .filter(Boolean) as Profile[];
    const commentsForPost = (postId: string) =>
      postComments
        .filter((comment) => comment.postId === postId)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const ledgersForCurrentUser = () =>
      ledgers.filter((ledger) =>
        ledgerMembers.some(
          (member) => member.ledgerId === ledger.id && member.profileId === seed.currentUserId,
        ),
      );
    const membersForLedger = (ledgerId: string) =>
      ledgerMembers
        .filter((member) => member.ledgerId === ledgerId)
        .map((member) => profileById(member.profileId))
        .filter(Boolean) as Profile[];
    const expensesForLedger = (ledgerId: string) => expenses.filter((expense) => expense.ledgerId === ledgerId);
    const settlementsForLedger = (ledgerId: string) => settlements.filter((settlement) => settlement.ledgerId === ledgerId);

    const createPost = (input: NewPostInput) => {
      const post: Post = {
        ...input,
        id: makeId('post'),
        creatorId: seed.currentUserId,
        status: 'open',
        createdAt: new Date().toISOString(),
      };
      setPosts((current) => [post, ...current]);
      setPostMembers((current) => [
        { postId: post.id, profileId: seed.currentUserId, role: 'owner', joinedAt: new Date().toISOString() },
        ...current,
      ]);
    };

    const joinPost = (postId: string) => {
      setPostMembers((current) => {
        if (current.some((member) => member.postId === postId && member.profileId === seed.currentUserId)) {
          return current;
        }
        return [
          ...current,
          { postId, profileId: seed.currentUserId, role: 'member', joinedAt: new Date().toISOString() },
        ];
      });
    };

    const leavePost = (postId: string) => {
      setPostMembers((current) =>
        current.filter(
          (member) =>
            !(member.postId === postId && member.profileId === seed.currentUserId && member.role !== 'owner'),
        ),
      );
    };

    const createInvite = (postId: string) => {
      const invite: PostInvite = {
        id: makeId('invite'),
        postId,
        code: `${postId.slice(-4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
        useCount: 0,
      };
      setPostInvites((current) => [invite, ...current]);
      return invite;
    };

    const addComment = (postId: string, content: string) => {
      if (!content.trim()) return;
      setPostComments((current) => [
        ...current,
        {
          id: makeId('comment'),
          postId,
          authorId: seed.currentUserId,
          content: content.trim(),
          createdAt: new Date().toISOString(),
        },
      ]);
    };

    const createLedger = (input: NewLedgerInput) => {
      const ledger: Ledger = {
        ...input,
        id: makeId('ledger'),
        creatorId: seed.currentUserId,
        createdAt: new Date().toISOString(),
      };
      setLedgers((current) => [ledger, ...current]);
      setLedgerMembers((current) => [
        { ledgerId: ledger.id, profileId: seed.currentUserId },
        ...current,
      ]);
    };

    const addExpense = (input: NewExpenseInput) => {
      const expense: Expense = { ...input, id: makeId('expense') };
      setExpenses((current) => [expense, ...current]);

      const share = Number((input.amount / input.participantIds.length).toFixed(2));
      const generatedSettlements: Settlement[] = input.participantIds
        .filter((profileId) => profileId !== input.paidByProfileId)
        .map((profileId) => ({
          id: makeId('settlement'),
          ledgerId: input.ledgerId,
          fromProfileId: profileId,
          toProfileId: input.paidByProfileId,
          amount: share,
          completed: false,
        }));
      setSettlements((current) => [...generatedSettlements, ...current]);
    };

    const toggleSettlement = (settlementId: string) => {
      setSettlements((current) =>
        current.map((settlement) =>
          settlement.id === settlementId ? { ...settlement, completed: !settlement.completed } : settlement,
        ),
      );
    };

    return {
      currentUserId: seed.currentUserId,
      profiles: seed.profiles,
      posts,
      postMembers,
      postInvites,
      postComments,
      ledgers,
      ledgerMembers,
      expenses,
      settlements,
      profileById,
      membersForPost,
      commentsForPost,
      ledgersForCurrentUser,
      membersForLedger,
      expensesForLedger,
      settlementsForLedger,
      createPost,
      joinPost,
      leavePost,
      createInvite,
      addComment,
      createLedger,
      addExpense,
      toggleSettlement,
    };
  }, [posts, postMembers, postInvites, postComments, ledgers, ledgerMembers, expenses, settlements]);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useAppStore() {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useAppStore must be used inside AppStoreProvider');
  }
  return store;
}
