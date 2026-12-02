export type BlogTrack = 'educational' | 'gourmet';
export type BlogTrackFilter = 'all' | BlogTrack;
export type BlogSortOrder = 'default' | 'educational-first' | 'gourmet-first';

export interface SortableBlogPost {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  track: BlogTrack;
  trackLabel: 'Educational' | 'Gourmet';
  excerpt: string;
  content: string[];
  closingThought?: string;
  sections?: {
    heading: string;
    paragraphs: string[];
    bullets?: { title: string; detail: string }[];
  }[];
}

export function sortAndFilterBlogPosts<T extends SortableBlogPost>(
  posts: T[],
  options: {
    trackFilter: BlogTrackFilter;
    sortOrder: BlogSortOrder;
    selectedCategory: string;
    searchQuery: string;
  }
): T[] {
  const { trackFilter, sortOrder, selectedCategory, searchQuery } = options;

  const filtered = posts.filter((post) => {
    if (trackFilter !== 'all' && post.track !== trackFilter) {
      return false;
    }
    if (selectedCategory !== 'all' && post.category !== selectedCategory) {
      return false;
    }
    if (!searchQuery.trim()) return true;

    const q = searchQuery.toLowerCase().trim();
    const inSections = post.sections?.some(
      (sec) =>
        sec.heading.toLowerCase().includes(q) ||
        sec.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
        sec.bullets?.some(
          (b) => b.title.toLowerCase().includes(q) || b.detail.toLowerCase().includes(q)
        )
    );

    return (
      post.title.toLowerCase().includes(q) ||
      post.subtitle.toLowerCase().includes(q) ||
      post.trackLabel.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.content.some((c) => c.toLowerCase().includes(q)) ||
      Boolean(inSections) ||
      Boolean(post.closingThought?.toLowerCase().includes(q))
    );
  });

  if (sortOrder === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    if (a.track === b.track) return 0;
    if (sortOrder === 'educational-first') {
      return a.track === 'educational' ? -1 : 1;
    }
    if (sortOrder === 'gourmet-first') {
      return a.track === 'gourmet' ? -1 : 1;
    }
    return 0;
  });
}
