import { Colors } from '@/colors';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Mirrors website ls-updates-bar: soft emerald tint, circled icon, single-line text.
export function UpdatesBar({ text }: { text: string }) {
  return (
    <View style={styles.bar}>
      <View style={styles.iconWrap}>
        <Ionicons name="megaphone-outline" size={12} color={Colors.primary} />
      </View>
      <Text style={styles.text} numberOfLines={1}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 7,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(13,78,76,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(229,229,229,0.4)',
    borderRadius: 10,
    marginHorizontal: 16,
    marginTop: 8,
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(13,78,76,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    color: Colors.foreground,
  },
});
