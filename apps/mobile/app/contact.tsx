// Mirror of app/contact/page.tsx — support categories, ticket list/detail,
// and the raise-ticket form. Tickets persist locally per device.
import { Colors } from '@/colors';
import {
  getMockTickets,
  generateTicketId,
  supportCategories,
  ticketCategories,
  ticketPriorities,
  statusTints,
  priorityTints,
  type SupportTicket,
  type TicketCategory,
  type TicketPriority,
} from '@/data/support-tickets';
import {
  View as RNView,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  useColorScheme,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PageHeader } from '@/components/page-header';

const TICKETS_KEY = 'manacampus-support-tickets';

type View = { kind: 'list' } | { kind: 'form' } | { kind: 'detail'; ticket: SupportTicket };

const View = RNView;

export default function ContactScreen() {
  const insets = useSafeAreaInsets();
  const scheme = useColorScheme();
  const dark = scheme === 'dark';
  const t = {
    bg: dark ? Colors.backgroundDark : Colors.background,
    card: dark ? Colors.cardDark : Colors.card,
    text: dark ? Colors.foregroundDark : Colors.foreground,
    muted: dark ? Colors.mutedForegroundDark : Colors.mutedForeground,
    border: dark ? Colors.borderDark : Colors.border,
  };

  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [view, setView] = useState<View>({ kind: 'list' });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(TICKETS_KEY)
      .then((raw) => {
        if (raw) setTickets(JSON.parse(raw) as SupportTicket[]);
        else setTickets(getMockTickets());
      })
      .catch(() => setTickets(getMockTickets()));
  }, []);

  const persist = (next: SupportTicket[]) => {
    setTickets(next);
    AsyncStorage.setItem(TICKETS_KEY, JSON.stringify(next)).catch(() => undefined);
  };

  const handleSubmit = (data: {
    name: string;
    mobileNumber: string;
    email?: string;
    category: TicketCategory;
    subject: string;
    description: string;
    priority: TicketPriority;
  }) => {
    const now = new Date().toISOString();
    const newTicket: SupportTicket = {
      id: generateTicketId(),
      subject: data.subject,
      category: data.category,
      status: 'Open',
      priority: data.priority,
      name: data.name,
      mobileNumber: data.mobileNumber,
      email: data.email,
      description: data.description,
      createdAt: now,
      updatedAt: now,
      messages: [
        {
          id: 'msg-init',
          author: 'user',
          authorName: data.name,
          text: data.description,
          timestamp: now,
        },
      ],
    };
    persist([newTicket, ...tickets]);
    setSubmittedId(newTicket.id);
    setView({ kind: 'list' });
  };

  const replyToTicket = (ticket: SupportTicket, text: string) => {
    const updated: SupportTicket = {
      ...ticket,
      updatedAt: new Date().toISOString(),
      messages: [
        ...ticket.messages,
        { id: `msg-${Date.now()}`, author: 'user', authorName: ticket.name, text, timestamp: new Date().toISOString() },
      ],
    };
    persist(tickets.map((x) => (x.id === updated.id ? updated : x)));
    setView({ kind: 'detail', ticket: updated });
  };

  const closeTicket = (ticket: SupportTicket) => {
    const updated: SupportTicket = { ...ticket, status: 'Closed', updatedAt: new Date().toISOString() };
    persist(tickets.map((x) => (x.id === updated.id ? updated : x)));
    setView({ kind: 'list' });
  };

  return (
    <View style={[styles.container, { backgroundColor: t.bg, paddingTop: insets.top }]}>
      {view.kind === 'form' ? (
        <TicketForm t={t} onSubmit={handleSubmit} onCancel={() => setView({ kind: 'list' })} />
      ) : view.kind === 'detail' ? (
        <TicketDetailView
          ticket={view.ticket}
          t={t}
          onBack={() => setView({ kind: 'list' })}
          onReply={(text) => replyToTicket(view.ticket, text)}
          onClose={() => closeTicket(view.ticket)}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.scroll}>
          <PageHeader
            title="Contact & Support"
            teluguTitle="సంప్రదించండి & సహాయం"
            description="Contact ManaCampus for assistance, technical problems, information issues, safety concerns, and other support."
          />

          {submittedId ? (
            <View style={[styles.confirmCard, { backgroundColor: 'rgba(5,150,105,0.08)', borderColor: 'rgba(5,150,105,0.3)' }]}>
              <Ionicons name="checkmark-circle" size={18} color={Colors.success} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.confirmTitle, { color: Colors.success }]}>Ticket submitted</Text>
                <Text style={{ fontSize: 12, color: t.muted }}>
                  Your ticket ID is {submittedId}. We will get back to you soon.
                </Text>
              </View>
              <Pressable onPress={() => setSubmittedId(null)} hitSlop={8}>
                <Ionicons name="close" size={16} color={t.muted} />
              </Pressable>
            </View>
          ) : null}

          <Text style={[styles.sectionTitle, { color: t.text }]}>Contact Categories</Text>
          <Text style={[styles.sectionDesc, { color: t.muted }]}>Choose the category that best fits your needs.</Text>
          <View style={{ gap: 10 }}>
            {supportCategories.map((cat) => (
              <View key={cat.label} style={[styles.catCard, { backgroundColor: t.card, borderColor: t.border }]}>
                <View style={[styles.catIcon, { backgroundColor: 'rgba(13,78,76,0.1)' }]}>
                  <Ionicons name={cat.icon} size={17} color={Colors.primary} />
                </View>
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.catLabel, { color: t.text }]}>{cat.label}</Text>
                  <Text style={[styles.catDesc, { color: t.muted }]}>{cat.description}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={[styles.raiseCard, { borderColor: 'rgba(13,78,76,0.2)', backgroundColor: 'rgba(13,78,76,0.05)' }]}>
            <View style={styles.raiseIcon}>
              <Ionicons name="ticket" size={18} color="#FFFFFF" />
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[styles.raiseTitle, { color: t.text }]}>Raise a Support Ticket</Text>
              <Text style={{ fontSize: 12, color: t.muted }}>Submit a support ticket and track its status.</Text>
            </View>
            <Pressable style={styles.newTicketBtn} onPress={() => setView({ kind: 'form' })}>
              <Ionicons name="ticket" size={13} color="#FFFFFF" />
              <Text style={styles.newTicketText}>New Ticket</Text>
            </Pressable>
          </View>

          <Text style={[styles.sectionTitle, { color: t.text, marginTop: 8 }]}>My Tickets</Text>
          <View style={{ gap: 10 }}>
            {tickets.length === 0 ? (
              <Text style={{ fontSize: 13, color: t.muted, textAlign: 'center', paddingVertical: 24 }}>
                No tickets yet.
              </Text>
            ) : (
              tickets.map((ticket) => (
                <Pressable
                  key={ticket.id}
                  onPress={() => setView({ kind: 'detail', ticket })}
                  style={[styles.ticketCard, { backgroundColor: t.card, borderColor: t.border }]}
                >
                  <View style={styles.ticketTop}>
                    <Text style={[styles.ticketId, { color: Colors.primary }]}>{ticket.id}</Text>
                    <Badge text={ticket.status} tint={statusTints[ticket.status]} />
                  </View>
                  <Text style={[styles.ticketSubject, { color: t.text }]} numberOfLines={1}>
                    {ticket.subject}
                  </Text>
                  <View style={styles.ticketBottom}>
                    <Badge text={ticket.priority} tint={priorityTints[ticket.priority]} outline />
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <Ionicons name="chatbubble" size={11} color={t.muted} />
                      <Text style={{ fontSize: 11, color: t.muted }}>{ticket.messages.length}</Text>
                      <Ionicons name="chevron-forward" size={13} color={t.muted} />
                    </View>
                  </View>
                </Pressable>
              ))
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

function Badge({ text, tint, outline }: { text: string; tint: string; outline?: boolean }) {
  return (
    <View
      style={{
        borderRadius: 999,
        borderWidth: 1,
        borderColor: outline ? `${tint}55` : 'transparent',
        backgroundColor: outline ? 'transparent' : `${tint}1A`,
        paddingHorizontal: 8,
        paddingVertical: 2,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ fontSize: 10, fontWeight: '600', color: tint }}>{text}</Text>
    </View>
  );
}

function TicketForm({
  t,
  onSubmit,
  onCancel,
}: {
  t: { card: string; text: string; muted: string; border: string };
  onSubmit: (data: {
    name: string;
    mobileNumber: string;
    email?: string;
    category: TicketCategory;
    subject: string;
    description: string;
    priority: TicketPriority;
  }) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<TicketCategory>('Account & Login');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TicketPriority>('Normal');

  const valid = name.trim() && mobileNumber.trim() && subject.trim() && description.trim();

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.formHead}>
        <Pressable onPress={onCancel} hitSlop={8} style={[styles.formBack, { borderColor: t.border }]}>
          <Ionicons name="chevron-back" size={16} color={t.muted} />
        </Pressable>
        <Text style={[styles.formTitle, { color: t.text }]}>Raise a Support Ticket</Text>
      </View>

      <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border, gap: 12 }]}>
        <Text style={[styles.label, { color: t.text }]}>Name *</Text>
        <TextInput style={[styles.input, { borderColor: t.border, color: t.text }]} placeholder="Your full name" placeholderTextColor={t.muted} value={name} onChangeText={setName} />
        <Text style={[styles.label, { color: t.text }]}>Mobile Number *</Text>
        <TextInput style={[styles.input, { borderColor: t.border, color: t.text }]} placeholder="10-digit mobile number" placeholderTextColor={t.muted} value={mobileNumber} onChangeText={setMobileNumber} keyboardType="phone-pad" />
        <Text style={[styles.label, { color: t.text }]}>Email (optional)</Text>
        <TextInput style={[styles.input, { borderColor: t.border, color: t.text }]} placeholder="you@example.com" placeholderTextColor={t.muted} value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
        <Text style={[styles.label, { color: t.text }]}>Category *</Text>
        <View style={styles.chipWrap}>
          {ticketCategories.map((c) => (
            <Chip key={c} active={category === c} onPress={() => setCategory(c)} t={t}>
              {c}
            </Chip>
          ))}
        </View>
        <Text style={[styles.label, { color: t.text }]}>Subject *</Text>
        <TextInput style={[styles.input, { borderColor: t.border, color: t.text }]} placeholder="Brief summary" placeholderTextColor={t.muted} value={subject} onChangeText={setSubject} />
        <Text style={[styles.label, { color: t.text }]}>Description *</Text>
        <TextInput
          style={[styles.input, { borderColor: t.border, color: t.text, height: 96, textAlignVertical: 'top', paddingTop: 10 }]}
          placeholder="Describe the issue in detail"
          placeholderTextColor={t.muted}
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <Text style={[styles.label, { color: t.text }]}>Priority</Text>
        <View style={styles.chipWrap}>
          {ticketPriorities.map((p) => (
            <Chip key={p} active={priority === p} onPress={() => setPriority(p)} t={t}>
              {p}
            </Chip>
          ))}
        </View>
        <Pressable
          style={[styles.submitBtn, !valid && { opacity: 0.5 }]}
          onPress={() => {
            if (valid)
              onSubmit({
                name: name.trim(),
                mobileNumber: mobileNumber.trim(),
                email: email.trim() || undefined,
                category,
                subject: subject.trim(),
                description: description.trim(),
                priority,
              });
          }}
          disabled={!valid}
        >
          <Ionicons name="send" size={15} color="#FFFFFF" />
          <Text style={styles.submitText}>Submit Ticket</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function TicketDetailView({
  ticket,
  t,
  onBack,
  onReply,
  onClose,
}: {
  ticket: SupportTicket;
  t: { card: string; text: string; muted: string; border: string };
  onBack: () => void;
  onReply: (text: string) => void;
  onClose: () => void;
}) {
  const [reply, setReply] = useState('');
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.formHead}>
          <Pressable onPress={onBack} hitSlop={8} style={[styles.formBack, { borderColor: t.border }]}>
            <Ionicons name="chevron-back" size={16} color={t.muted} />
          </Pressable>
          <Text style={[styles.formTitle, { color: t.text }]} numberOfLines={1}>
            {ticket.subject}
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border, gap: 8 }]}>
          <View style={styles.ticketTop}>
            <Text style={[styles.ticketId, { color: Colors.primary }]}>{ticket.id}</Text>
            <Badge text={ticket.status} tint={statusTints[ticket.status]} />
          </View>
          <Text style={{ fontSize: 12, color: t.muted }}>
            {ticket.category} · Priority: {ticket.priority}
          </Text>
        </View>

        <View style={{ gap: 10 }}>
          {ticket.messages.map((m) => (
            <View
              key={m.id}
              style={[
                styles.msgCard,
                {
                  backgroundColor: m.author === 'support' ? 'rgba(13,78,76,0.06)' : t.card,
                  borderColor: t.border,
                  alignSelf: m.author === 'support' ? 'stretch' : 'stretch',
                },
              ]}
            >
              <View style={styles.msgHead}>
                <Ionicons name={m.author === 'support' ? 'shield-checkmark' : 'person'} size={12} color={m.author === 'support' ? Colors.primary : t.muted} />
                <Text style={[styles.msgAuthor, { color: t.text }]}>{m.authorName}</Text>
                <Text style={{ fontSize: 10, color: t.muted }}>{m.timestamp.slice(0, 10)}</Text>
              </View>
              <Text style={{ fontSize: 13, lineHeight: 19.5, color: t.text }}>{m.text}</Text>
            </View>
          ))}
        </View>

        {ticket.status !== 'Closed' ? (
          <View style={[styles.card, { backgroundColor: t.card, borderColor: t.border, gap: 10 }]}>
            <TextInput
              style={[styles.input, { borderColor: t.border, color: t.text, height: 72, textAlignVertical: 'top', paddingTop: 10 }]}
              placeholder="Write a reply..."
              placeholderTextColor={t.muted}
              value={reply}
              onChangeText={setReply}
              multiline
            />
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Pressable
                style={[styles.outlineBtn, { borderColor: t.border, flex: 1 }]}
                onPress={onClose}
              >
                <Ionicons name="close-circle" size={14} color={t.muted} />
                <Text style={[styles.outlineBtnText, { color: t.muted }]}>Close Ticket</Text>
              </Pressable>
              <Pressable
                style={[styles.submitBtn, { flex: 1, paddingVertical: 10 }, !reply.trim() && { opacity: 0.5 }]}
                onPress={() => {
                  if (reply.trim()) {
                    onReply(reply.trim());
                    setReply('');
                  }
                }}
                disabled={!reply.trim()}
              >
                <Ionicons name="send" size={14} color="#FFFFFF" />
                <Text style={styles.submitText}>Send Reply</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

function Chip({
  active,
  onPress,
  children,
  t,
}: {
  active: boolean;
  onPress: () => void;
  children: React.ReactNode;
  t: { border: string; muted: string };
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        { borderColor: active ? Colors.primary : t.border, backgroundColor: active ? 'rgba(13,78,76,0.08)' : 'transparent' },
      ]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40, gap: 12 },
  confirmCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  confirmTitle: { fontSize: 13, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '600' },
  sectionDesc: { fontSize: 13, marginTop: -6 },
  catCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, borderRadius: 12, borderWidth: 1, padding: 14 },
  catIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  catLabel: { fontSize: 13, fontWeight: '600' },
  catDesc: { fontSize: 12, marginTop: 2, lineHeight: 17 },
  raiseCard: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: 14, borderWidth: 1, padding: 16 },
  raiseIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.primary, alignItems: 'center', justifyContent: 'center' },
  raiseTitle: { fontSize: 15, fontWeight: '600' },
  newTicketBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: Colors.primary, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 8 },
  newTicketText: { fontSize: 12, fontWeight: '600', color: '#FFFFFF' },
  ticketCard: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 6 },
  ticketTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ticketId: { fontSize: 11, fontWeight: '700' },
  ticketSubject: { fontSize: 14, fontWeight: '600' },
  ticketBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  formHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  formBack: { width: 32, height: 32, borderRadius: 9, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  formTitle: { fontSize: 17, fontWeight: '600', flex: 1 },
  card: { borderRadius: 14, borderWidth: 1, padding: 16 },
  label: { fontSize: 13, fontWeight: '500' },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 14 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderRadius: 8, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 6 },
  submitBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, backgroundColor: Colors.primary, borderRadius: 10, paddingVertical: 12 },
  submitText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  outlineBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderRadius: 10, borderWidth: 1, paddingVertical: 10 },
  outlineBtnText: { fontSize: 13, fontWeight: '600' },
  msgCard: { borderRadius: 12, borderWidth: 1, padding: 12, gap: 6 },
  msgHead: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  msgAuthor: { fontSize: 12, fontWeight: '600', flex: 1 },
});
