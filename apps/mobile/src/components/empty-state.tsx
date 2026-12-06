// Mirrors components/layout/empty-state.tsx from the website.
import { Colors } from '@/colors';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconWrap}>
        <Ionicons name="file-tray-full-outline" size={20} color="rgba(107,107,107,0.6)" />
      </View>
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(229,229,229,0.7)',
    backgroundColor: 'rgba(240,240,240,0.2)',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 64,
    textAlign: 'center',
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.foreground,
  },
  description: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 21,
    color: Colors.mutedForeground,
    textAlign: 'center',
    maxWidth: 384,
  },
});
