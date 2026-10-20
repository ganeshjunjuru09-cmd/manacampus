'use client';

import { useState, useMemo } from 'react';
import { PageHeader } from '@/components/layout/page-header';
import { Container } from '@/components/layout/container';
import { useAuth } from '@/lib/auth-context';
import { useWelcomeLogin } from '@/components/entry/welcome-login-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  type SupportTicket,
  type TicketStatus,
  type TicketCategory,
  type TicketPriority,
  ticketCategories,
  ticketPriorities,
  supportCategories,
  getMockTickets,
  generateTicketId,
  statusColors,
  priorityColors,
} from '@/lib/support-tickets';
import {
  LifeBuoy,
  Wrench,
  FileText,
  ShieldAlert,
  Building2,
  Ticket,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Paperclip,
  Send,
  ArrowLeft,
  Lock,
  MessageSquare,
  Clock,
  X,
} from 'lucide-react';

const iconMap: Record<string, typeof LifeBuoy> = {
  LifeBuoy,
  Wrench,
  FileText,
  ShieldAlert,
  Building2,
};

export default function ContactPage() {
  const { state } = useAuth();
  const { openWelcomeLogin } = useWelcomeLogin();
  const isLoggedIn = state.status !== 'logged-out' && state.profile;

  const [tickets, setTickets] = useState<SupportTicket[]>(getMockTickets());
  const [showForm, setShowForm] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<SupportTicket | null>(null);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);

  const isGuest = !isLoggedIn;

  const handleTicketSubmit = (data: {
    name: string;
    mobileNumber: string;
    email?: string;
    category: TicketCategory;
    subject: string;
    description: string;
    relatedPage?: string;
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
      relatedPage: data.relatedPage,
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
    setTickets((prev) => [newTicket, ...prev]);
    setSubmittedTicket(newTicket);
    setShowForm(false);
  };

  if (selectedTicket) {
    return (
      <TicketDetailView
        ticket={selectedTicket}
        onBack={() => setSelectedTicket(null)}
        onReply={(text) => {
          const updated: SupportTicket = {
            ...selectedTicket,
            updatedAt: new Date().toISOString(),
            messages: [
              ...selectedTicket.messages,
              {
                id: `msg-${Date.now()}`,
                author: 'user',
                authorName: selectedTicket.name,
                text,
                timestamp: new Date().toISOString(),
              },
            ],
          };
          setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
          setSelectedTicket(updated);
        }}
        onClose={() => {
          const updated: SupportTicket = {
            ...selectedTicket,
            status: 'Closed',
            updatedAt: new Date().toISOString(),
          };
          setTickets((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
          setSelectedTicket(null);
        }}
      />
    );
  }

  return (
    <>
      <PageHeader
        title="Contact & Support"
        teluguTitle="సంప్రదించండి & సహాయం"
        description="Contact ManaCampus for assistance, technical problems, information issues, safety concerns, and other support."
      />

      <Container size="md" className="py-8 space-y-8">
        {submittedTicket ? (
          <TicketConfirmation ticket={submittedTicket} onDismiss={() => setSubmittedTicket(null)} />
        ) : showForm ? (
          <TicketForm
            isGuest={isGuest}
            defaultName={state.profile?.fullName || ''}
            defaultMobile={state.mobileNumber || ''}
            defaultEmail={state.profile?.email || ''}
            onSubmit={handleTicketSubmit}
            onCancel={() => setShowForm(false)}
          />
        ) : (
          <>
            <SupportCategories />

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Ticket className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="text-base font-semibold text-foreground">Raise a Support Ticket</h2>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {isGuest
                        ? 'Submit a support ticket as a guest. Sign in to access ticket history.'
                        : 'Submit a support ticket and track its status.'}
                    </p>
                  </div>
                </div>
                <Button onClick={() => setShowForm(true)} className="shrink-0">
                  <Ticket className="mr-2 h-4 w-4" />
                  New Ticket
                </Button>
              </div>
            </div>

            {isGuest ? (
              <GuestTicketNotice onLogin={openWelcomeLogin} />
            ) : (
              <MyTickets tickets={tickets} onSelect={setSelectedTicket} />
            )}
          </>
        )}
      </Container>
    </>
  );
}

function SupportCategories() {
  return (
    <div>
      <h2 className="text-lg font-semibold tracking-tight text-foreground">Contact Categories</h2>
      <p className="mt-1 text-sm text-muted-foreground">Choose the category that best fits your needs.</p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {supportCategories.map((cat) => {
          const Icon = iconMap[cat.icon] || LifeBuoy;
          return (
            <div
              key={cat.label}
              className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 transition hover:border-primary/20"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{cat.label}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">{cat.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface TicketFormData {
  name: string;
  mobileNumber: string;
  email?: string;
  category: TicketCategory;
  subject: string;
  description: string;
  relatedPage?: string;
  priority: TicketPriority;
}

function TicketForm({
  isGuest,
  defaultName,
  defaultMobile,
  defaultEmail,
  onSubmit,
  onCancel,
}: {
  isGuest: boolean;
  defaultName: string;
  defaultMobile: string;
  defaultEmail: string;
  onSubmit: (data: TicketFormData) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(defaultName);
  const [mobileNumber, setMobileNumber] = useState(defaultMobile);
  const [email, setEmail] = useState(defaultEmail);
  const [category, setCategory] = useState<TicketCategory>('Account & Login');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [relatedPage, setRelatedPage] = useState('');
  const [priority, setPriority] = useState<TicketPriority>('Normal');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobileNumber.trim() || !subject.trim() || !description.trim()) return;
    onSubmit({
      name: name.trim(),
      mobileNumber: mobileNumber.trim(),
      email: email.trim() || undefined,
      category,
      subject: subject.trim(),
      description: description.trim(),
      relatedPage: relatedPage.trim() || undefined,
      priority,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex items-center gap-2">
        <button type="button" onClick={onCancel} className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition hover:text-foreground">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Raise a Support Ticket</h2>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        {isGuest && (
          <p className="rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-xs text-warning-foreground">
            You are submitting as a guest. Sign in to access ticket history and receive updates.
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ticket-name">Name <span className="text-destructive">*</span></Label>
            <Input id="ticket-name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your full name" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ticket-mobile">Registered Mobile Number <span className="text-destructive">*</span></Label>
            <Input id="ticket-mobile" value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} required placeholder="10-digit mobile number" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ticket-email">Email (Optional)</Label>
            <Input id="ticket-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ticket-category">Issue Category <span className="text-destructive">*</span></Label>
            <Select value={category} onValueChange={(v) => setCategory(v as TicketCategory)}>
              <SelectTrigger id="ticket-category"><SelectValue /></SelectTrigger>
              <SelectContent>
                {ticketCategories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="ticket-subject">Subject <span className="text-destructive">*</span></Label>
          <Input id="ticket-subject" value={subject} onChange={(e) => setSubject(e.target.value)} required placeholder="Brief summary of your issue" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="ticket-description">Detailed Description <span className="text-destructive">*</span></Label>
          <Textarea id="ticket-description" value={description} onChange={(e) => setDescription(e.target.value)} required rows={4} placeholder="Describe your issue in detail" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ticket-page">Related Page / Feed ID (Optional)</Label>
            <Input id="ticket-page" value={relatedPage} onChange={(e) => setRelatedPage(e.target.value)} placeholder="e.g. /student/scholarships" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ticket-priority">Priority <span className="text-destructive">*</span></Label>
            <Select value={priority} onValueChange={(v) => setPriority(v as TicketPriority)}>
              <SelectTrigger id="ticket-priority"><SelectValue /></SelectTrigger>
              <SelectContent>
                {ticketPriorities.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <Label>Attachment</Label>
          <div className="flex items-center gap-3 rounded-lg border border-dashed border-border bg-muted/20 px-4 py-6 text-center">
            <Paperclip className="h-5 w-5 text-muted-foreground" />
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Attach a screenshot or file</p>
              <p className="text-xs text-muted-foreground/60">File upload coming soon — UI placeholder</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit">
            <Send className="mr-2 h-4 w-4" />
            Submit Ticket
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}

function TicketConfirmation({ ticket, onDismiss }: { ticket: SupportTicket; onDismiss: () => void }) {
  return (
    <div className="rounded-xl border border-success/30 bg-success/5 p-6 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
        <CheckCircle className="h-7 w-7" />
      </span>
      <h2 className="mt-4 text-lg font-semibold text-foreground">Ticket Submitted Successfully</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Your support ticket has been created. Our team will respond as soon as possible.
      </p>
      <div className="mx-auto mt-4 max-w-xs rounded-lg border border-border bg-card px-4 py-3">
        <p className="text-xs text-muted-foreground">Your Support Ticket ID</p>
        <p className="text-base font-bold text-primary">{ticket.id}</p>
      </div>
      <div className="mx-auto mt-4 max-w-sm space-y-1.5 text-left">
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subject</span><span className="font-medium text-foreground">{ticket.subject}</span></div>
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Category</span><span className="font-medium text-foreground">{ticket.category}</span></div>
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Priority</span><span className="font-medium text-foreground">{ticket.priority}</span></div>
        <div className="flex justify-between text-sm"><span className="text-muted-foreground">Status</span><Badge variant="outline" className={statusColors[ticket.status]}>{ticket.status}</Badge></div>
      </div>
      <Button onClick={onDismiss} className="mt-5">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Support
      </Button>
    </div>
  );
}

function GuestTicketNotice({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2">
        <Lock className="h-4 w-4 text-muted-foreground" />
        <h2 className="text-base font-semibold text-foreground">My Support Tickets</h2>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Sign in to view your ticket history, track status, and reply to support conversations.
      </p>
      <Button variant="outline" size="sm" onClick={onLogin} className="mt-3">
        Sign In
      </Button>
    </div>
  );
}

function MyTickets({ tickets, onSelect }: { tickets: SupportTicket[]; onSelect: (t: SupportTicket) => void }) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">My Support Tickets</h2>
      {tickets.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <Ticket className="mx-auto h-8 w-8 text-muted-foreground/40" />
          <p className="mt-2 text-sm text-muted-foreground">You have no support tickets yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {tickets.map((ticket) => (
            <button
              key={ticket.id}
              type="button"
              onClick={() => onSelect(ticket)}
              className="flex w-full items-center justify-between rounded-lg border border-border bg-card px-4 py-3 text-left transition hover:border-primary/30"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-medium text-primary">{ticket.id}</span>
                  <Badge variant="outline" className={cn('text-2xs', statusColors[ticket.status])}>{ticket.status}</Badge>
                </div>
                <p className="mt-1 truncate text-sm font-medium text-foreground">{ticket.subject}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{ticket.category}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDate(ticket.updatedAt)}</span>
                </div>
              </div>
              <ChevronRight className="ml-3 h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TicketDetailView({
  ticket,
  onBack,
  onReply,
  onClose,
}: {
  ticket: SupportTicket;
  onBack: () => void;
  onReply: (text: string) => void;
  onClose: () => void;
}) {
  const [reply, setReply] = useState('');

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    onReply(reply.trim());
    setReply('');
  };

  return (
    <>
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-screen-md px-4 py-4 sm:px-6 lg:px-8">
          <button type="button" onClick={onBack} className="flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-foreground">
            <ChevronLeft className="h-4 w-4" />
            Back to Tickets
          </button>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">{ticket.subject}</h1>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium text-primary">{ticket.id}</span>
            <Badge variant="outline" className={cn('text-2xs', statusColors[ticket.status])}>{ticket.status}</Badge>
            <Badge variant="outline" className={cn('text-2xs', priorityColors[ticket.priority])}>{ticket.priority}</Badge>
            <Badge variant="outline" className="text-2xs">{ticket.category}</Badge>
          </div>
        </div>
      </div>

      <Container size="md" className="py-6 space-y-5">
        <div className="rounded-xl border border-border bg-card p-4 space-y-2">
          <h2 className="text-sm font-semibold text-foreground">Ticket Information</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            <div><span className="text-xs text-muted-foreground">Name:</span> <span className="text-sm text-foreground">{ticket.name}</span></div>
            <div><span className="text-xs text-muted-foreground">Mobile:</span> <span className="text-sm text-foreground">+91 {ticket.mobileNumber}</span></div>
            {ticket.email && <div><span className="text-xs text-muted-foreground">Email:</span> <span className="text-sm text-foreground">{ticket.email}</span></div>}
            {ticket.relatedPage && <div><span className="text-xs text-muted-foreground">Related Page:</span> <span className="text-sm text-primary">{ticket.relatedPage}</span></div>}
            <div><span className="text-xs text-muted-foreground">Created:</span> <span className="text-sm text-foreground">{formatDate(ticket.createdAt)}</span></div>
            <div><span className="text-xs text-muted-foreground">Last Updated:</span> <span className="text-sm text-foreground">{formatDate(ticket.updatedAt)}</span></div>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <MessageSquare className="h-4 w-4" />
            Conversation
          </h2>
          <div className="space-y-3">
            {ticket.messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'flex flex-col rounded-lg border px-3 py-2.5',
                  msg.author === 'user'
                    ? 'border-primary/20 bg-primary/5 ml-8'
                    : 'border-border bg-muted/30 mr-8'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-foreground">{msg.authorName}</span>
                  <span className="text-2xs text-muted-foreground">{formatDate(msg.timestamp)}</span>
                </div>
                <p className="mt-1 text-sm text-foreground">{msg.text}</p>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleReply} className="rounded-xl border border-border bg-card p-4 space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Reply</h2>
          <Textarea
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            rows={3}
            placeholder="Type your reply..."
          />
          <div className="flex items-center gap-3">
            <Button type="submit" size="sm">
              <Send className="mr-1.5 h-3.5 w-3.5" />
              Send Reply
            </Button>
            {ticket.status !== 'Closed' && (
              <Button type="button" variant="outline" size="sm" onClick={onClose}>
                <X className="mr-1.5 h-3.5 w-3.5" />
                Close Ticket
              </Button>
            )}
          </div>
        </form>
      </Container>
    </>
  );
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
