import React, { useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import MapView, { Callout, Marker, PROVIDER_GOOGLE } from 'react-native-maps';

const MapScreen = () => {
  const mapRef = useRef<MapView>(null);

  // Initial region (Tripoli, Libya for example)
  const initialRegion = {
    latitude: 32.8872,
    longitude: 13.1913,
    latitudeDelta: 0.05, // Zoom level
    longitudeDelta: 0.05,
  };

  const goToLocation = () => {
    // Programmatically move the map
    mapRef.current?.animateToRegion({
      latitude: 32.875,
      longitude: 13.185,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE} // Forces Google Maps instead of Apple Maps
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {/* Custom Marker */}
        <Marker
          coordinate={{ latitude: 32.8872, longitude: 13.1913 }}
          title="Biznas HQ"
          description="Main Office"
          pinColor="#1E293B"
        >
          {/* Custom Callout (Tooltip) */}
          <Callout>
            <View style={styles.callout}>
              <Text style={{ fontWeight: 'bold' }}>Biznas Libya</Text>
              <Text>Innovation Center</Text>
            </View>
          </Callout>
        </Marker>
      </MapView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.button} onPress={goToLocation}>
        <Text style={styles.buttonText}>Re-Center</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  callout: {
    padding: 10,
    minWidth: 120,
  },
  button: {
    backgroundColor: '#1E293B',
    padding: 15,
    borderRadius: 30,
    marginBottom: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MapScreen;