'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth, type UserRole } from '@/lib/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useLocation } from '@/hooks/use-location';
import {
  User,
  MapPin,
  Globe,
  Camera,
  ArrowRight,
  Loader2,
  CheckCircle2,
  GraduationCap,
  HandHeart,
  Sparkles,
  Briefcase,
  Heart,
  Calendar,
} from 'lucide-react';

const languages = [
  { code: 'en' as const, label: 'English' },
  { code: 'te' as const, label: 'తెలుగు (Telugu)' },
  { code: 'hi' as const, label: 'हिन्दी (Hindi)' },
];

const volunteerInterestOptions = [
  'Blood Donation',
  'Annadanam (Food)',
  'Medical Camps',
  'Animal Welfare',
  'Community Events',
  'Education',
  'Environment',
];

const availabilityOptions = ['Weekdays', 'Weekends', 'Flexible', 'Not Available'];

export default function ProfileSetupPage() {
  const router = useRouter();
  const { state, completeProfile } = useAuth();
  const location = useLocation();

  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [bio, setBio] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<'en' | 'te' | 'hi'>('en');
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);
  const [nameError, setNameError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Student fields
  const [education, setEducation] = useState('');
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState('');
  const [skills, setSkills] = useState('');

  // Volunteer fields
  const [volunteerInterests, setVolunteerInterests] = useState<string[]>([]);
  const [availability, setAvailability] = useState('');

  const role = state.profile?.role ?? 'student';
  const showStudent = role === 'student' || role === 'both';
  const showVolunteer = role === 'volunteer' || role === 'both';

  useEffect(() => {
    if (state.status === 'logged-out') {
      router.replace('/');
    } else if (state.status === 'profile-complete') {
      router.replace('/profile');
    }
  }, [state.status, router]);

  useEffect(() => {
    if (location.city) {
      setCity(location.city);
      setStateVal(location.state);
    } else {
      setStateVal(location.state);
    }
  }, [location]);

  const validateName = (value: string) => {
    if (!value.trim()) return 'Full name is required';
    return '';
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const toggleVolunteerInterest = (interest: string) => {
    setVolunteerInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = () => {
    const nErr = validateName(fullName);
    setNameError(nErr);
    if (nErr) return;

    setSubmitting(true);
    setTimeout(() => {
      completeProfile({
        fullName: fullName.trim(),
        email: '',
        location: `${city}, ${stateVal}`.replace(/^,\s*|,\s*$/g, '').trim(),
        city: city.trim(),
        state: stateVal.trim(),
        bio: bio.trim(),
        preferredLanguage,
        photoUrl,
        role,
        education: showStudent ? education.trim() : undefined,
        college: showStudent ? college.trim() : undefined,
        course: showStudent ? course.trim() : undefined,
        skills: showStudent && skills.trim()
          ? skills.split(',').map((s) => s.trim()).filter(Boolean)
          : undefined,
        volunteerInterests: showVolunteer ? volunteerInterests : undefined,
        availability: showVolunteer ? availability : undefined,
      });
      setSubmitting(false);
      toast.success('Profile saved successfully');
      router.push('/profile');
    }, 500);
  };

  if (state.status === 'logged-out' || state.status === 'profile-complete') {
    return null;
  }

  const roleLabel = role === 'both' ? 'Student & Volunteer' : role === 'volunteer' ? 'Volunteer' : 'Student / Browser';
  const RoleIcon = role === 'both' ? Sparkles : role === 'volunteer' ? HandHeart : GraduationCap;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-primary/[0.03] to-background px-4 py-10">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <Link href="/home" className="mb-8 flex items-center justify-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path
                d="M12 3L4 7v6c0 4.5 3.2 8.5 8 10 4.8-1.5 8-5.5 8-10V7l-8-4z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.5l2 2 4-4.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-semibold tracking-tight text-foreground">
              ManaCampus
            </span>
            <span className="font-telugu text-2xs font-medium text-primary/70">
              లోకసాథి
            </span>
          </span>
        </Link>

        <Card className="shadow-md">
          <CardHeader className="space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <CardTitle className="text-xl">Complete your profile</CardTitle>
            <CardDescription>
              Your mobile number{' '}
              <span className="font-medium text-foreground">
                +91 {state.mobileNumber}
              </span>{' '}
              is verified. Tell us a bit about yourself to get started.
            </CardDescription>
            <div className="flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2 text-xs">
              <RoleIcon className="h-4 w-4 text-primary" />
              <span className="font-medium text-foreground">Role: {roleLabel}</span>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Profile photo */}
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-border bg-muted">
                  {photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photoUrl}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-muted-foreground" />
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition hover:bg-primary/90"
                  aria-label="Upload profile photo"
                >
                  <Camera className="h-3.5 w-3.5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>
              <p className="text-xs text-muted-foreground">Optional · Max 2MB</p>
            </div>

            {/* Full name */}
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (nameError) setNameError('');
                  }}
                  className={cn('pl-10', nameError && 'border-destructive')}
                  aria-invalid={!!nameError}
                />
              </div>
              {nameError && <p className="text-xs text-destructive">{nameError}</p>}
            </div>

            {/* City + State */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="city">City</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="city"
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="state">State</Label>
                <Input
                  id="state"
                  type="text"
                  placeholder="State"
                  value={stateVal}
                  onChange={(e) => setStateVal(e.target.value)}
                />
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio">Bio / About</Label>
              <Textarea
                id="bio"
                placeholder="Tell us a bit about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="resize-none"
              />
            </div>

            {/* Preferred language */}
            <div className="space-y-2">
              <Label>Preferred Language</Label>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setPreferredLanguage(lang.code)}
                    className={cn(
                      'flex items-center gap-1.5 rounded-md border px-3 py-2 text-sm transition',
                      preferredLanguage === lang.code
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-background text-muted-foreground hover:border-primary/30 hover:text-foreground'
                    )}
                  >
                    <Globe className="h-3.5 w-3.5" />
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Student fields */}
            {showStudent && (
              <div className="space-y-4 rounded-xl border border-border bg-muted/30 p-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold text-foreground">Student Details</h3>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="education">Education Level</Label>
                  <Input
                    id="education"
                    type="text"
                    placeholder="e.g. B.Tech, Intermediate, 10th"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="college">College / Institution</Label>
                  <Input
                    id="college"
                    type="text"
                    placeholder="e.g. Andhra University"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="course">Course / Field of Study</Label>
                  <Input
                    id="course"
                    type="text"
                    placeholder="e.g. Computer Science"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="skills">Skills / Interests</Label>
                  <Input
                    id="skills"
                    type="text"
                    placeholder="Comma-separated, e.g. Coding, Sports, Music"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Volunteer fields */}
            {showVolunteer && (
              <div className="space-y-4 rounded-xl border border-border bg-muted/30 p-4">
                <div className="flex items-center gap-2">
                  <HandHeart className="h-4 w-4 text-secondary" />
                  <h3 className="text-sm font-semibold text-foreground">Volunteer Details</h3>
                </div>
                <div className="space-y-2">
                  <Label>Volunteer Interests</Label>
                  <div className="flex flex-wrap gap-2">
                    {volunteerInterestOptions.map((interest) => (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleVolunteerInterest(interest)}
                        className={cn(
                          'rounded-md border px-3 py-1.5 text-xs transition',
                          volunteerInterests.includes(interest)
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border bg-background text-muted-foreground hover:border-primary/30'
                        )}
                      >
                        {interest}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Availability</Label>
                  <div className="flex flex-wrap gap-2">
                    {availabilityOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAvailability(opt)}
                        className={cn(
                          'flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs transition',
                          availability === opt
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-border bg-background text-muted-foreground hover:border-primary/30'
                        )}
                      >
                        <Calendar className="h-3 w-3" />
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full"
              size="lg"
            >
              {submitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving profile...
                </>
              ) : (
                <>
                  Complete &amp; Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
