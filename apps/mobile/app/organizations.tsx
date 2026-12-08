// Mirrors app/organizations/page.tsx + components/home/organizations-content.tsx.
import { Colors } from '@/colors';
import { organizations } from '@/data/mock-data';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { PageHeader } from '@/components/page-header';
import { ResourceCard } from '@/components/resource-card';
import { EmptyState } from '@/components/empty-state';
import { TrustBadge, type TrustBadgeType } from '@/trust';

const CATEGORY_FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'NGOs', value: 'ngo' },
  { label: 'Healthcare', value: 'healthcare' },
  { label: 'Community', value: 'community' },
  { label: 'Animal Welfare', value: 'animal-welfare' },
  { label: 'Annadanam', value: 'annadanam' },
];

const CATEGORY_LABELS: Record<string, string> = {
  ngo: 'NGO',
  healthcare: 'Healthcare',
  community: 'Community',
  'animal-welfare': 'Animal Welfare',
  annadanam: 'Annadanam',
  education: 'Education',
  'legal-aid': 'Legal Aid',
  government: 'Government',
};

// Web mock shape: name, teluguName, description, category, verified, trustBadge,
// location { city, state }, contact { phone }, memberCount.
interface Org {
  id: string;
  name: string;
  teluguName?: string;
  description: string;
  category: string;
  verified?: boolean;
  trustBadge: TrustBadgeType;
  location: { city: string; state: string };
  contact?: { phone?: string };
  memberCount?: number;
}

export default function OrganizationsScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const orgs = organizations as unknown as Org[];
  const filtered = orgs
    .filter((org) => category === 'all' || org.category === category)
    .filter((org) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        org.name.toLowerCase().includes(q) ||
        org.description.toLowerCase().includes(q) ||
        org.location.city.toLowerCase().includes(q)
      );
    });

  const verifiedOrgs = orgs.filter((o) => o.verified);

  return (
    <View style={styles.container}>
      <PageHeader
        title="Organizations"
        teluguTitle="సంస్థలు"
        description="NGOs, trusts, hospitals, educational institutions, and community organizations across Andhra Pradesh."
      />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Search */}
        <View style={styles.searchWrap}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={16} color={Colors.mutedForeground} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search organizations by name, description, or city..."
              placeholderTextColor={Colors.mutedForeground}
              value={query}
              onChangeText={setQuery}
            />
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
            {CATEGORY_FILTERS.map((f) => {
              const active = category === f.value;
              return (
                <Pressable
                  key={f.value}
                  onPress={() => setCategory(f.value)}
                  style={[styles.chip, active && styles.chipActive]}
                >
                  <Text style={[styles.chipText, active && styles.chipTextActive]}>{f.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Verified organizations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Verified Organizations</Text>
          <Text style={styles.sectionSubtitle}>Organizations with verified credentials and trust badges</Text>
          <View style={styles.grid}>
            {verifiedOrgs.map((org) => (
              <ResourceCard
                key={org.id}
                title={org.name}
                teluguTitle={org.teluguName}
                description={org.description}
                onPress={() => undefined}
                badge={CATEGORY_LABELS[org.category] ?? org.category}
                trustBadgeType={org.trustBadge}
                meta={[
                  { icon: 'location', text: `${org.location.city}, ${org.location.state}` },
                  ...(org.memberCount ? [{ icon: 'location' as const, text: `${org.memberCount} members` }] : []),
                ]}
              />
            ))}
          </View>
        </View>

        {/* All organizations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Organizations</Text>
          <Text style={styles.sectionSubtitle}>Browse all registered organizations</Text>
          {filtered.length > 0 ? (
            <View style={styles.grid}>
              {filtered.map((org) => (
                <ResourceCard
                  key={org.id}
                  title={org.name}
                  teluguTitle={org.teluguName}
                  description={org.description}
                  onPress={() => undefined}
                  badge={CATEGORY_LABELS[org.category] ?? org.category}
                  trustBadgeType={org.trustBadge}
                  meta={[
                    { icon: 'location', text: `${org.location.city}, ${org.location.state}` },
                    ...(org.contact?.phone ? [{ icon: 'phone' as const, text: org.contact.phone }] : []),
                  ]}
                />
              ))}
            </View>
          ) : (
            <EmptyState
              title="No organizations found"
              description="Try a different search term or category filter."
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16, paddingBottom: 40, gap: 24 },
  searchWrap: { gap: 12 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    backgroundColor: Colors.card,
    paddingHorizontal: 12,
    height: 42,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.foreground },
  chips: { flexGrow: 0 },
  chip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 12, fontWeight: '600', color: Colors.mutedForeground },
  chipTextActive: { color: Colors.primaryForeground },
  section: { gap: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: Colors.foreground },
  sectionSubtitle: { fontSize: 13, lineHeight: 19.5, color: Colors.mutedForeground, marginTop: -8 },
  grid: { gap: 12 },
});
