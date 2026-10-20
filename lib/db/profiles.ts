import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type {
  Profile,
  CreateProfileInput,
  UpdateProfileInput,
  DbResult,
  DbError,
} from './types';

function toDbError(error: unknown): DbError {
  if (error && typeof error === 'object' && 'message' in error) {
    const e = error as { message: string; code?: string; details?: unknown };
    return { message: e.message, code: e.code ?? 'unknown', details: e.details };
  }
  return { message: 'An unexpected error occurred', code: 'unknown' };
}

function mapRow(row: Record<string, unknown>): Profile {
  return {
    id: row.id as string,
    fullName: row.full_name as string,
    email: row.email as string,
    avatarUrl: (row.avatar_url as string) ?? null,
    location: (row.location as string) ?? null,
    city: (row.city as string) ?? null,
    state: (row.state as string) ?? null,
    bio: (row.bio as string) ?? null,
    preferredLanguage: (row.preferred_language as 'en' | 'te' | 'hi') ?? 'en',
    role: (row.role as 'student' | 'volunteer' | 'both') ?? 'student',
    education: (row.education as string) ?? null,
    college: (row.college as string) ?? null,
    course: (row.course as string) ?? null,
    skills: (row.skills as string[]) ?? null,
    volunteerInterests: (row.volunteer_interests as string[]) ?? null,
    availability: (row.availability as string) ?? null,
    dateOfBirth: (row.date_of_birth as string) ?? null,
    gender: (row.gender as string) ?? null,
    username: (row.username as string) ?? null,
    createdAt: (row.created_at as string) ?? '',
    updatedAt: (row.updated_at as string) ?? '',
  };
}

export async function getProfiles(): Promise<DbResult<Profile[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function getProfileById(id: string): Promise<DbResult<Profile | null>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) return { data: null, error: toDbError(error) };
    return { data: data ? mapRow(data) : null, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function getProfileByEmail(email: string): Promise<DbResult<Profile | null>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) return { data: null, error: toDbError(error) };
    return { data: data ? mapRow(data) : null, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function createProfile(input: CreateProfileInput): Promise<DbResult<Profile>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('profiles')
      .insert({
        full_name: input.fullName,
        email: input.email,
        avatar_url: input.avatarUrl ?? null,
        location: input.location ?? null,
        city: input.city ?? null,
        state: input.state ?? null,
        bio: input.bio ?? null,
        preferred_language: input.preferredLanguage ?? 'en',
        role: input.role ?? 'student',
        education: input.education ?? null,
        college: input.college ?? null,
        course: input.course ?? null,
        skills: input.skills ?? null,
        volunteer_interests: input.volunteerInterests ?? null,
        availability: input.availability ?? null,
        date_of_birth: input.dateOfBirth ?? null,
        gender: input.gender ?? null,
        username: input.username ?? null,
      })
      .select('*')
      .single();

    if (error) return { data: null, error: toDbError(error) };
    return { data: mapRow(data), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function updateProfile(
  id: string,
  input: UpdateProfileInput
): Promise<DbResult<Profile>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (input.fullName !== undefined) update.full_name = input.fullName;
    if (input.avatarUrl !== undefined) update.avatar_url = input.avatarUrl;
    if (input.location !== undefined) update.location = input.location;
    if (input.city !== undefined) update.city = input.city;
    if (input.state !== undefined) update.state = input.state;
    if (input.bio !== undefined) update.bio = input.bio;
    if (input.preferredLanguage !== undefined) update.preferred_language = input.preferredLanguage;
    if (input.role !== undefined) update.role = input.role;
    if (input.education !== undefined) update.education = input.education;
    if (input.college !== undefined) update.college = input.college;
    if (input.course !== undefined) update.course = input.course;
    if (input.skills !== undefined) update.skills = input.skills;
    if (input.volunteerInterests !== undefined) update.volunteer_interests = input.volunteerInterests;
    if (input.availability !== undefined) update.availability = input.availability;
    if (input.dateOfBirth !== undefined) update.date_of_birth = input.dateOfBirth;
    if (input.gender !== undefined) update.gender = input.gender;
    if (input.username !== undefined) update.username = input.username;

    const { data, error } = await supabase
      .from('profiles')
      .update(update)
      .eq('id', id)
      .select('*')
      .single();

    if (error) return { data: null, error: toDbError(error) };
    return { data: mapRow(data), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function deleteProfile(id: string): Promise<DbResult<void>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from('profiles').delete().eq('id', id);
    if (error) return { data: null, error: toDbError(error) };
    return { data: undefined, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}
