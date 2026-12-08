import { Colors } from '@/colors';
import { View, Text, Image, Pressable, StyleSheet, Linking, useColorScheme } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// Mirrors website AppTopBar / ls-app-topbar: light card surface, hairline
// border, optional back button, logo, bell with gold dot.
interface TopBarProps {
  showBack?: boolean;
  showLogo?: boolean;
  title?: string;
  subtitle?: string;
  showNotifications?: boolean;
  notificationDot?: boolean;
  showProfile?: boolean;
  showWhatsApp?: boolean;
  whatsappUrl?: string;
}

export function TopBar({
  showBack = true,
  showLogo = false,
  title,
  subtitle,
  showNotifications = false,
  notificationDot = false,
  showProfile = false,
  showWhatsApp = false,
  whatsappUrl = 'https://wa.me/',
}: TopBarProps) {
  const router = useRouter();
  const dark = useColorScheme() === 'dark';

  return (
    <View style={[styles.bar, dark && styles.barDark]}>
      {showBack ? (
        <Pressable style={styles.backBtn} onPress={() => router.back()} hitSlop={8}>
          <Ionicons name="chevron-back" size={20} color={dark ? Colors.foregroundDark : Colors.foreground} />
        </Pressable>
      ) : (
        <View style={styles.spacer} />
      )}

      <View style={styles.center}>
        {showLogo ? (
          <Image source={require('../../assets/logo.png')} style={styles.logo} resizeMode="contain" />
        ) : (
          <>
                {title ? <Text style={[styles.title, dark && styles.titleDark]} numberOfLines={1}>{title}</Text> : null}
            {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
          </>
        )}
      </View>

      <View style={styles.actions}>
        {showWhatsApp ? (
          <Pressable
            style={styles.bell}
            hitSlop={8}
            onPress={() =>
              Linking.openURL(whatsappUrl).catch(() => {})
            }
          >
            <Ionicons name="logo-whatsapp" size={18} color={dark ? Colors.mutedForegroundDark : Colors.mutedForeground} />
          </Pressable>
        ) : null}
        {showNotifications ? (
          <Pressable style={styles.bell} hitSlop={8} onPress={() => router.push('/updates')}>
            <Ionicons name="notifications-outline" size={18} color={dark ? Colors.mutedForegroundDark : Colors.mutedForeground} />
            {notificationDot ? <View style={styles.bellDot} /> : null}
          </Pressable>
        ) : null}
        {showProfile ? (
          <Pressable style={styles.bell} hitSlop={8} onPress={() => router.push('/profile')}>
            <Ionicons name="person-circle-outline" size={20} color={dark ? Colors.mutedForegroundDark : Colors.mutedForeground} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingTop: 4,
    height: 56,
    backgroundColor: 'rgba(255,255,255,0.97)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(229,229,229,0.6)',
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: { width: 32 },
  center: {
    flex: 1,
    flexDirection: 'column',
    minWidth: 0,
  },
  logo: {
    height: 32,
    width: 140,
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.foreground,
    lineHeight: 20,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.mutedForeground,
    lineHeight: 14,
  },
  titleDark: { color: Colors.foregroundDark },
  barDark: {
    backgroundColor: '#16181B',
    borderBottomColor: Colors.borderDark,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bell: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.accent,
  },
});
