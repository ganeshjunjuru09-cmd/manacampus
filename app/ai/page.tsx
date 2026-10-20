import { RoutePlaceholder } from '@/components/layout/route-placeholder';

export const metadata = {
  title: 'LokaCore',
  description: 'Ask LokaCore — your AI assistant for civic questions.',
};

export default function AiPage() {
  return (
    <RoutePlaceholder
      title="LokaCore"
      description="Ask LokaCore — your AI assistant for civic questions, government services, and community resources."
      sectionHref="/ai"
    />
  );
}
