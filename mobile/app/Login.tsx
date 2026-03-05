import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator, Alert,
    ImageBackground,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text, TextInput, TouchableOpacity,
    View
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://10.137.142.122:8000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        Alert.alert("Succès", "Connexion réussie !");
        // IMPORTANT : On passe le token dans les paramètres de navigation
        router.replace({
            pathname: '/MyOrders',
            params: { userToken: data.token }
        }); 
      } else {
        Alert.alert("Échec", data.message || "Identifiants incorrects");
      }
    } catch (error) {
      Alert.alert("Erreur", "Impossible de contacter le serveur.");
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
      
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={30} color="#D4AF37" />
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.title}>Se connecter</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput 
              style={styles.input}
              placeholder="votre@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#9ca3af"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Mot de passe</Text>
            <TextInput 
              style={styles.input}
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor="#9ca3af"
            />
          </View>

          <TouchableOpacity style={styles.btnLogin} onPress={handleLogin} disabled={loading}>
            {loading ? <ActivityIndicator color="white" /> : <Text style={styles.btnText}>SE CONNECTER</Text>}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.btnRegister, { borderColor: '#D4AF37', borderWidth: 1, marginTop: 15 }]} 
            onPress={() => router.push('/Register')}
          >
            <Text style={[styles.btnText, { color: '#D4AF37' }]}>S'INSCRIRE</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1, resizeMode: 'cover' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.4)' },
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  backButton: { position: 'absolute', top: Platform.OS === 'ios' ? 60 : 40, left: 20, width: 50, height: 50, backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: 25, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#D4AF37', zIndex: 10 },
  card: { width: '100%', backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 25, padding: 30, elevation: 10 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 30, color: '#1a1a1a' },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#4b5563', marginBottom: 8, fontWeight: '700', textTransform: 'uppercase' },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 12, padding: 15, fontSize: 16, color: '#000' },
  btnLogin: { backgroundColor: '#D4AF37', padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  btnRegister: { padding: 18, borderRadius: 12, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
});