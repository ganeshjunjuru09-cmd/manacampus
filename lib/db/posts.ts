import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import type {
  Post,
  CreatePostInput,
  UpdatePostInput,
  PostSearchParams,
  PostCategory,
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

function mapRow(row: Record<string, unknown>): Post {
  return {
    id: row.id as string,
    authorId: (row.author_id as string) ?? null,
    title: (row.title as string) ?? '',
    content: (row.content as string) ?? '',
    fullContent: (row.full_content as string) ?? null,
    imageUrl: (row.image_url as string) ?? null,
    thumbnailUrl: (row.thumbnail_url as string) ?? null,
    category: (row.category as PostCategory) ?? 'announcement',
    categoryLabel: (row.category_label as string) ?? '',
    location: (row.location as string) ?? '',
    source: (row.source as string) ?? '',
    language: (row.language as 'en' | 'te' | 'hi') ?? 'en',
    isTrending: (row.is_trending as boolean) ?? false,
    isLive: (row.is_live as boolean) ?? false,
    publishedDate: (row.published_date as string) ?? '',
    publishedTime: (row.published_time as string) ?? '',
    actionHref: (row.action_href as string) ?? null,
    actionLabel: (row.action_label as string) ?? null,
    createdAt: (row.created_at as string) ?? '',
    updatedAt: (row.updated_at as string) ?? '',
  };
}

export async function getPosts(): Promise<DbResult<Post[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .order('published_date', { ascending: false });

    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function getPostById(id: string): Promise<DbResult<Post | null>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) return { data: null, error: toDbError(error) };
    return { data: data ? mapRow(data) : null, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function searchPosts(params: PostSearchParams): Promise<DbResult<Post[]>> {
  try {
    const supabase = getSupabaseBrowserClient();
    let query = supabase.from('posts').select('*');

    if (params.category) {
      query = query.eq('category', params.category);
    }
    if (params.isTrending !== undefined) {
      query = query.eq('is_trending', params.isTrending);
    }
    if (params.query) {
      const sanitized = params.query
        .replace(/[%_\\,()*]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      if (sanitized) {
        query = query.or(
          `title.ilike.%${sanitized}%,content.ilike.%${sanitized}%,category_label.ilike.%${sanitized}%`
        );
      }
    }

    query = query.order('published_date', { ascending: false });

    if (params.limit) query = query.limit(params.limit);
    if (params.offset) query = query.range(params.offset, (params.offset + (params.limit ?? 50)) - 1);

    const { data, error } = await query;
    if (error) return { data: null, error: toDbError(error) };
    return { data: (data ?? []).map(mapRow), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function createPost(input: CreatePostInput): Promise<DbResult<Post>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { data, error } = await supabase
      .from('posts')
      .insert({
        author_id: input.authorId ?? null,
        title: input.title,
        content: input.content,
        full_content: input.fullContent ?? null,
        image_url: input.imageUrl ?? null,
        thumbnail_url: input.thumbnailUrl ?? null,
        category: input.category,
        category_label: input.categoryLabel,
        location: input.location,
        source: input.source,
        language: input.language ?? 'en',
        is_trending: input.isTrending ?? false,
        is_live: input.isLive ?? false,
        published_date: input.publishedDate,
        published_time: input.publishedTime,
        action_href: input.actionHref ?? null,
        action_label: input.actionLabel ?? null,
      })
      .select('*')
      .single();

    if (error) return { data: null, error: toDbError(error) };
    return { data: mapRow(data), error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}

export async function updatePost(id: string, input: UpdatePostInput): Promise<DbResult<Post>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const update: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (input.title !== undefined) update.title = input.title;
    if (input.content !== undefined) update.content = input.content;
    if (input.fullContent !== undefined) update.full_content = input.fullContent;
    if (input.imageUrl !== undefined) update.image_url = input.imageUrl;
    if (input.thumbnailUrl !== undefined) update.thumbnail_url = input.thumbnailUrl;
    if (input.category !== undefined) update.category = input.category;
    if (input.categoryLabel !== undefined) update.category_label = input.categoryLabel;
    if (input.location !== undefined) update.location = input.location;
    if (input.isTrending !== undefined) update.is_trending = input.isTrending;
    if (input.isLive !== undefined) update.is_live = input.isLive;
    if (input.actionHref !== undefined) update.action_href = input.actionHref;
    if (input.actionLabel !== undefined) update.action_label = input.actionLabel;

    const { data, error } = await supabase
      .from('posts')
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

export async function deletePost(id: string): Promise<DbResult<void>> {
  try {
    const supabase = getSupabaseBrowserClient();
    const { error } = await supabase.from('posts').delete().eq('id', id);
    if (error) return { data: null, error: toDbError(error) };
    return { data: undefined, error: null };
  } catch (e) {
    return { data: null, error: toDbError(e) };
  }
}
