// Mirrors components/shared/category-listing.tsx from the website:
// search input, "All" + filter chips, card list, dashed empty state.
import { Colors } from '@/colors';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { ResourceCard, type MetaIcon } from '@/components/resource-card';
import { EmptyState } from '@/components/empty-state';
import type { TrustBadgeType } from '@/trust';

export interface ListingItem {
  id: string;
  title: string;
  teluguTitle?: string;
  description?: string;
  href: string;
  badge?: string;
  trustBadgeType?: TrustBadgeType;
  meta?: { icon: MetaIcon; text: string }[];
  actionLabel?: string;
}

export interface FilterOption {
  label: string;
  value: string;
}

interface CategoryListingProps {
  title: string;
  teluguTitle?: string;
  description?: string;
  items: ListingItem[];
  filters?: FilterOption[];
  searchPlaceholder?: string;
  emptyMessage?: string;
}

export function CategoryListing({
  title,
  teluguTitle,
  description,
  items,
  filters,
  searchPlaceholder = 'Search...',
  emptyMessage = 'No items found.',
}: CategoryListingProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = useMemo(() => {
    let result = items;
    if (activeFilter !== 'all') {
      result = result.filter((item) => item.badge === activeFilter || item.meta?.[0]?.text === activeFilter);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.badge?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [items, query, activeFilter]);

  return (
    <View style={styles.container}>
      <PageHeader title={title} teluguTitle={teluguTitle} description={description} />

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.searchRow}>
          <View style={styles.searchWrap}>
            <Ionicons
              name="search"
              size={16}
              color="rgba(107,107,107,0.6)"
              style={styles.searchIcon}
            />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder={searchPlaceholder}
              placeholderTextColor="rgba(107,107,107,0.6)"
              style={styles.searchInput}
            />
          </View>
          {filters && filters.length > 0 ? (
            <View style={styles.chipsWrap}>
              <FilterChip label="All" active={activeFilter === 'all'} onPress={() => setActiveFilter('all')} />
              {filters.map((f) => (
                <FilterChip
                  key={f.value}
                  label={f.label}
                  active={activeFilter === f.value}
                  onPress={() => setActiveFilter(f.value)}
                />
              ))}
            </View>
          ) : null}
        </View>

        {filtered.length > 0 ? (
          <View style={styles.grid}>
            {filtered.map((item) => (
              <ResourceCard
                key={item.id}
                title={item.title}
                teluguTitle={item.teluguTitle}
                description={item.description || ''}
                badge={item.badge}
                trustBadgeType={item.trustBadgeType}
                meta={item.meta}
                actionLabel={item.actionLabel}
                onPress={() => router.push(item.href as never)}
              />
            ))}
          </View>
        ) : (
          <EmptyState
            title={emptyMessage}
            description="Try adjusting your search or filters to find what you're looking for."
          />
        )}
      </ScrollView>
    </View>
  );
}

function FilterChip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        active && { borderColor: Colors.primary, backgroundColor: 'rgba(13,78,76,0.1)' },
      ]}
    >
      <Text style={[styles.chipText, active && { color: Colors.primary }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 16, paddingBottom: 32, gap: 20 },
  searchRow: { gap: 12 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 42,
    shadowColor: '#1F1F1F',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, fontSize: 14, color: Colors.foreground, padding: 0 },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.mutedForeground,
  },
  grid: { gap: 16 },
});
