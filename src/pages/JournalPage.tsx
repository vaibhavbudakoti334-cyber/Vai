import { BlogPage } from './BlogPage';

interface JournalPageProps {
  onNavigate: (page: string, extra?: string) => void;
}

export function JournalPage({ onNavigate }: JournalPageProps) {
  return <BlogPage onNavigate={onNavigate} />;
}
