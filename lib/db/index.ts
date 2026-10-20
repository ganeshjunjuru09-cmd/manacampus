/**
 * Database abstraction layer — public entry point.
 *
 * UI components import repository functions from here rather than
 * calling supabase.from(...) directly. This is the migration boundary:
 * to switch to MySQL, implement these same interfaces in lib/db/mysql/
 * and swap the imports — no UI changes required.
 */

export type {
  Profile,
  CreateProfileInput,
  UpdateProfileInput,
  College,
  Institute,
  CollegeSearchParams,
  Post,
  CreatePostInput,
  UpdatePostInput,
  PostSearchParams,
  Comment,
  CreateCommentInput,
  DbResult,
  DbError,
  PostCategory,
  CollegeType,
  UserRole,
  PreferredLanguage,
} from './types';

export {
  getProfiles,
  getProfileById,
  getProfileByEmail,
  createProfile,
  updateProfile,
  deleteProfile,
} from './profiles';

export {
  getColleges,
  getCollegeById,
  searchColleges,
  getInstitutes,
  getInstituteById,
  searchInstitutes,
} from './colleges';

export {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  searchPosts,
} from './posts';

export {
  getComments,
  createComment,
  deleteComment,
} from './comments';
