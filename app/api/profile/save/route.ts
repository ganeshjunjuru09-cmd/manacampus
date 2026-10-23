import { NextRequest } from 'next/server';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { handleCors, jsonWithCors } from '@/lib/cors';

export async function POST(req: NextRequest) {
  const cors = handleCors(req);
  if (cors) return cors;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return jsonWithCors(req, { error: 'Invalid request body' }, 400);
  }

  const mobile = body.mobile as string | undefined;
  if (!mobile) {
    return jsonWithCors(req, { error: 'Mobile number is required' }, 400);
  }

  const supabase = getSupabaseServerClient();

  const { data, error } = await supabase
    .from('user_profiles')
    .upsert({
      user_id: body.user_id as string,
      mobile,
      email: (body.email as string) || null,
      full_name: (body.full_name as string) || null,
      photo_url: (body.photo_url as string) || null,
      role: (body.role as string) || 'student',
      provider: (body.provider as string) || 'otp',
      education: (body.education as string) || null,
      college: (body.college as string) || null,
      course: (body.course as string) || null,
      skills: (body.skills as string[]) || null,
      volunteer_interests: (body.volunteer_interests as string[]) || null,
      availability: (body.availability as string) || null,
      date_of_birth: (body.date_of_birth as string) || null,
      gender: (body.gender as string) || null,
      preferred_language: (body.preferred_language as string) || 'en',
      city: (body.city as string) || null,
      state: (body.state as string) || null,
      bio: (body.bio as string) || null,
    })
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
