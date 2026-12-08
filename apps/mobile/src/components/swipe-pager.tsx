// Mirrors components/shared/swipe-pager.tsx from the website: a segmented
// subtab bar (ls-subtab-selector) with a swipeable paged content area.
import { Colors } from '@/colors';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useCallback, useRef, useState, type ReactNode } from 'react';

export interface SwipeTab {
  id: string;
  label: string;
}

interface SwipePagerProps {
  tabs: SwipeTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  children: ReactNode[];
  /** Style for the paged content area (each panel fills it). */
  style?: StyleProp<ViewStyle>;
}

const SWIPE_THRESHOLD = 40;

export function SwipePager({ tabs, activeTab, onTabChange, children, style }: SwipePagerProps) {
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeTab));
  const count = tabs.length;

  // Horizontal swipe gesture with vertical-direction lock, mirroring the
  // website's touch handlers on .ls-mode-swipe-container.
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isSwipingHorizontally = useRef(false);
  const [swiping, setSwiping] = useState(false);

  const handleTabChange = useCallback(
    (tabId: string) => {
      onTabChange(tabId);
      setSwiping(false);
    },
    [onTabChange]
  );

  const onTouchStart = (e: GestureResponderEvent) => {
    touchStartX.current = e.nativeEvent.pageX;
    touchStartY.current = e.nativeEvent.pageY;
    isSwipingHorizontally.current = false;
  };

  const onTouchMove = (e: GestureResponderEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.nativeEvent.pageX - touchStartX.current;
    const dy = e.nativeEvent.pageY - touchStartY.current;
    if (!isSwipingHorizontally.current) {
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        isSwipingHorizontally.current = true;
        setSwiping(true);
      }
      return;
    }
  };

  const onTouchEnd = (e: GestureResponderEvent) => {
    if (isSwipingHorizontally.current) {
      const dx = e.nativeEvent.pageX - (touchStartX.current ?? e.nativeEvent.pageX);
      if (Math.abs(dx) > SWIPE_THRESHOLD) {
        if (dx < 0 && activeIndex < count - 1) handleTabChange(tabs[activeIndex + 1].id);
        else if (dx > 0 && activeIndex > 0) handleTabChange(tabs[activeIndex - 1].id);
      }
      setSwiping(false);
    }
    touchStartX.current = null;
    touchStartY.current = null;
    isSwipingHorizontally.current = false;
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        {tabs.map((tab, i) => {
          const active = activeTab === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => handleTabChange(tab.id)}
              style={[styles.tab, i === activeIndex && styles.tabActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <View
        style={[styles.pageArea, style]}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {children.map((child, i) => (
          <View key={tabs[i]?.id ?? i} style={[styles.panel, i === activeIndex || swiping ? styles.panelVisible : styles.panelHidden]}>
            {child}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'rgba(240,240,240,0.6)',
    borderRadius: 10,
    padding: 3,
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  tabActive: { backgroundColor: Colors.primary },
  tabText: { fontSize: 12, fontWeight: '600', color: Colors.mutedForeground },
  tabTextActive: { color: Colors.primaryForeground },
  pageArea: { flex: 1 },
  panel: { ...StyleSheet.absoluteFillObject },
  panelVisible: { display: 'flex' },
  panelHidden: { display: 'none' },
  // ScrollView panels should own their own scrolling.
});
