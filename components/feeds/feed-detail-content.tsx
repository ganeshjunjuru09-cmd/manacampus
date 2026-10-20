'use client';

import {
  Building2,
  MapPin,
  GraduationCap,
  Wallet,
  CalendarClock,
  CheckCircle2,
  IndianRupee,
  Droplet,
  Phone,
  AlertCircle,
  Landmark,
  Calendar,
  Clock,
  Stethoscope,
  Users,
  PawPrint,
  Megaphone,
  AlertTriangle,
  Info,
  UtensilsCrossed,
  HeartPulse,
} from 'lucide-react';
import type { FeedPost } from '@/lib/feeds-data';
import { cn } from '@/lib/utils';

interface FeedDetailContentProps {
  post: FeedPost;
}

function DetailRow({
  icon: Icon,
  label,
  value,
  iconColor,
}: {
  icon: typeof Building2;
  label: string;
  value: string;
  iconColor?: string;
}) {
  return (
    <div className="flex items-start gap-2.5 text-sm">
      <Icon className={cn('mt-0.5 h-4 w-4 shrink-0', iconColor ?? 'text-muted-foreground')} />
      <div className="min-w-0 flex-1">
        <span className="text-muted-foreground">{label}: </span>
        <span className="font-medium text-foreground">{value}</span>
      </div>
    </div>
  );
}

function DetailCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-3 rounded-lg border border-border bg-muted/30 p-4 sm:grid-cols-2',
        className
      )}
    >
      {children}
    </div>
  );
}

export function FeedDetailContent({ post }: FeedDetailContentProps) {
  switch (post.cardVariant) {
    case 'job':
      return <JobDetails post={post} />;
    case 'scholarship':
      return <ScholarshipDetails post={post} />;
    case 'blood-request':
      return <BloodRequestDetails post={post} />;
    case 'government-update':
      return <GovernmentDetails post={post} />;
    case 'medical-camp':
      return <MedicalCampDetails post={post} />;
    case 'community-event':
      return <CommunityEventDetails post={post} />;
    case 'announcement':
      return <AnnouncementDetails post={post} />;
    default:
      return <StandardDetails post={post} />;
  }
}

function JobDetails({ post }: { post: FeedPost }) {
  const job = post.job;
  if (!job) return <StandardDetails post={post} />;
  return (
    <DetailCard>
      <DetailRow icon={Building2} label="Organization" value={job.organization} iconColor="text-secondary" />
      <DetailRow icon={MapPin} label="Location" value={post.location} iconColor="text-secondary" />
      <DetailRow icon={GraduationCap} label="Qualification" value={job.qualification} iconColor="text-secondary" />
      {job.salary && (
        <DetailRow icon={Wallet} label="Salary" value={job.salary} iconColor="text-success" />
      )}
      {job.lastDate && (
        <DetailRow icon={CalendarClock} label="Last Date to Apply" value={job.lastDate} iconColor="text-warning" />
      )}
    </DetailCard>
  );
}

function ScholarshipDetails({ post }: { post: FeedPost }) {
  const sch = post.scholarship;
  if (!sch) return <StandardDetails post={post} />;
  return (
    <DetailCard>
      <DetailRow icon={CheckCircle2} label="Eligibility" value={sch.eligibility} iconColor="text-success" />
      <DetailRow icon={IndianRupee} label="Amount" value={sch.amount} iconColor="text-success" />
      <DetailRow icon={CalendarClock} label="Deadline" value={sch.lastDate} iconColor="text-warning" />
      <DetailRow icon={Building2} label="Source" value={post.source} iconColor="text-muted-foreground" />
    </DetailCard>
  );
}

function BloodRequestDetails({ post }: { post: FeedPost }) {
  const blood = post.blood;
  if (!blood) return <StandardDetails post={post} />;
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4 rounded-lg border border-destructive/20 bg-destructive/5 p-4">
        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-destructive/10">
          <Droplet className="h-6 w-6 text-destructive" fill="currentColor" />
          <span className="text-sm font-bold text-destructive">{blood.bloodGroup}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className={cn(
            'inline-flex w-fit items-center gap-1 rounded px-2 py-0.5 text-2xs font-bold uppercase',
            blood.urgency === 'critical' && 'bg-destructive text-destructive-foreground animate-pulse',
            blood.urgency === 'urgent' && 'bg-warning text-warning-foreground',
            blood.urgency === 'moderate' && 'bg-secondary text-secondary-foreground'
          )}>
            <AlertCircle className="h-3 w-3" />
            {blood.urgency}
          </span>
          <span className="text-sm font-medium text-foreground">
            {blood.unitsRequired} units required
          </span>
        </div>
      </div>
      <DetailCard>
        <DetailRow icon={Building2} label="Hospital" value={blood.hospital} iconColor="text-destructive" />
        <DetailRow icon={CalendarClock} label="Required By" value={blood.requiredDate} iconColor="text-warning" />
        <DetailRow icon={MapPin} label="Location" value={post.location} iconColor="text-muted-foreground" />
        <div className="flex items-start gap-2.5 text-sm">
          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
          <div className="min-w-0 flex-1">
            <span className="text-muted-foreground">Contact: </span>
            <a href={`tel:${blood.contactPhone}`} className="font-semibold text-destructive hover:underline">
              {blood.contactPhone}
            </a>
          </div>
        </div>
      </DetailCard>
    </div>
  );
}

function GovernmentDetails({ post }: { post: FeedPost }) {
  const gov = post.government;
  return (
    <div className="space-y-3">
      {gov && (
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
            <Landmark className="h-3.5 w-3.5" />
            {gov.department}
          </span>
          {gov.effectiveDate && (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-success/5 px-3 py-1.5 text-xs font-medium text-success">
              <CalendarClock className="h-3.5 w-3.5" />
              Effective: {gov.effectiveDate}
            </span>
          )}
          {gov.deadline && (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-warning/5 px-3 py-1.5 text-xs font-medium text-warning">
              <CalendarClock className="h-3.5 w-3.5" />
              Deadline: {gov.deadline}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

function MedicalCampDetails({ post }: { post: FeedPost }) {
  const camp = post.medicalCamp;
  if (!camp) return <StandardDetails post={post} />;
  return (
    <DetailCard>
      <DetailRow icon={Calendar} label="Date" value={camp.date} iconColor="text-success" />
      <DetailRow icon={Clock} label="Time" value={camp.time} iconColor="text-success" />
      <DetailRow icon={MapPin} label="Location" value={post.location} iconColor="text-success" />
      <DetailRow icon={Users} label="Organizer" value={camp.organizer} iconColor="text-success" />
      {camp.services.length > 0 && (
        <div className="flex items-start gap-2.5 text-sm sm:col-span-2">
          <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-success" />
          <div className="min-w-0 flex-1">
            <span className="text-muted-foreground">Services: </span>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {camp.services.map((s) => (
                <span key={s} className="rounded bg-success/10 px-2 py-0.5 text-2xs font-medium text-success">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </DetailCard>
  );
}

function CommunityEventDetails({ post }: { post: FeedPost }) {
  const evt = post.event;
  return (
    <div className="space-y-3">
      {evt && (
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent">
            <Calendar className="h-3.5 w-3.5" />
            {evt.date}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-accent/5 px-3 py-1.5 text-xs font-medium text-accent">
            <Users className="h-3.5 w-3.5" />
            {evt.organizer}
          </span>
        </div>
      )}
    </div>
  );
}

function AnnouncementDetails({ post }: { post: FeedPost }) {
  const alertType = post.announcement?.alertType || 'announcement';
  const config = {
    announcement: { icon: Megaphone, iconBg: 'bg-primary/10 text-primary', label: 'Announcement' },
    deadline: { icon: CalendarClock, iconBg: 'bg-warning/10 text-warning', label: 'Deadline Alert' },
    emergency: { icon: AlertTriangle, iconBg: 'bg-destructive/10 text-destructive', label: 'Emergency Alert' },
    platform: { icon: Info, iconBg: 'bg-secondary/10 text-secondary', label: 'Platform Update' },
  } as const;
  const c = config[alertType];
  const AlertIcon = c.icon;
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-4">
      <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg', c.iconBg)}>
        <AlertIcon className="h-5 w-5" />
      </span>
      <span className="text-sm font-semibold uppercase tracking-wide text-foreground">
        {c.label}
      </span>
    </div>
  );
}

function StandardDetails({ post }: { post: FeedPost }) {
  const typeIcons: Record<string, typeof Building2> = {
    'animal-welfare': PawPrint,
    annadanam: UtensilsCrossed,
    'health-resource': HeartPulse,
    internship: Building2,
    'college-update': Building2,
  };
  const Icon = typeIcons[post.type] ?? Info;
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/30 p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{post.categoryLabel}</p>
        <p className="text-xs text-muted-foreground">{post.source}</p>
      </div>
    </div>
  );
}
