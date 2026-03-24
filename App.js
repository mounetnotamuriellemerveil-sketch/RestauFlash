import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput, useWindowDimensions, Alert } from 'react-native';

const Tab = createBottomTabNavigator();

// Simple icon component using text
const Icon = ({ name, color, size = 24 }) => {
  const icons = {
    home: '🏠',
    offers: '⚡',
    map: '📍',
    profile: '👤',
    restaurant: '🍽️'
  };
  return <Text style={{ fontSize: size, color }}>{icons[name] || '●'}</Text>;
};

// Home Screen - User view
function HomeScreen() {
  const [sampleOffers, setSampleOffers] = useState([]);

  useEffect(() => {
    const dishes = [
      { name: 'Koki', rest: 'Koki House (Yaoundé)' },
      { name: 'Ndolé', rest: 'Le Repère du Ndolé (Douala)' },
      { name: 'Eru', rest: 'Saveurs d\'Eru (Bamenda)' },
      { name: 'Achu', rest: 'Achu Palace (Bafoussam)' },
      { name: 'Poulet DG', rest: 'Le Balafon (Kribi)' },
      { name: 'Sanga', rest: 'Chez Maman Sanga (Yaoundé)' },
      { name: 'Water Fufu', rest: 'Mountain Club (Buea)' },
      { name: 'Poisson Braisé', rest: 'Délices de la Sanaga (Edea)' },
      { name: 'Mbongo Tchobi', rest: 'Saveurs Sawa (Douala)' },
      { name: 'Kondres', rest: 'Terre Bamiléké (Bafang)' },
      { name: 'Folere & Beignets', rest: 'Sahel Grill (Maroua)' }
    ];
    
    const numOffers = Math.floor(Math.random() * 4) + 5; // 5 to 8 offers
    const shuffled = dishes.sort(() => 0.5 - Math.random()).slice(0, numOffers);

    setSampleOffers(shuffled.map((dish, idx) => ({
      id: idx + 1,
      restaurant: dish.rest,
      deal: `${Math.floor(Math.random() * 4 + 2) * 10}% off ${dish.name}`,
      timeLeft: `${Math.floor(Math.random() * 50 + 10)} min`,
      distance: `${(Math.random() * 5).toFixed(1)} km`,
      claimed: false
    })));
  }, []);

  const handleClaim = (id) => {
    setSampleOffers(prev => prev.map(offer => 
      offer.id === id ? { ...offer, claimed: true } : offer
    ));
    if (typeof window !== 'undefined' && window.alert) {
      window.alert("Claim Accepted! Show this to the restaurant to get your deal.");
    } else {
      Alert.alert("Claim Accepted!", "Show this screen to the restaurant to get your deal.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>⚡ RestauFlash</Text>
          <Text style={styles.subtitle}>Flash deals near you</Text>
        </View>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
          {sampleOffers.map(offer => (
            <View key={offer.id} style={[styles.card, { flexGrow: 1, minWidth: 280, maxWidth: 600, flexBasis: '40%' }]}>
              <View style={styles.cardHeader}>
                <Text style={styles.restaurantName}>{offer.restaurant}</Text>
                <Text style={styles.timer}>⏱️ {offer.timeLeft}</Text>
              </View>
              <Text style={styles.deal}>{offer.deal}</Text>
              <Text style={styles.distance}>📍 {offer.distance}</Text>
              <TouchableOpacity 
                style={[styles.button, offer.claimed && { backgroundColor: '#4CAF50' }]}
                onPress={() => !offer.claimed && handleClaim(offer.id)}
              >
                <Text style={styles.buttonText}>{offer.claimed ? 'Claimed ✅' : 'Claim Deal'}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Offers Map View
function MapScreen({ navigation }) {
  const [selectedCity, setSelectedCity] = useState(null);

  const cities = [
    { id: 1, name: 'Yaoundé', top: '65%', left: '46%', restaurants: ['Koki House', 'La Fourchette', 'Chez Maman Sanga'] },
    { id: 2, name: 'Douala', top: '70%', left: '30%', restaurants: ['Le Repère du Ndolé', 'Maison H', 'Saveurs Sawa'] },
    { id: 3, name: 'Bamenda', top: '35%', left: '20%', restaurants: ['Saveurs d\'Eru', 'Dreamland'] },
    { id: 4, name: 'Bafoussam', top: '48%', left: '26%', restaurants: ['Achu Palace', 'Bistro M'] },
    { id: 5, name: 'Garoua', top: '15%', left: '55%', restaurants: ['Délices du Nord'] },
    { id: 6, name: 'Kribi', top: '80%', left: '25%', restaurants: ['Le Balafon', 'Plage Grill'] },
    { id: 7, name: 'Buea', top: '60%', left: '20%', restaurants: ['Mountain Club', 'Bongo Square Diner'] },
    { id: 8, name: 'Maroua', top: '5%', left: '60%', restaurants: ['Sahel Grill', 'Foyer Maroua'] },
    { id: 9, name: 'Ngaoundéré', top: '25%', left: '45%', restaurants: ['Relais de l\'Adamaoua'] },
    { id: 10, name: 'Ebolowa', top: '80%', left: '50%', restaurants: ['Saveurs du Sud'] }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📍 Carte Interactive</Text>
        <Text style={styles.subtitle}>Explorez les restaurants au Cameroun</Text>
      </View>
      <View style={{ flex: 1, backgroundColor: '#cbe7f2', margin: 15, borderRadius: 12, overflow: 'hidden', position: 'relative', borderWidth: 2, borderColor: '#a6d4e6' }}>
        <View style={{ position: 'absolute', top: '5%', bottom: '5%', left: '10%', right: '10%', backgroundColor: '#e2f4c9', borderRadius: 40, transform: [{ rotate: '-10deg' }] }}></View>
        <Text style={{ position: 'absolute', opacity: 0.15, fontSize: 180, top: '5%', left: '-5%' }}>🇨🇲</Text>
        {cities.map(city => (
          <TouchableOpacity
            key={city.id}
            style={{ position: 'absolute', top: city.top, left: city.left, alignItems: 'center' }}
            onPress={() => setSelectedCity(city)}
          >
            <Text style={{ fontSize: 26, textShadowColor: '#000', textShadowRadius: 2, textShadowOffset: {width: 1, height: 1} }}>📍</Text>
            <Text style={{ fontWeight: 'bold', backgroundColor: '#FF6B35', color: 'white', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6, fontSize: 11, overflow: 'hidden', marginTop: -5, elevation: 5 }}>{city.name}</Text>
          </TouchableOpacity>
        ))}
        {selectedCity && (
          <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, elevation: 15, shadowColor: '#000', shadowOffset: { width: 0, height: -5 }, shadowOpacity: 0.1 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 22, fontWeight: 'bold', color: '#FF6B35' }}>{selectedCity.name}</Text>
              <TouchableOpacity onPress={() => setSelectedCity(null)}>
                <Text style={{ fontSize: 18, color: '#999', padding: 5 }}>✖️</Text>
              </TouchableOpacity>
            </View>
            <Text style={{ marginTop: 15, fontWeight: 'bold', color: '#666' }}>Restaurants Flash:</Text>
            {selectedCity.restaurants.map((rest, idx) => (
              <Text key={idx} style={{ marginTop: 8, fontSize: 16 }}>🍽️ {rest}</Text>
            ))}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
              <Text style={styles.buttonText}>Voir les offres locales</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

// Restaurant Dashboard - Restaurant side
function RestaurantScreen() {
  const [activeOffers, setActiveOffers] = useState([]);
  const [stats, setStats] = useState({ orders: 0, revenue: 0, foodSaved: 0 });

  useEffect(() => {
    setActiveOffers([
      { id: 1, title: 'Spécial Poulet DG', discount: `${Math.floor(Math.random() * 4 + 2) * 10}%`, timeLeft: `${Math.floor(Math.random() * 4 + 1)} hours`, claimed: Math.floor(Math.random() * 30 + 5) },
      { id: 2, title: 'Happy Hour Sanga', discount: 'Buy 1 Get 1', timeLeft: `${Math.floor(Math.random() * 4 + 1)} hours`, claimed: Math.floor(Math.random() * 30 + 5) },
    ]);
    setStats({
      orders: Math.floor(Math.random() * 50 + 10),
      revenue: Math.floor(Math.random() * 100000 + 10000),
      foodSaved: (Math.random() * 15 + 2).toFixed(1)
    });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>🍽️ My Restaurant</Text>
          <TouchableOpacity 
            style={[styles.button, styles.createButton]}
            onPress={() => {
              if (typeof window !== 'undefined' && window.alert) {
                window.alert("Simulation: The Creation Form interface would securely map over this space.");
              } else {
                Alert.alert("Create Offer", "Simulation: The Creation Form would render here.");
              }
            }}
          >
            <Text style={styles.buttonText}>+ Create Flash Offer</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Active Offers</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
          {activeOffers.map(offer => (
            <View key={offer.id} style={[styles.card, { flexGrow: 1, minWidth: 280, maxWidth: 600, flexBasis: '40%' }]}>
              <Text style={styles.restaurantName}>{offer.title}</Text>
              <Text style={styles.deal}>{offer.discount}</Text>
              <View style={styles.statsRow}>
                <Text>⏱️ {offer.timeLeft}</Text>
                <Text>👥 {offer.claimed} claimed</Text>
              </View>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Today's Stats</Text>
        <View style={styles.statsCard}>
          <Text>📊 {stats.orders} orders today</Text>
          <Text>💸 {stats.revenue} FCFA revenue</Text>
          <Text>🍽️ {stats.foodSaved} kg food saved from waste</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Profile Screen
function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Urielle Merveille Mounet',
    email: 'mounetnotam.uriellemerveil@ictuniversity.edu.cm',
    town: 'Yaoundé',
    favoriteDish: 'Eru'
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>👤 Mon Profil</Text>
          <Text style={styles.subtitle}>Gérez vos préférences</Text>
        </View>

        <View style={styles.card}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <View style={{ width: 80, height: 80, borderRadius: 40, backgroundColor: '#FFD700', justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ fontSize: 40 }}>🧑🏾</Text>
            </View>
            <TouchableOpacity
              style={{ backgroundColor: isEditing ? '#4CAF50' : '#FF6B35', padding: 10, borderRadius: 8 }}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>{isEditing ? '💾 Sauvegarder' : '✏️ Éditer'}</Text>
            </TouchableOpacity>
          </View>

          <Text style={{ fontWeight: 'bold', color: '#666', marginTop: 10 }}>Nom Complet</Text>
          {isEditing ? (
            <TextInput style={{ borderBottomWidth: 1, borderColor: '#FF6B35', fontSize: 18, paddingVertical: 5 }} value={profile.name} onChangeText={(t) => setProfile({ ...profile, name: t })} />
          ) : (
            <Text style={{ fontSize: 18, paddingVertical: 5 }}>{profile.name}</Text>
          )}

          <Text style={{ fontWeight: 'bold', color: '#666', marginTop: 15 }}>Email</Text>
          {isEditing ? (
            <TextInput style={{ borderBottomWidth: 1, borderColor: '#FF6B35', fontSize: 18, paddingVertical: 5 }} value={profile.email} onChangeText={(t) => setProfile({ ...profile, email: t })} keyboardType="email-address" />
          ) : (
            <Text style={{ fontSize: 18, paddingVertical: 5 }}>{profile.email}</Text>
          )}

          <Text style={{ fontWeight: 'bold', color: '#666', marginTop: 15 }}>Ville Actuelle</Text>
          {isEditing ? (
            <TextInput style={{ borderBottomWidth: 1, borderColor: '#FF6B35', fontSize: 18, paddingVertical: 5 }} value={profile.town} onChangeText={(t) => setProfile({ ...profile, town: t })} />
          ) : (
            <Text style={{ fontSize: 18, paddingVertical: 5 }}>{profile.town}</Text>
          )}

          <Text style={{ fontWeight: 'bold', color: '#666', marginTop: 15 }}>Plat Préféré</Text>
          {isEditing ? (
            <TextInput style={{ borderBottomWidth: 1, borderColor: '#FF6B35', fontSize: 18, paddingVertical: 5 }} value={profile.favoriteDish} onChangeText={(t) => setProfile({ ...profile, favoriteDish: t })} />
          ) : (
            <Text style={{ fontSize: 18, paddingVertical: 5 }}>{profile.favoriteDish}</Text>
          )}
        </View>

        <Text style={styles.sectionTitle}>Statistiques Utilisateur</Text>
        <View style={styles.statsCard}>
          <Text style={{ fontSize: 16 }}>💸 15,000 FCFA d'économies cette semaine!</Text>
          <Text style={{ fontSize: 16, marginTop: 8 }}>🍽️ 12 plats locaux commandés</Text>
          <Text style={{ fontSize: 16, marginTop: 8 }}>🌍 3 villes Camerounaises explorées</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const isLargeScreen = width > 1024;

  return (
    <View style={{ flex: 1, backgroundColor: '#d1d8e0', alignItems: 'center' }}>
      <View style={{ flex: 1, width: isLargeScreen ? 1024 : '100%', maxWidth: '100%', backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width:0, height:0 }, shadowOpacity: 0.1, shadowRadius: 20, elevation: 5 }}>
        <NavigationContainer>
          <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            const icons = {
              Home: 'home',
              Offers: 'offers',
              Restaurant: 'restaurant',
              Profile: 'profile',
            };
            return <Icon name={icons[route.name]} color={color} size={size} />;
          },
          tabBarActiveTintColor: '#FF6B35',
          tabBarInactiveTintColor: '#999',
          headerShown: false,
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Offers" component={MapScreen} />
        <Tab.Screen name="Restaurant" component={RestaurantScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#FF6B35',
    padding: 20,
    paddingTop: 40,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 5,
  },
  card: {
    backgroundColor: 'white',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  timer: {
    color: '#FF6B35',
    fontWeight: 'bold',
  },
  deal: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginVertical: 10,
  },
  distance: {
    color: '#666',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#FF6B35',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  createButton: {
    marginTop: 15,
    backgroundColor: '#fff',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    margin: 15,
    marginBottom: 5,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  statsCard: {
    backgroundColor: 'white',
    margin: 15,
    padding: 15,
    borderRadius: 12,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
    marginBottom: 20,
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
  },
  smallText: {
    fontSize: 14,
    color: '#999',
    marginTop: 10,
  },
});
