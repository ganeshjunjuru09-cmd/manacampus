/**
 * Application-level database types.
 *
 * These types are independent of Supabase/PostgreSQL internals.
 * The repository layer transforms raw database rows into these shapes
 * so that UI components never touch Supabase-specific response objects.
 * When migrating to MySQL, only the repository implementations change —
 * these types and the components that consume them stay the same.
 */

/* ===== Profiles ===== */

export type UserRole = 'student' | 'volunteer' | 'both';
export type PreferredLanguage = 'en' | 'te' | 'hi';

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl: string | null;
  location: string | null;
  city: string | null;
  state: string | null;
  bio: string | null;
  preferredLanguage: PreferredLanguage;
  role: UserRole;
  education: string | null;
  college: string | null;
  course: string | null;
  skills: string[] | null;
  volunteerInterests: string[] | null;
  availability: string | null;
  dateOfBirth: string | null;
  gender: string | null;
  username: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProfileInput {
  fullName: string;
  email: string;
  avatarUrl?: string;
  location?: string;
  city?: string;
  state?: string;
  bio?: string;
  preferredLanguage?: PreferredLanguage;
  role?: UserRole;
  education?: string;
  college?: string;
  course?: string;
  skills?: string[];
  volunteerInterests?: string[];
  availability?: string;
  dateOfBirth?: string;
  gender?: string;
  username?: string;
}

export interface UpdateProfileInput {
  fullName?: string;
  avatarUrl?: string | null;
  location?: string | null;
  city?: string | null;
  state?: string | null;
  bio?: string | null;
  preferredLanguage?: PreferredLanguage;
  role?: UserRole;
  education?: string | null;
  college?: string | null;
  course?: string | null;
  skills?: string[] | null;
  volunteerInterests?: string[] | null;
  availability?: string | null;
  dateOfBirth?: string | null;
  gender?: string | null;
  username?: string | null;
}

/* ===== Colleges / Institutes ===== */

export type CollegeType =
  | 'university'
  | 'engineering'
  | 'degree'
  | 'medical'
  | 'law'
  | 'pharmacy';

export interface College {
  id: string;
  instCode: string | null;
  name: string;
  teluguName: string | null;
  collegeType: CollegeType;
  location: string;
  description: string;
  courses: string[];
  website: string | null;
  affiliatedTo: string | null;
  courseType: string | null;
  trustBadge: string;
  createdAt: string;
  updatedAt: string;
}

export interface Institute {
  id: string;
  instCode: string | null;
  name: string;
  teluguName: string | null;
  category: string;
  location: string;
  description: string;
  contact: string | null;
  website: string | null;
  affiliatedTo: string | null;
  courseType: string | null;
  trustBadge: string;
  createdAt: string;
  updatedAt: string;
}

export interface CollegeSearchParams {
  query?: string;
  collegeType?: CollegeType;
  affiliatedTo?: string;
  courseType?: string;
  limit?: number;
  offset?: number;
}

/* ===== Posts ===== */

export type PostCategory =
  | 'government-update'
  | 'scholarship'
  | 'job'
  | 'internship'
  | 'college-update'
  | 'blood-request'
  | 'medical-camp'
  | 'community-event'
  | 'animal-welfare'
  | 'annadanam'
  | 'announcement'
  | 'health-resource';

export interface Post {
  id: string;
  authorId: string | null;
  title: string;
  content: string;
  fullContent: string | null;
  imageUrl: string | null;
  thumbnailUrl: string | null;
  category: PostCategory;
  categoryLabel: string;
  location: string;
  source: string;
  language: PreferredLanguage;
  isTrending: boolean;
  isLive: boolean;
  publishedDate: string;
  publishedTime: string;
  actionHref: string | null;
  actionLabel: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostInput {
  authorId?: string;
  title: string;
  content: string;
  fullContent?: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  category: PostCategory;
  categoryLabel: string;
  location: string;
  source: string;
  language?: PreferredLanguage;
  isTrending?: boolean;
  isLive?: boolean;
  publishedDate: string;
  publishedTime: string;
  actionHref?: string;
  actionLabel?: string;
}

export interface UpdatePostInput {
  title?: string;
  content?: string;
  fullContent?: string | null;
  imageUrl?: string | null;
  thumbnailUrl?: string | null;
  category?: PostCategory;
  categoryLabel?: string;
  location?: string;
  isTrending?: boolean;
  isLive?: boolean;
  actionHref?: string | null;
  actionLabel?: string | null;
}

export interface PostSearchParams {
  category?: PostCategory;
  query?: string;
  isTrending?: boolean;
  limit?: number;
  offset?: number;
}

/* ===== Comments ===== */

export interface Comment {
  id: string;
  postId: string;
  userId: string | null;
  authorName: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCommentInput {
  postId: string;
  userId?: string;
  authorName: string;
  content: string;
}

/* ===== Generic DB Result ===== */

export type DbResult<T> = { data: T; error: null } | { data: null; error: DbError };

export interface DbError {
  message: string;
  code: string;
  details?: unknown;
}
