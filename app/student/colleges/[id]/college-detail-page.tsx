'use client';

import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  MapPin,
  Globe,
  Phone,
  Mail,
  Navigation,
  CheckCircle2,
  XCircle,
  ThumbsUp,
  Flag,
  CornerDownRight,
  Calendar,
  Building2,
  GraduationCap,
  ShieldCheck,
  Users,
  ExternalLink,
  Info,
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getInstitutionById,
  institutionTypeLabels,
  dataSourceLabels,
  reviewCategoryLabels,
  getMapUrl,
  getDirectionsUrl,
  type InstitutionProfile,
  type StudentReview,
  type FeeInfo,
} from '@/lib/education-data';
import { TrustBadge } from '@/components/trust/trust-badge';
import { cn } from '@/lib/utils';

const TABS = [
  'Overview',
  'Courses',
  'Admissions',
  'Fees',
  'Facilities',
  'Reviews',
  'Management',
  'Location',
] as const;
type Tab = (typeof TABS)[number];

export function CollegeDetailPageClient({ params }: { params: { id: string } }) {
  const institution = getInstitutionById(params.id);
  if (!institution) notFound();

  const [activeTab, setActiveTab] = useState<Tab>('Overview');

  return (
    <div className="mx-auto max-w-screen-md px-4 py-4 sm:px-6">
      {/* Back link */}
      <Link
        href="/student/colleges"
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Colleges
      </Link>

      {/* Header */}
      <InstitutionHeader inst={institution} />

      {/* Tabs */}
      <div className="mt-4 flex gap-1 overflow-x-auto border-b border-border pb-0">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              'whitespace-nowrap rounded-t-lg px-3 py-2 text-xs font-medium transition',
              activeTab === tab
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="py-4">
        {activeTab === 'Overview' && <OverviewTab inst={institution} />}
        {activeTab === 'Courses' && <CoursesTab inst={institution} />}
        {activeTab === 'Admissions' && <AdmissionsTab inst={institution} />}
        {activeTab === 'Fees' && <FeesTab inst={institution} />}
        {activeTab === 'Facilities' && <FacilitiesTab inst={institution} />}
        {activeTab === 'Reviews' && <ReviewsTab inst={institution} />}
        {activeTab === 'Management' && <ManagementTab inst={institution} />}
        {activeTab === 'Location' && <LocationTab inst={institution} />}
      </div>
    </div>
  );
}

// ===== Header =====
function InstitutionHeader({ inst }: { inst: InstitutionProfile }) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Building2 className="h-7 w-7" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
            {inst.name}
          </h1>
          {inst.teluguName && (
            <p className="mt-0.5 font-telugu text-sm text-primary/70">{inst.teluguName}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-muted px-2 py-0.5 text-2xs font-medium text-foreground/70">
          {institutionTypeLabels[inst.type]}
        </span>
        <TrustBadge type={inst.trustBadge} size="sm" />
        {inst.distanceKm !== undefined && (
          <span className="rounded-full bg-muted px-2 py-0.5 text-2xs text-muted-foreground">
            {inst.distanceKm} km away
          </span>
        )}
      </div>

      <p className="text-sm text-muted-foreground">{inst.description}</p>

      {/* Quick facts grid */}
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/30 p-3 text-xs sm:grid-cols-4">
        {inst.district && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">District</span>
            <span className="font-medium text-foreground/80">{inst.district}</span>
          </div>
        )}
        {inst.place && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Place</span>
            <span className="font-medium text-foreground/80">{inst.place}</span>
          </div>
        )}
        {inst.region && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Region</span>
            <span className="font-medium text-foreground/80">{inst.region}</span>
          </div>
        )}
        {inst.coEducation && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Co-Education</span>
            <span className="font-medium text-foreground/80">{inst.coEducation}</span>
          </div>
        )}
        {inst.established && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Established</span>
            <span className="font-medium text-foreground/80">{inst.established}</span>
          </div>
        )}
        {inst.seatsAvailable !== undefined && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Seats</span>
            <span className="font-medium text-foreground/80">{inst.seatsAvailable.toLocaleString()}</span>
          </div>
        )}
        {inst.institutionCode && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">College Code</span>
            <span className="font-medium text-foreground/80">{inst.institutionCode}</span>
          </div>
        )}
        {inst.affiliation.affiliatedUniversity && (
          <div className="flex flex-col gap-0.5">
            <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">Affiliated To</span>
            <span className="truncate font-medium text-foreground/80" title={inst.affiliation.affiliatedUniversity}>
              {inst.affiliation.affiliatedUniversity}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-primary" />
          {inst.location}, {inst.state}
        </span>
        {inst.website && inst.website !== 'Not available' && (
          <a
            href={inst.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:underline"
          >
            <Globe className="h-3.5 w-3.5" />
            {inst.website}
          </a>
        )}
        {inst.contactPhone && inst.contactPhone !== 'Not available' && (
          <a href={`tel:${inst.contactPhone}`} className="inline-flex items-center gap-1.5 text-primary hover:underline">
            <Phone className="h-3.5 w-3.5" />
            {inst.contactPhone}
          </a>
        )}
        {inst.email && (
          <a href={`mailto:${inst.email}`} className="inline-flex items-center gap-1.5 text-primary hover:underline">
            <Mail className="h-3.5 w-3.5" />
            {inst.email}
          </a>
        )}
      </div>
    </div>
  );
}

// ===== Source Badge =====
function SourceBadge({ source }: { source: { type: keyof typeof dataSourceLabels; label: string; lastVerified?: string; url?: string } }) {
  return (
    <div className="flex items-center gap-1.5 text-2xs text-muted-foreground">
      <Info className="h-3 w-3" />
      <span>Source: {source.label}</span>
      {source.lastVerified && <span>· Verified: {source.lastVerified}</span>}
    </div>
  );
}

// ===== Overview Tab =====
function OverviewTab({ inst }: { inst: InstitutionProfile }) {
  return (
    <div className="flex flex-col gap-4">
      {/* About */}
      <Section title="About" icon={Info}>
        <div className="space-y-2 text-sm text-muted-foreground">
          <InfoRow label="Established" value={inst.established ?? 'Not available'} />
          <InfoRow label="Full Address" value={inst.address ?? 'Not available'} />
          <InfoRow label="District" value={inst.district} />
          {inst.place && <InfoRow label="Place" value={inst.place} />}
          {inst.region && <InfoRow label="Region" value={inst.region} />}
          {inst.coEducation && <InfoRow label="Co-Education" value={inst.coEducation} />}
          {inst.seatsAvailable !== undefined && <InfoRow label="Seats Available" value={inst.seatsAvailable.toLocaleString()} />}
          <InfoRow label="State" value={inst.state} />
          {inst.pincode && <InfoRow label="PIN Code" value={inst.pincode} />}
          {inst.contactPhone && inst.contactPhone !== 'Not available' && (
            <InfoRow label="Phone" value={inst.contactPhone} />
          )}
          {inst.email && <InfoRow label="Email" value={inst.email} />}
          {inst.website && inst.website !== 'Not available' && (
            <div className="flex flex-col gap-0.5">
              <span className="text-2xs font-medium uppercase tracking-wide text-muted-foreground">Website</span>
              <a href={inst.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
                {inst.website}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </Section>

      {/* Affiliation & Recognition */}
      <Section title="Affiliation & Recognition" icon={ShieldCheck}>
        <div className="space-y-2 text-sm">
          <InfoRow label="Affiliated University" value={inst.affiliation.affiliatedUniversity ?? 'Not available'} />
          <InfoRow label="UGC Status" value={inst.affiliation.ugcStatus ?? 'Not available'} />
          <InfoRow label="AICTE Status" value={inst.affiliation.aicteStatus ?? 'Not available'} />
          <InfoRow label="NAAC Accreditation" value={inst.affiliation.naacAccreditation ?? 'Not available'} />
          {inst.affiliation.nirfRank && <InfoRow label="NIRF" value={inst.affiliation.nirfRank} />}
          <InfoRow label="AISHE Code" value={inst.affiliation.aisheCode ?? 'Not available'} />
          {inst.affiliation.other && <InfoRow label="Other Recognition" value={inst.affiliation.other} />}
        </div>
        {inst.affiliationSource && <div className="mt-3"><SourceBadge source={inst.affiliationSource} /></div>}
        <div className="mt-2 rounded-lg bg-warning/5 border border-warning/20 p-2.5 text-2xs text-warning-foreground/80">
          Maps and reviews are NOT proof of accreditation or recognition. Verify with official sources.
        </div>
      </Section>
    </div>
  );
}

// ===== Courses Tab =====
function CoursesTab({ inst }: { inst: InstitutionProfile }) {
  return (
    <Section title="Courses Offered" icon={GraduationCap}>
      <div className="flex flex-col gap-3">
        {inst.courses.map((course, i) => (
          <div key={i} className="rounded-lg border border-border bg-background/50 p-3">
            <h4 className="text-sm font-semibold text-foreground">{course.name}</h4>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
              <span><strong className="text-foreground/70">Type:</strong> {course.degreeType}</span>
              <span><strong className="text-foreground/70">Duration:</strong> {course.duration}</span>
              <span className="col-span-2"><strong className="text-foreground/70">Eligibility:</strong> {course.eligibility}</span>
              {course.intake && <span><strong className="text-foreground/70">Intake:</strong> {course.intake}</span>}
              <span><strong className="text-foreground/70">Admission:</strong> {course.admissionMethod}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3"><SourceBadge source={inst.source} /></div>
    </Section>
  );
}

// ===== Admissions Tab =====
function AdmissionsTab({ inst }: { inst: InstitutionProfile }) {
  const coursesWithDates = inst.courses.filter((c) => c.admissionStartDate || c.admissionDeadline);
  return (
    <Section title="Admissions" icon={Calendar}>
      {coursesWithDates.length > 0 ? (
        <div className="flex flex-col gap-3">
          {coursesWithDates.map((course, i) => (
            <div key={i} className="rounded-lg border border-border bg-background/50 p-3">
              <h4 className="text-sm font-semibold text-foreground">{course.name}</h4>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                {course.admissionStartDate && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-primary" />
                    Starts: {course.admissionStartDate}
                  </span>
                )}
                {course.admissionDeadline && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-destructive" />
                    Deadline: {course.admissionDeadline}
                  </span>
                )}
                <span><strong className="text-foreground/70">Method:</strong> {course.admissionMethod}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Admission dates not yet announced for the current cycle.</p>
      )}
      <div className="mt-3"><SourceBadge source={inst.source} /></div>
    </Section>
  );
}

// ===== Fees Tab =====
function FeesTab({ inst }: { inst: InstitutionProfile }) {
  const feeSourceColors: Record<FeeInfo['sourceType'], string> = {
    official: 'bg-success/10 text-success',
    'college-provided': 'bg-primary/10 text-primary',
    'student-reported': 'bg-warning/10 text-warning-foreground',
  };
  const feeSourceLabels: Record<FeeInfo['sourceType'], string> = {
    official: 'Officially Published',
    'college-provided': 'College Provided',
    'student-reported': 'Student Reported',
  };
  return (
    <Section title="Fees & Expenses" icon={Info}>
      <div className="flex flex-col gap-2">
        {inst.fees.map((fee, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg border border-border bg-background/50 p-3">
            <div>
              <p className="text-sm font-medium text-foreground">{fee.category}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className={cn('rounded px-1.5 py-0.5 text-2xs font-medium', feeSourceColors[fee.sourceType])}>
                  {feeSourceLabels[fee.sourceType]}
                </span>
                <span className="text-2xs text-muted-foreground">/{fee.frequency}</span>
                {fee.lastVerified && <span className="text-2xs text-muted-foreground">· {fee.lastVerified}</span>}
              </div>
            </div>
            <span className="text-sm font-semibold text-foreground">{fee.amount}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-warning/5 border border-warning/20 p-2.5 text-2xs text-warning-foreground/80">
        Student-reported fees are NOT official fees. Always verify with the institution before admission.
      </div>
    </Section>
  );
}

// ===== Facilities Tab =====
function FacilitiesTab({ inst }: { inst: InstitutionProfile }) {
  return (
    <Section title="Facilities" icon={Building2}>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {inst.facilities.map((facility, i) => (
          <div
            key={i}
            className={cn(
              'flex items-center gap-2 rounded-lg border border-border p-3',
              facility.available ? 'bg-background/50' : 'bg-muted/20 opacity-60'
            )}
          >
            {facility.available ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
            ) : (
              <XCircle className="h-4 w-4 shrink-0 text-muted-foreground" />
            )}
            <div>
              <p className="text-sm font-medium text-foreground">{facility.name}</p>
              {facility.description && (
                <p className="text-2xs text-muted-foreground">{facility.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3"><SourceBadge source={inst.source} /></div>
    </Section>
  );
}

// ===== Reviews Tab =====
function ReviewsTab({ inst }: { inst: InstitutionProfile }) {
  const [helpfulIds, setHelpfulIds] = useState<Set<string>>(new Set());

  const toggleHelpful = (id: string) => {
    setHelpfulIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const avgRating = inst.reviews.length > 0
    ? (inst.reviews.reduce((sum, r) => sum + r.rating, 0) / inst.reviews.length).toFixed(1)
    : 'N/A';

  return (
    <Section title="Student Corner — Reviews" icon={Users}>
      {/* Summary */}
      <div className="mb-4 flex items-center gap-4 rounded-lg bg-muted/30 p-3">
        <div className="text-center">
          <p className="text-2xl font-bold text-foreground">{avgRating}</p>
          <p className="text-2xs text-muted-foreground">{inst.reviews.length} reviews</p>
        </div>
        <div className="text-xs text-muted-foreground">
          These are individual student experiences and do not represent official institutional facts.
        </div>
      </div>

      {/* Reviews list */}
      <div className="flex flex-col gap-3">
        {inst.reviews.map((review) => (
          <ReviewItem
            key={review.id}
            review={review}
            helpful={helpfulIds.has(review.id)}
            onHelpful={() => toggleHelpful(review.id)}
          />
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-4 rounded-lg bg-muted/20 border border-border p-3 text-2xs text-muted-foreground">
        <p className="font-medium text-foreground/70">Review Guidelines:</p>
        <ul className="mt-1 space-y-0.5">
          <li>• Reviews reflect individual student experiences, not established facts.</li>
          <li>• Do not share personal information about yourself or others.</li>
          <li>• Report inaccurate or abusive reviews using the Report button.</li>
          <li>• &quot;Verified Student&quot; status is only shown when the platform can verify enrollment.</li>
        </ul>
      </div>
    </Section>
  );
}

function ReviewItem({ review, helpful, onHelpful }: { review: StudentReview; helpful: boolean; onHelpful: () => void }) {
  const [showReport, setShowReport] = useState(false);

  return (
    <div className="rounded-lg border border-border bg-background/50 p-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{review.authorName}</span>
            {review.verifiedStudent && (
              <span className="rounded bg-success/10 px-1.5 py-0.5 text-2xs font-medium text-success">
                Verified Student
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-2 text-2xs text-muted-foreground">
            <span className="rounded bg-primary/10 px-1.5 py-0.5 font-medium text-primary">
              {reviewCategoryLabels[review.category]}
            </span>
            <span>{review.date}</span>
            {review.courseYear && <span>· {review.courseYear}</span>}
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={cn(
                'text-xs',
                star <= review.rating ? 'text-primary' : 'text-muted-foreground/30'
              )}
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <p className="mt-2 text-sm text-foreground/90">{review.text}</p>

      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          onClick={onHelpful}
          className={cn(
            'inline-flex items-center gap-1 text-2xs font-medium transition',
            helpful ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <ThumbsUp className="h-3 w-3" fill={helpful ? 'currentColor' : 'none'} />
          Helpful ({review.helpfulCount + (helpful ? 1 : 0)})
        </button>
        <button
          type="button"
          onClick={() => setShowReport((v) => !v)}
          className="inline-flex items-center gap-1 text-2xs font-medium text-muted-foreground transition hover:text-destructive"
        >
          <Flag className="h-3 w-3" />
          Report
        </button>
      </div>

      {showReport && (
        <div className="mt-2 rounded-lg bg-destructive/5 border border-destructive/20 p-2 text-2xs text-destructive">
          Thank you for reporting. Our team will review this submission. False reports may affect your account.
        </div>
      )}

      {review.replies && review.replies.length > 0 && (
        <div className="mt-3 flex flex-col gap-2 border-l-2 border-border pl-3">
          {review.replies.map((reply, i) => (
            <div key={i} className="flex gap-2">
              <CornerDownRight className="h-3 w-3 shrink-0 text-muted-foreground mt-0.5" />
              <div>
                <span className="text-2xs font-semibold text-foreground">{reply.author}</span>
                <span className="ml-1.5 text-2xs text-muted-foreground">{reply.date}</span>
                <p className="text-xs text-foreground/80">{reply.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ===== Management Tab =====
function ManagementTab({ inst }: { inst: InstitutionProfile }) {
  return (
    <Section title="Institute Profile" icon={Users}>
      {inst.management.length > 0 ? (
        <div className="flex flex-col gap-3">
          {inst.management.map((person, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-background/50 p-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{person.name}</p>
                <p className="text-2xs font-medium text-primary">{person.designation}</p>
                {person.info && <p className="text-2xs text-muted-foreground">{person.info}</p>}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">Management information not publicly available.</p>
      )}

      {/* Privacy notice */}
      <div className="mt-3 rounded-lg bg-muted/20 border border-border p-2.5 text-2xs text-muted-foreground">
        <p className="flex items-center gap-1.5 font-medium text-foreground/70">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          Privacy Protection
        </p>
        <p className="mt-1">Personal mobile numbers of faculty and management are not displayed. For official communication, please use the institution&apos;s official contact channels.</p>
      </div>

      {inst.contactPhone && inst.contactPhone !== 'Not available' && (
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-muted/30 p-3">
          <Phone className="h-4 w-4 text-primary" />
          <span className="text-sm text-foreground">Official Contact: {inst.contactPhone}</span>
        </div>
      )}
    </Section>
  );
}

// ===== Location Tab =====
function LocationTab({ inst }: { inst: InstitutionProfile }) {
  const mapUrl = inst.address ? getMapUrl(inst.address) : '#';
  const directionsUrl = inst.address ? getDirectionsUrl(inst.address) : '#';

  return (
    <Section title="Location" icon={MapPin}>
      <div className="flex flex-col gap-3">
        <div className="rounded-lg border border-border bg-background/50 p-3 text-sm">
          <p className="font-medium text-foreground">{inst.address ?? inst.location}</p>
          {inst.nearbyLandmark && (
            <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Navigation className="h-3 w-3 text-primary" />
              Nearby: {inst.nearbyLandmark}
            </p>
          )}
          {inst.distanceKm !== undefined && (
            <p className="mt-0.5 text-xs text-muted-foreground">{inst.distanceKm} km from your location</p>
          )}
        </div>

        {/* Map embed */}
        {inst.address && (
          <div className="overflow-hidden rounded-lg border border-border">
            <iframe
              title="Institution location"
              src={`https://www.openstreetmap.org/export/embed.html?marker=1&query=${encodeURIComponent(inst.address)}`}
              className="h-48 w-full border-0"
              loading="lazy"
            />
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
          >
            <Navigation className="h-4 w-4" />
            Get Directions
          </a>
          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/30"
          >
            <MapPin className="h-4 w-4" />
            View on Map
          </a>
        </div>
      </div>
    </Section>
  );
}

// ===== Reusable Section Wrapper =====
function Section({ title, icon: Icon, children }: { title: string; icon: typeof Info; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className="h-4 w-4 text-primary" />
        {title}
      </h3>
      {children}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-2xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <span className={cn('text-sm', value === 'Not available' ? 'text-muted-foreground/60 italic' : 'text-foreground')}>
        {value}
      </span>
    </div>
  );
}
