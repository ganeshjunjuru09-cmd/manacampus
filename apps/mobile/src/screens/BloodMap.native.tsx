// Native Android/iOS map for the Blood Donation screen.
// Moved verbatim from blood.tsx: react-native-maps with OpenStreetMap tiles,
// geotagged request markers colored by urgency, titles and descriptions.
import { StyleSheet } from 'react-native';
import MapView, { Marker, UrlTile } from 'react-native-maps';
import { Colors } from '@/colors';

export interface BloodMapRequest {
  id: string;
  title: string;
  blood_group: string | null;
  urgency: string | null;
  hospital: string | null;
  location: string | null;
  latitude: number | null;
  longitude: number | null;
}

const URGENCY_COLOR: Record<string, string> = {
  critical: Colors.critical,
  urgent: Colors.urgent,
  moderate: Colors.moderate,
};

function urgencyLabel(u: string | null): string {
  if (!u) return 'Moderate';
  return u.charAt(0).toUpperCase() + u.slice(1);
}

export function BloodMap({
  requests,
  initialRegion,
}: {
  requests: BloodMapRequest[];
  initialRegion: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
}) {
  return (
    <MapView style={styles.map} initialRegion={initialRegion} scrollEnabled zoomEnabled>
      <UrlTile
        urlTemplate="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        maximumZ={19}
      />
      {requests.map((r) => (
        <Marker
          key={r.id}
          coordinate={{ latitude: r.latitude!, longitude: r.longitude! }}
          title={`${r.blood_group ?? ''} · ${urgencyLabel(r.urgency)}`}
          description={[r.hospital, r.location].filter(Boolean).join(', ')}
          pinColor={URGENCY_COLOR[r.urgency ?? 'moderate'] ?? Colors.moderate}
        />
      ))}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { width: '100%', height: 220 },
});
