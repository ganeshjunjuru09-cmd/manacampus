import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type {
  Comment,
  CreateCommentInput,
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

function mapRow(row: Record<string, unknown>): Comment {
  return {
    id: row.id as string,
    postId: (row.post_id as string) ?? '',
    userId: (row.user_id as string) ?? null,
    authorName: (row.author_name as string) ?? '',
    content: (row.content as string) ?? '',
    createdAt: (row.created_at as string) ?? '',
    updatedAt: (row.updated_at as string) ?? '',
  };
}

export async function getComments(postId: string): Promise<DbResult<Comment[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: false });

    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function createComment(input: CreateCommentInput): Promise<DbResult<Comment>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('comments')
      .insert({
        post_id: input.postId,
        user_id: input.userId ?? null,
        author_name: input.authorName,
        content: input.content,
      })
      .select('*')
      .single();

    if (error) return { data: null, error: toDbError(error) };
    return { data: mapRow(data), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function deleteComment(id: string): Promise<DbResult<void>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from('comments').delete().eq('id', id);
    if (error) return { data: null, error: toDbError(error) };
    return { data: undefined, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}
