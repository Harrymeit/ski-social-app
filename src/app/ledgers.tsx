import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, Field, Header, palette, Pill, Screen, textStyles } from '@/components/mvp-ui';
import { useAppStore } from '@/data/app-store';

export default function LedgersScreen() {
  const store = useAppStore();
  const ledgers = store.ledgersForCurrentUser();
  const [selectedLedgerId, setSelectedLedgerId] = useState(ledgers[0]?.id);
  const selectedLedger = ledgers.find((ledger) => ledger.id === selectedLedgerId) ?? ledgers[0];
  const [ledgerDraft, setLedgerDraft] = useState({ title: '', currency: 'USD' as const });
  const members = useMemo(
    () => (selectedLedger ? store.membersForLedger(selectedLedger.id) : []),
    [selectedLedger, store],
  );
  const [expenseDraft, setExpenseDraft] = useState({
    title: '',
    amount: '',
    paidByProfileId: store.currentUserId,
    participantIds: members.map((member) => member.id),
    note: '',
  });

  const balances = useMemo(() => {
    if (!selectedLedger) return [];
    const totals = new Map<string, number>();
    members.forEach((member) => totals.set(member.id, 0));
    store.expensesForLedger(selectedLedger.id).forEach((expense) => {
      totals.set(expense.paidByProfileId, (totals.get(expense.paidByProfileId) ?? 0) + expense.amount);
      const share = expense.amount / expense.participantIds.length;
      expense.participantIds.forEach((profileId) => {
        totals.set(profileId, (totals.get(profileId) ?? 0) - share);
      });
    });
    return Array.from(totals.entries()).map(([profileId, amount]) => ({
      profile: store.profileById(profileId),
      amount: Number(amount.toFixed(2)),
    }));
  }, [members, selectedLedger, store]);

  function addLedger() {
    if (!ledgerDraft.title.trim()) return;
    store.createLedger({ title: ledgerDraft.title.trim(), currency: ledgerDraft.currency, linkedPostIds: [] });
    setLedgerDraft({ title: '', currency: 'USD' });
  }

  function addExpense() {
    if (!selectedLedger || !expenseDraft.title.trim() || !Number(expenseDraft.amount)) return;
    store.addExpense({
      ledgerId: selectedLedger.id,
      title: expenseDraft.title.trim(),
      amount: Number(expenseDraft.amount),
      paidByProfileId: expenseDraft.paidByProfileId,
      participantIds: expenseDraft.participantIds.length ? expenseDraft.participantIds : members.map((member) => member.id),
      date: new Date().toISOString().slice(0, 10),
      note: expenseDraft.note.trim(),
    });
    setExpenseDraft({
      title: '',
      amount: '',
      paidByProfileId: store.currentUserId,
      participantIds: members.map((member) => member.id),
      note: '',
    });
  }

  return (
    <Screen>
      <Header title="独立 AA 账本" eyebrow="Ledger" />

      <View style={styles.ledgerTabs}>
        {ledgers.map((ledger) => (
          <Pressable
            key={ledger.id}
            onPress={() => setSelectedLedgerId(ledger.id)}
            style={[styles.ledgerTab, selectedLedger?.id === ledger.id && styles.ledgerTabActive]}>
            <Text style={[styles.ledgerTabText, selectedLedger?.id === ledger.id && styles.ledgerTabTextActive]}>
              {ledger.title}
            </Text>
          </Pressable>
        ))}
      </View>

      {selectedLedger ? (
        <Card>
          <View style={styles.rowBetween}>
            <View style={{ flex: 1 }}>
              <Text style={textStyles.h2}>{selectedLedger.title}</Text>
              <Text style={textStyles.body}>{selectedLedger.currency} · {members.length} 位成员</Text>
            </View>
            <Pill tone="teal">独立账本</Pill>
          </View>

          <Text style={textStyles.h3}>余额</Text>
          {balances.map(({ profile, amount }) => (
            <View key={profile?.id} style={styles.balanceRow}>
              <Text style={styles.balanceName}>{profile?.nickname}</Text>
              <Text style={[styles.balanceAmount, amount > 0 ? styles.positive : amount < 0 ? styles.negative : null]}>
                {amount > 0 ? `应收 ${amount.toFixed(2)}` : amount < 0 ? `应付 ${Math.abs(amount).toFixed(2)}` : '已平'}
              </Text>
            </View>
          ))}

          <Text style={textStyles.h3}>费用</Text>
          {store.expensesForLedger(selectedLedger.id).map((expense) => (
            <View key={expense.id} style={styles.expenseRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.expenseTitle}>{expense.title}</Text>
                <Text style={textStyles.meta}>
                  {store.profileById(expense.paidByProfileId)?.nickname} 垫付 · {expense.participantIds.length} 人平分
                </Text>
              </View>
              <Text style={styles.expenseAmount}>{expense.amount.toFixed(2)}</Text>
            </View>
          ))}

          <Text style={textStyles.h3}>结算</Text>
          {store.settlementsForLedger(selectedLedger.id).map((settlement) => (
            <Pressable key={settlement.id} onPress={() => store.toggleSettlement(settlement.id)} style={styles.settlementRow}>
              <Text style={textStyles.body}>
                {store.profileById(settlement.fromProfileId)?.nickname} 给 {store.profileById(settlement.toProfileId)?.nickname}
              </Text>
              <Pill tone={settlement.completed ? 'teal' : 'gold'}>
                {settlement.completed ? '已结清' : `${settlement.amount.toFixed(2)}`}
              </Pill>
            </Pressable>
          ))}
        </Card>
      ) : null}

      {selectedLedger ? (
        <Card>
          <Text style={textStyles.h2}>新增费用</Text>
          <Field label="费用标题" value={expenseDraft.title} onChangeText={(title) => setExpenseDraft((current) => ({ ...current, title }))} placeholder="油费、停车费、房费、清洁费" />
          <Field label="金额" value={expenseDraft.amount} onChangeText={(amount) => setExpenseDraft((current) => ({ ...current, amount }))} keyboardType="decimal-pad" placeholder="92" />
          <Text style={styles.label}>垫付人</Text>
          <View style={styles.memberWrap}>
            {members.map((member) => (
              <Pressable key={member.id} onPress={() => setExpenseDraft((current) => ({ ...current, paidByProfileId: member.id }))}>
                <Pill tone={expenseDraft.paidByProfileId === member.id ? 'teal' : 'neutral'}>{member.nickname}</Pill>
              </Pressable>
            ))}
          </View>
          <Text style={styles.label}>参与分摊人</Text>
          <View style={styles.memberWrap}>
            {members.map((member) => {
              const selected = expenseDraft.participantIds.includes(member.id);
              return (
                <Pressable
                  key={member.id}
                  onPress={() =>
                    setExpenseDraft((current) => ({
                      ...current,
                      participantIds: selected
                        ? current.participantIds.filter((id) => id !== member.id)
                        : [...current.participantIds, member.id],
                    }))
                  }>
                  <Pill tone={selected ? 'teal' : 'neutral'}>{member.nickname}</Pill>
                </Pressable>
              );
            })}
          </View>
          <Field label="备注" value={expenseDraft.note} onChangeText={(note) => setExpenseDraft((current) => ({ ...current, note }))} placeholder="可选" />
          <Button label="添加费用并生成结算" onPress={addExpense} />
        </Card>
      ) : null}

      <Card>
        <Text style={textStyles.h2}>创建新账本</Text>
        <Field label="账本标题" value={ledgerDraft.title} onChangeText={(title) => setLedgerDraft((current) => ({ ...current, title }))} placeholder="例如：Tahoe 周末 cabin" />
        <Button label="创建 USD 账本" onPress={addLedger} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  ledgerTabs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ledgerTab: {
    backgroundColor: '#e8eef0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  ledgerTabActive: {
    backgroundColor: palette.ink,
  },
  ledgerTabText: {
    color: palette.muted,
    fontWeight: '800',
  },
  ledgerTabTextActive: {
    color: '#ffffff',
  },
  rowBetween: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  balanceRow: {
    alignItems: 'center',
    backgroundColor: '#f7fafb',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
  },
  balanceName: {
    color: palette.ink,
    fontWeight: '800',
  },
  balanceAmount: {
    color: palette.muted,
    fontWeight: '900',
  },
  positive: {
    color: palette.pine,
  },
  negative: {
    color: palette.coral,
  },
  expenseRow: {
    alignItems: 'center',
    borderBottomColor: palette.line,
    borderBottomWidth: 1,
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 10,
  },
  expenseTitle: {
    color: palette.ink,
    fontSize: 15,
    fontWeight: '800',
  },
  expenseAmount: {
    color: palette.ink,
    fontSize: 16,
    fontWeight: '900',
  },
  settlementRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  label: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  memberWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});
