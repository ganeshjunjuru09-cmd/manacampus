'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useLanguage } from '@/lib/language-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  User,
  MapPin,
  Globe,
  ShieldCheck,
  ShieldAlert,
  Pencil,
  Save,
  X,
  Phone,
  Info,
  ChevronRight,
  AtSign,
  Hash,
  Copy,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Calendar,
  Briefcase,
  FileText,
  HandHeart,
  CheckCircle2,
} from 'lucide-react';

const languages = [
  { code: 'en' as const, label: 'English', native: 'English' },
  { code: 'te' as const, label: 'తెలుగు', native: 'Telugu' },
  { code: 'hi' as const, label: 'हिन्दी', native: 'Hindi' },
];

const genderOptions = ['Male', 'Female', 'Other', 'Prefer not to say'];
const educationLevels = ['Class 10 / SSC', 'Class 12 / Intermediate', 'Diploma', 'Undergraduate', 'Postgraduate', 'PhD / Research'];
const volunteerInterestOptions = ['Blood Donation', 'Annadanam', 'Medical Camps', 'Animal Welfare', 'Community Drives', 'Education', 'Environment'];
const availabilityOptions = ['Weekdays', 'Weekends', 'Flexible', 'Evenings only'];

export default function AccountDetailsPage() {
  const { state, verifyEmail, completeProfile } = useAuth();
  const { lang, setLang } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editUsername, setEditUsername] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editLanguage, setEditLanguage] = useState<'en' | 'te' | 'hi'>('en');
  const [editDob, setEditDob] = useState('');
  const [editGender, setEditGender] = useState('');
  const [editEducation, setEditEducation] = useState('');
  const [editCollege, setEditCollege] = useState('');
  const [editCourse, setEditCourse] = useState('');
  const [editAvailability, setEditAvailability] = useState('');
  const [editVolunteerInterests, setEditVolunteerInterests] = useState<string[]>([]);
  const [mobileVisible, setMobileVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState(true);
  const [langPickerOpen, setLangPickerOpen] = useState(false);

  useEffect(() => {
    if (state.profile) {
      setEditName(state.profile.fullName);
      setEditUsername(state.profile.username || '');
      setEditLocation(state.profile.location);
      setEditCity(state.profile.city || '');
      setEditBio(state.profile.bio || '');
      setEditLanguage(state.profile.preferredLanguage);
      setEditDob(state.profile.dateOfBirth || '');
      setEditGender(state.profile.gender || '');
      setEditEducation(state.profile.education || '');
      setEditCollege(state.profile.college || '');
      setEditCourse(state.profile.course || '');
      setEditAvailability(state.profile.availability || '');
      setEditVolunteerInterests(state.profile.volunteerInterests || []);
    }
  }, [state.profile]);

  if (!state.profile) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 px-4 text-center">
        <User className="h-10 w-10 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">Please sign in to view your account details.</p>
        <Link href="/profile">
          <Button variant="outline" size="sm">Back to Profile</Button>
        </Link>
      </div>
    );
  }

  const profile = state.profile;

  const handleSaveEdit = () => {
    completeProfile({
      ...profile,
      fullName: editName,
      username: editUsername || undefined,
      location: editLocation,
      city: editCity,
      bio: editBio,
      preferredLanguage: editLanguage,
      dateOfBirth: editDob || undefined,
      gender: editGender || undefined,
      education: editEducation || undefined,
      college: editCollege || undefined,
      course: editCourse || undefined,
      availability: editAvailability || undefined,
      volunteerInterests: editVolunteerInterests.length > 0 ? editVolunteerInterests : undefined,
    });
    setEditing(false);
  };

  const toggleVolunteerInterest = (interest: string) => {
    setEditVolunteerInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest]
    );
  };

  const checkUsername = (value: string) => {
    setEditUsername(value);
    setUsernameAvailable(value.length === 0 || /^[a-zA-Z0-9_]{3,20}$/.test(value));
  };

  const copyUserId = () => {
    if (profile.userId) {
      try {
        navigator.clipboard.writeText(profile.userId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch { /* ignore */ }
    }
  };

  const initials = profile.fullName.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const languageLabel = languages.find((l) => l.code === lang)?.label || 'English';
  const maskedMobile = state.mobileNumber ? `+91 ******${state.mobileNumber.slice(-4)}` : 'Not set';
  const fullMobile = state.mobileNumber ? `+91 ${state.mobileNumber}` : 'Not set';

  const profileCompletion = (() => {
    let filled = 0;
    const total = 8;
    if (profile.fullName) filled++;
    if (profile.username) filled++;
    if (profile.email) filled++;
    if (profile.dateOfBirth) filled++;
    if (profile.gender) filled++;
    if (profile.city || profile.location) filled++;
    if (profile.education || profile.college) filled++;
    if (profile.preferredLanguage) filled++;
    return Math.round((filled / total) * 100);
  })();

  return (
    <div className="flex flex-col">
      {/* Full-screen language picker */}
      {langPickerOpen && (
        <div className="fixed inset-0 z-[200] flex flex-col bg-background">
          <div className="flex items-center gap-3 border-b border-border px-4 py-4" style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}>
            <button type="button" onClick={() => setLangPickerOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition hover:text-foreground">
              <X className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold text-foreground">Change Language</h1>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <p className="mb-4 text-sm text-muted-foreground">Select your preferred language. This will update the entire app.</p>
            <div className="space-y-2">
              {languages.map((l) => (
                <button key={l.code} type="button" onClick={() => { setLang(l.code); setLangPickerOpen(false); }}
                  className={cn('flex w-full items-center gap-3 rounded-xl border px-4 py-4 text-left transition',
                    lang === l.code ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/30')}>
                  <Globe className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-base font-semibold text-foreground">{l.label}</p>
                    <p className="text-xs text-muted-foreground">{l.native}</p>
                  </div>
                  {lang === l.code && <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-screen-md px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition hover:text-foreground">
              <ChevronRight className="h-5 w-5 rotate-180" />
            </Link>
            <h1 className="text-lg font-semibold tracking-tight text-foreground">Account Details</h1>
            <div className="ml-auto shrink-0">
              {!editing ? (
                <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                  <Pencil className="mr-1.5 h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Edit</span>
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => setEditing(false)}>
                    <X className="mr-1.5 h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Cancel</span>
                  </Button>
                  <Button size="sm" onClick={handleSaveEdit} disabled={!usernameAvailable && editUsername.length > 0}>
                    <Save className="mr-1.5 h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Save</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-screen-md px-4 py-4 sm:px-6 lg:px-8 space-y-4">
        {/* Profile header */}
        <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
          <Avatar className="h-12 w-12 shrink-0 border-2 border-border">
            {profile.photoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photoUrl} alt={profile.fullName} className="h-full w-full rounded-full object-cover" />
            )}
            <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-semibold text-foreground">{profile.fullName}</h2>
            {profile.username && <p className="mt-0.5 truncate text-sm text-muted-foreground">@{profile.username}</p>}
          </div>
        </div>

        {/* Account info card */}
        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <User className="h-4 w-4 text-primary" />
            Account Information
          </h3>

          {/* Username */}
          <div className="flex items-center gap-2.5">
            <AtSign className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="w-24 shrink-0 text-xs text-muted-foreground">Username</span>
            <span className="flex-1 truncate text-sm font-medium text-foreground">{profile.username ? `@${profile.username}` : 'Not set'}</span>
          </div>
          <Separator />

          {/* Mobile */}
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="w-24 shrink-0 text-xs text-muted-foreground">Mobile</span>
            <span className="flex-1 truncate text-sm font-medium text-foreground">{mobileVisible ? fullMobile : maskedMobile}</span>
            <button type="button" onClick={() => setMobileVisible((v) => !v)} className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs text-primary transition hover:bg-primary/10">
              {mobileVisible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{mobileVisible ? 'Hide' : 'Show'}</span>
            </button>
          </div>
          <Separator />

          {/* Email */}
          <div className="flex items-center gap-2.5">
            <Info className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="w-24 shrink-0 text-xs text-muted-foreground">Email</span>
            <span className="flex-1 truncate text-sm font-medium text-foreground">{profile.email || 'Add Email'}</span>
            {state.emailVerified ? <ShieldCheck className="h-4 w-4 shrink-0 text-success" /> : <ShieldAlert className="h-4 w-4 shrink-0 text-warning" />}
          </div>
          <Separator />

          {/* User ID */}
          <div className="flex items-center gap-2.5">
            <Hash className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="w-24 shrink-0 text-xs text-muted-foreground">User ID</span>
            <span className="flex-1 truncate text-sm font-medium text-foreground">{profile.userId || 'N/A'}</span>
            {profile.userId && (
              <button type="button" onClick={copyUserId} className="flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-xs text-primary transition hover:bg-primary/10">
                {copied ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            )}
          </div>
          <Separator />

          {/* Verification */}
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="w-24 shrink-0 text-xs text-muted-foreground">Verification</span>
            <span className="flex-1 text-sm font-medium text-foreground">Mobile Verified</span>
            <Badge variant="outline" className="shrink-0 gap-1 border-success/30 bg-success/10 text-success text-2xs">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </Badge>
          </div>
          <Separator />

          {/* Language */}
          <div className="flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="w-24 shrink-0 text-xs text-muted-foreground">Language</span>
            <span className="flex-1 text-sm font-medium text-foreground">{languageLabel}</span>
            <button type="button" onClick={() => setLangPickerOpen(true)} className="shrink-0 rounded-lg border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/10">
              Change
            </button>
          </div>
        </div>

        {/* Profile Completion */}
        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            Profile Completion
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Your profile is {profileCompletion}% complete</span>
            <span className="text-sm font-semibold text-foreground">{profileCompletion}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${profileCompletion}%` }} />
          </div>
          {profileCompletion < 100 && (
            <Button variant="outline" size="sm" className="w-full" onClick={() => setEditing(true)}>
              <Pencil className="mr-1.5 h-3.5 w-3.5" />
              Complete Profile
            </Button>
          )}
        </div>

        {/* Email verification */}
        {!state.emailVerified && (
          <div className="rounded-xl border border-warning/30 bg-card p-4 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <ShieldAlert className="h-4 w-4 text-warning" />
              Verify Your Email
            </h3>
            <p className="text-xs text-muted-foreground">Verify your email to receive important updates and secure your account.</p>
            <Button variant="outline" size="sm" onClick={verifyEmail} className="w-full">Send Verification Email</Button>
          </div>
        )}

        {/* Edit form */}
        {editing && (
          <div className="rounded-xl border border-border bg-card p-4 space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Pencil className="h-4 w-4 text-primary" />
              Edit Profile
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="editName">Full Name</Label>
                <Input id="editName" value={editName} onChange={(e) => setEditName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editUsername">Username</Label>
                <div className="relative">
                  <AtSign className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input id="editUsername" value={editUsername} onChange={(e) => checkUsername(e.target.value)} placeholder="ganesh123" className="pl-8" />
                </div>
                {editUsername.length > 0 && !usernameAvailable && (
                  <p className="text-xs text-destructive">Use 3-20 letters, numbers, or underscores</p>
                )}
                {editUsername.length > 0 && usernameAvailable && (
                  <p className="text-xs text-success">Username looks good</p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDob">Date of Birth</Label>
                <Input id="editDob" type="date" value={editDob} onChange={(e) => setEditDob(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <div className="flex flex-wrap gap-2">
                  {genderOptions.map((g) => (
                    <button key={g} type="button" onClick={() => setEditGender(g)}
                      className={cn('rounded-md border px-3 py-1.5 text-xs transition',
                        editGender === g ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-background text-muted-foreground hover:border-primary/30')}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCity">City / Location</Label>
                <Input id="editCity" value={editCity} onChange={(e) => setEditCity(e.target.value)} placeholder="e.g. Visakhapatnam" />
              </div>
              <div className="space-y-2">
                <Label>Preferred Language</Label>
                <div className="flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <button key={l.code} type="button" onClick={() => setEditLanguage(l.code)}
                      className={cn('rounded-md border px-3 py-1.5 text-xs transition',
                        editLanguage === l.code ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-background text-muted-foreground hover:border-primary/30')}>
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Separator />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="editEducation">Education Level</Label>
                <select id="editEducation" value={editEducation} onChange={(e) => setEditEducation(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <option value="">Select level</option>
                  {educationLevels.map((ed) => (<option key={ed} value={ed}>{ed}</option>))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCollege">College / Institution</Label>
                <Input id="editCollege" value={editCollege} onChange={(e) => setEditCollege(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="editCourse">Course</Label>
                <Input id="editCourse" value={editCourse} onChange={(e) => setEditCourse(e.target.value)} />
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Volunteer Interests</Label>
              <div className="flex flex-wrap gap-2">
                {volunteerInterestOptions.map((v) => (
                  <button key={v} type="button" onClick={() => toggleVolunteerInterest(v)}
                    className={cn('rounded-md border px-3 py-1.5 text-xs transition',
                      editVolunteerInterests.includes(v) ? 'border-secondary bg-secondary/10 text-secondary-foreground' : 'border-border bg-background text-muted-foreground hover:border-secondary/30')}>
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Availability</Label>
              <div className="flex flex-wrap gap-2">
                {availabilityOptions.map((a) => (
                  <button key={a} type="button" onClick={() => setEditAvailability(a)}
                    className={cn('rounded-md border px-3 py-1.5 text-xs transition',
                      editAvailability === a ? 'border-secondary bg-secondary/10 text-secondary-foreground' : 'border-border bg-background text-muted-foreground hover:border-secondary/30')}>
                    {a}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="editBio">Bio</Label>
              <Input id="editBio" value={editBio} onChange={(e) => setEditBio(e.target.value)} placeholder="Tell us about yourself" />
            </div>

            <p className="text-xs text-muted-foreground">
              Your verified mobile number (+91 {state.mobileNumber}) cannot be changed here. Contact support to update it.
            </p>

            <div className="flex gap-2 sm:hidden">
              <Button variant="outline" size="sm" className="flex-1" onClick={() => setEditing(false)}>
                <X className="mr-1.5 h-3.5 w-3.5" />
                Cancel
              </Button>
              <Button size="sm" className="flex-1" onClick={handleSaveEdit} disabled={!usernameAvailable && editUsername.length > 0}>
                <Save className="mr-1.5 h-3.5 w-3.5" />
                Save
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
