// Mirrors components/layout/page-header.tsx (ls-app-topbar) from the website.
import { Colors } from '@/colors';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface PageHeaderProps {
  title: string;
  teluguTitle?: string;
  description?: string;
  showBack?: boolean;
  right?: React.ReactNode;
}

export function PageHeader({ title, teluguTitle, description, showBack = true, right }: PageHeaderProps) {
  const router = useRouter();
  return (
    <View>
      <View style={styles.bar}>
        {showBack ? (
          <Pressable style={styles.back} onPress={() => router.back()} hitSlop={8}>
            <Ionicons name="chevron-back" size={20} color={Colors.foreground} />
          </Pressable>
        ) : (
          <View style={styles.spacer} />
        )}
        <View style={styles.center}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {teluguTitle ? <Text style={styles.telugu} numberOfLines={1}>{teluguTitle}</Text> : null}
        </View>
        <View style={styles.actions}>{right}</View>
      </View>
      {description ? (
        <View style={styles.descWrap}>
          <Text style={styles.description}>{description}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    height: 56,
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(229,229,229,0.6)',
  },
  back: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: { width: 32 },
  center: { flex: 1, minWidth: 0 },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.foreground,
    lineHeight: 20,
  },
  telugu: {
    fontSize: 12,
    color: 'rgba(13,78,76,0.7)',
    lineHeight: 15,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  descWrap: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.background,
  },
  description: {
    fontSize: 13,
    lineHeight: 19.5,
    color: Colors.mutedForeground,
  },
});
