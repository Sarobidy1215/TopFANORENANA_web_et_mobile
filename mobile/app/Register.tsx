import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ImageBackground,
    SafeAreaView, ScrollView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';

export default function RegisterScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [form, setForm] = useState({
    name: '',
    first_name: '',
    address: '',
    phone_number: '',
    email: '',
    password: '',
    password_confirmation: ''
  });

  const handleRegister = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://10.137.142.122:8000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (response.ok) {
        Alert.alert("Succès", "Compte créé ! Veuillez vous connecter.");
        router.push('/login');
      } else {
        Alert.alert("Erreur", JSON.stringify(data.errors));
      }
    } catch (error) {
      Alert.alert("Erreur", "Connexion au serveur impossible.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground 
      source={{ uri: 'http://10.137.142.122:8000/storage/Image/fond.jpg' }} 
      style={styles.background}
    >
      <View style={styles.overlay} />
      <SafeAreaView style={{ flex: 1 }}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={30} color="#D4AF37" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.card}>
            <Text style={styles.title}>Créer un compte</Text>

            {[ 
              { label: 'Nom', key: 'name' },
              { label: 'Prénom', key: 'first_name' },
              { label: 'Adresse', key: 'address' },
              { label: 'N° Téléphone', key: 'phone_number' },
              { label: 'Email', key: 'email' }
            ].map((item) => (
              <View key={item.key} style={styles.inputGroup}>
                <Text style={styles.label}>{item.label}</Text>
                <TextInput 
                  style={styles.input}
                  value={(form as any)[item.key]}
                  onChangeText={(val) => setForm({...form, [item.key]: val})}
                />
              </View>
            ))}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Mot de passe</Text>
              <TextInput 
                style={styles.input}
                secureTextEntry
                onChangeText={(val) => setForm({...form, password: val})}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirmer mot de passe</Text>
              <TextInput 
                style={styles.input}
                secureTextEntry
                onChangeText={(val) => setForm({...form, password_confirmation: val})}
              />
            </View>

            <TouchableOpacity style={styles.btnSubmit} onPress={handleRegister} disabled={loading}>
              {loading ? <ActivityIndicator color="white" /> : <Text style={styles.btnText}>S'INSCRIRE</Text>}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.2)' },
  scrollContainer: { padding: 20, paddingTop: 100 },
  backButton: { position: 'absolute', top: 50, left: 20, zIndex: 10, width: 50, height: 50, backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: 25, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#D4AF37' },
  card: { backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 20, padding: 25, elevation: 5 },
  title: { fontSize: 24, fontBold: 'bold', textAlign: 'center', marginBottom: 20 },
  inputGroup: { marginBottom: 12 },
  label: { fontSize: 13, color: '#4b5563', marginBottom: 4, fontWeight: '600' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 10 },
  btnSubmit: { backgroundColor: '#D4AF37', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});