import { NextRequest } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { handleCors, jsonWithCors } from '@/lib/cors';

const profileStringFields = [
  'email',
  'full_name',
  'photo_url',
  'role',
  'provider',
  'education',
  'college',
  'course',
  'availability',
  'date_of_birth',
  'gender',
  'preferred_language',
  'city',
  'state',
  'bio',
] as const;

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export async function POST(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return jsonWithCors(req, { error: 'Invalid request body' }, 400);
  }

  const userId = typeof body.user_id === 'string' ? body.user_id.trim() : '';
  const mobile = typeof body.mobile === 'string' ? body.mobile.trim() : '';
  if (!userId || !mobile) {
    return jsonWithCors(req, { error: 'Profile identity is required' }, 400);
  }

  const profileData: Record<string, unknown> = {
    user_id: userId,
    mobile,
  };

  for (const field of profileStringFields) {
    if (field in body) {
      const value = body[field];
      if (value !== null && typeof value !== 'string') {
        return jsonWithCors(req, { error: 'Invalid profile data' }, 400);
      }
      profileData[field] = value || null;
    }
  }

  if ('skills' in body || 'volunteer_interests' in body) {
    if ('skills' in body && body.skills !== null && !isStringArray(body.skills)) {
      return jsonWithCors(req, { error: 'Invalid profile data' }, 400);
    }
    if ('volunteer_interests' in body && body.volunteer_interests !== null && !isStringArray(body.volunteer_interests)) {
      return jsonWithCors(req, { error: 'Invalid profile data' }, 400);
    }
    if ('skills' in body) profileData.skills = body.skills;
    if ('volunteer_interests' in body) profileData.volunteer_interests = body.volunteer_interests;
  }

  if ('onboarding_answers' in body) {
    const answers = body.onboarding_answers;
    if (!answers || typeof answers !== 'object' || Array.isArray(answers)) {
      return jsonWithCors(req, { error: 'Invalid onboarding data' }, 400);
    }
    profileData.onboarding_answers = answers;
  }

  if ('onboarding_step' in body) {
    const step = body.onboarding_step;
    if (typeof step !== 'number' || !Number.isInteger(step) || step < 0 || step > 6) {
      return jsonWithCors(req, { error: 'Invalid onboarding data' }, 400);
    }
    profileData.onboarding_step = step;
  }

  if ('onboarding_completed' in body) {
    if (typeof body.onboarding_completed !== 'boolean') {
      return jsonWithCors(req, { error: 'Invalid onboarding data' }, 400);
    }
    profileData.onboarding_completed = body.onboarding_completed;
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from('user_profiles')
    .upsert(profileData)
    .select('*')
    .maybeSingle();

  if (error) {
    return jsonWithCors(req, { error: 'Failed to save profile' }, 500);
  }

  return jsonWithCors(req, { success: true, profile: data });
}

export async function OPTIONS(req: NextRequest) {
  return handleCors(req) ?? new Response(null, { status: 200 });
}
