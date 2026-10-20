import { PageHeader } from '@/components/layout/page-header';
import { OrganizationsContent } from '@/components/home/organizations-content';

export const metadata = {
  title: 'Organizations',
  description: 'NGOs, trusts, hospitals, educational institutions, and community organizations.',
};

export default function OrganizationsPage() {
  return (
    <>
      <PageHeader
        title="Organizations"
        teluguTitle="సంస్థలు"
        description="NGOs, trusts, hospitals, educational institutions, and community organizations across Andhra Pradesh."
      />
      <OrganizationsContent />
    </>
  );
}
