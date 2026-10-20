import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type {
  College,
  Institute,
  CollegeSearchParams,
  CollegeType,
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

function mapCollegeRow(row: Record<string, unknown>): College {
  return {
    id: row.id as string,
    instCode: (row.inst_code as string) ?? null,
    name: row.name as string,
    teluguName: (row.telugu_name as string) ?? null,
    collegeType: (row.college_type as CollegeType) ?? 'degree',
    location: (row.location as string) ?? '',
    description: (row.description as string) ?? '',
    courses: (row.courses as string[]) ?? [],
    website: (row.website as string) ?? null,
    affiliatedTo: (row.affiliated_to as string) ?? null,
    courseType: (row.course_type as string) ?? null,
    trustBadge: (row.trust_badge as string) ?? 'verified',
    createdAt: (row.created_at as string) ?? '',
    updatedAt: (row.updated_at as string) ?? '',
  };
}

function mapInstituteRow(row: Record<string, unknown>): Institute {
  return {
    id: row.id as string,
    instCode: (row.inst_code as string) ?? null,
    name: row.name as string,
    teluguName: (row.telugu_name as string) ?? null,
    category: (row.category as string) ?? '',
    location: (row.location as string) ?? '',
    description: (row.description as string) ?? '',
    contact: (row.contact as string) ?? null,
    website: (row.website as string) ?? null,
    affiliatedTo: (row.affiliated_to as string) ?? null,
    courseType: (row.course_type as string) ?? null,
    trustBadge: (row.trust_badge as string) ?? 'verified',
    createdAt: (row.created_at as string) ?? '',
    updatedAt: (row.updated_at as string) ?? '',
  };
}

export async function getColleges(): Promise<DbResult<College[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('colleges')
      .select('*')
      .order('name', { ascending: true });

    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapCollegeRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function getCollegeById(id: string): Promise<DbResult<College | null>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('colleges')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) return { data: null, error: toDbError(error) };
    return { data: data ? mapCollegeRow(data) : null, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function searchColleges(params: CollegeSearchParams): Promise<DbResult<College[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    let query = supabase.from('colleges').select('*');

    if (params.query) {
      query = query.or(
        `name.ilike.%${params.query}%,inst_code.ilike.%${params.query}%,description.ilike.%${params.query}%`
      );
    }
    if (params.collegeType) {
      query = query.eq('college_type', params.collegeType);
    }
    if (params.affiliatedTo) {
      query = query.ilike('affiliated_to', `%${params.affiliatedTo}%`);
    }
    if (params.courseType) {
      query = query.eq('course_type', params.courseType);
    }

    query = query.order('name', { ascending: true });

    if (params.limit) query = query.limit(params.limit);
    if (params.offset) query = query.range(params.offset, (params.offset + (params.limit ?? 50)) - 1);

    const { data, error } = await query;
    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapCollegeRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function getInstitutes(): Promise<DbResult<Institute[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('institutes')
      .select('*')
      .order('name', { ascending: true });

    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapInstituteRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function getInstituteById(id: string): Promise<DbResult<Institute | null>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('institutes')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) return { data: null, error: toDbError(error) };
    return { data: data ? mapInstituteRow(data) : null, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function searchInstitutes(params: CollegeSearchParams): Promise<DbResult<Institute[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    let query = supabase.from('institutes').select('*');

    if (params.query) {
      query = query.or(
        `name.ilike.%${params.query}%,inst_code.ilike.%${params.query}%,description.ilike.%${params.query}%`
      );
    }
    if (params.affiliatedTo) {
      query = query.ilike('affiliated_to', `%${params.affiliatedTo}%`);
    }
    if (params.courseType) {
      query = query.eq('course_type', params.courseType);
    }

    query = query.order('name', { ascending: true });

    if (params.limit) query = query.limit(params.limit);
    if (params.offset) query = query.range(params.offset, (params.offset + (params.limit ?? 50)) - 1);

    const { data, error } = await query;
    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapInstituteRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}
