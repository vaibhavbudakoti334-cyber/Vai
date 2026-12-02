import test from 'node:test';
import assert from 'node:assert/strict';
import { sortAndFilterBlogPosts, SortableBlogPost } from './blog';

const SAMPLE_POSTS: SortableBlogPost[] = [
  {
    id: 'post-edu-1',
    title: 'Origin of Bread',
    subtitle: 'History of sourdough',
    category: 'heritage',
    track: 'educational',
    trackLabel: 'Educational',
    excerpt: 'Ancient grains and fermentation',
    content: ['Educational content']
  },
  {
    id: 'post-gourmet-1',
    title: 'Bread Across Generations',
    subtitle: 'Avocado toast and tartines',
    category: 'generations',
    track: 'gourmet',
    trackLabel: 'Gourmet',
    excerpt: 'Gourmet culinary pairings',
    content: ['Gourmet content']
  },
  {
    id: 'post-edu-2',
    title: 'Clean Label Education',
    subtitle: 'Understanding ingredients',
    category: 'clean-label',
    track: 'educational',
    trackLabel: 'Educational',
    excerpt: 'No palm oil or preservatives',
    content: ['Clean label details']
  },
  {
    id: 'post-gourmet-2',
    title: '3:30 AM at the Hearth',
    subtitle: 'Artisanal crust singing',
    category: 'diary',
    track: 'gourmet',
    trackLabel: 'Gourmet',
    excerpt: 'Stone deck oven craft',
    content: ['Hearth diary']
  }
];

test('filters blog posts by educational or gourmet track', () => {
  const eduOnly = sortAndFilterBlogPosts(SAMPLE_POSTS, {
    trackFilter: 'educational',
    sortOrder: 'default',
    selectedCategory: 'all',
    searchQuery: ''
  });
  assert.equal(eduOnly.length, 2);
  assert.ok(eduOnly.every((p) => p.track === 'educational'));

  const gourmetOnly = sortAndFilterBlogPosts(SAMPLE_POSTS, {
    trackFilter: 'gourmet',
    sortOrder: 'default',
    selectedCategory: 'all',
    searchQuery: ''
  });
  assert.equal(gourmetOnly.length, 2);
  assert.ok(gourmetOnly.every((p) => p.track === 'gourmet'));
});

test('sorts blog posts with educational-first or gourmet-first order', () => {
  const gourmetFirst = sortAndFilterBlogPosts(SAMPLE_POSTS, {
    trackFilter: 'all',
    sortOrder: 'gourmet-first',
    selectedCategory: 'all',
    searchQuery: ''
  });
  assert.equal(gourmetFirst[0].track, 'gourmet');
  assert.equal(gourmetFirst[1].track, 'gourmet');
  assert.equal(gourmetFirst[2].track, 'educational');
  assert.equal(gourmetFirst[3].track, 'educational');

  const educationalFirst = sortAndFilterBlogPosts(SAMPLE_POSTS, {
    trackFilter: 'all',
    sortOrder: 'educational-first',
    selectedCategory: 'all',
    searchQuery: ''
  });
  assert.equal(educationalFirst[0].track, 'educational');
  assert.equal(educationalFirst[1].track, 'educational');
  assert.equal(educationalFirst[2].track, 'gourmet');
  assert.equal(educationalFirst[3].track, 'gourmet');
});
