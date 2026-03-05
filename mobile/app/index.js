import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Remplace par l'IP de ton ordinateur (ex: 192.168.1.50) si tu testes sur un vrai téléphone
  // localhost ne fonctionne pas sur un émulateur Android/iOS pour pointer vers le serveur
  const API_URL = 'http://10.0.2.2:8000/api/products'; 

  useEffect(() => {
    fetch(API_URL, {
      headers: {
        'Accept': 'application/json', // C'est CA qui déclenche le wantsJson() de Laravel
      }
    })
      .then((response) => response.json())
      .then((json) => setProducts(json.products))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quincaillerie - Vitrine</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {/* Laravel nous envoie maintenant l'URL complète dans image_url */}
            <Image 
              source={{ uri: item.image_url }} 
              style={styles.image} 
            />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price} Ar</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f5f5f5' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  card: { backgroundColor: '#fff', borderRadius: 10, marginBottom: 15, overflow: 'hidden', elevation: 3 },
  image: { width: '100%', height: 150, resizeMode: 'cover' },
  info: { padding: 10 },
  name: { fontSize: 16, fontWeight: 'bold' },
  price: { color: '#2563eb', fontWeight: 'bold', marginTop: 5 }
});

export default ProductList;