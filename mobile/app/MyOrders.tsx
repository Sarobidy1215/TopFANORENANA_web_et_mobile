import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList, Image,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function MyOrdersScreen() {
  const router = useRouter();
  const { userToken } = useLocalSearchParams(); 
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://10.137.142.122:8000/api/user/orders', {
        headers: { 
            'Accept': 'application/json',
            'Authorization': `Bearer ${userToken}` 
        }
      });
      const data = await response.json();
      setCommandes(data);
    } catch (error) {
      console.error("Erreur:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userToken) {
        fetchOrders();
        const interval = setInterval(fetchOrders, 10000);
        return () => clearInterval(interval);
    } else {
        router.replace('/Login');
    }
  }, [userToken]);

  const handleLogout = () => {
    Alert.alert("Déconnexion", "Voulez-vous vraiment vous déconnecter ?", [
      { text: "Annuler", style: "cancel" },
      { text: "Oui", onPress: () => router.replace('/Login') }
    ]);
  };

  const formatPrice = (price) => new Intl.NumberFormat('fr-FR').format(price) + " Ar";
  
  const getStatusStyle = (status) => {
    switch (status) {
      case 'en_attente': return { bg: '#FEF9C3', text: '#854D0E', label: 'En attente' };
      case 'en_cours': return { bg: '#DBEAFE', text: '#1E40AF', label: 'En cours' };
      case 'livree': return { bg: '#DCFCE7', text: '#166534', label: 'Livrée' };
      case 'annulee': return { bg: '#FEE2E2', text: '#991B1B', label: 'Annulée' };
      default: return { bg: '#F3F4F6', text: '#374151', label: status };
    }
  };

  const renderOrderItem = ({ item }) => {
    const status = getStatusStyle(item.status);
    return (
      <View style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderId}>Commande n° {item.id}</Text>
            <Text style={styles.orderDate}>{new Date(item.created_at).toLocaleDateString()}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusText, { color: status.text }]}>{status.label}</Text>
          </View>
        </View>

        {item.lignes?.map((ligne) => (
          <View key={ligne.id} style={styles.productRow}>
            <Image 
              source={{ uri: ligne.product?.image_url || 'https://placehold.co/100' }} 
              style={styles.productImage} 
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{ligne.product?.name}</Text>
              <Text style={styles.productQty}>Qté : {ligne.quantity}</Text>
            </View>
            <Text style={styles.productPrice}>{formatPrice(ligne.unit_price * ligne.quantity)}</Text>
          </View>
        ))}
        <Text style={styles.totalText}>Total : {formatPrice(item.total)}</Text>
      </View>
    );
  };

  return (
    <View style={styles.outerContainer}>
      {/* Barre d'état forcée en bleu */}
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      {/* Conteneur du haut avec marge de sécurité manuelle */}
      <View style={styles.safeHeaderBackground}>
        <SafeAreaView>
          <View style={styles.topBanner}>
            <Image 
              source={{ uri: 'http://10.137.142.122:8000/storage/Image/logo.png' }} 
              style={styles.logo}
              resizeMode="contain"
            />
            <View style={styles.searchBar}>
              <TextInput placeholder="Rechercher..." style={styles.searchInput} placeholderTextColor="#999" />
              <Ionicons name="search" size={18} color="#666" />
            </View>
            <View style={styles.headerIcons}>
               <Ionicons name="person-outline" size={22} color="#D4AF37" />
               <View>
                  <Ionicons name="cart-outline" size={22} color="#D4AF37" />
                  <View style={styles.cartBadge}><Text style={styles.cartBadgeText}>0</Text></View>
               </View>
            </View>
          </View>
        </SafeAreaView>
      </View>

      {/* Contenu principal */}
      <View style={styles.mainBody}>
        <View style={styles.subHeader}>
          <Text style={styles.pageTitle}>Mes commandes</Text>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutBtnText}>Déconnexion</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#D4AF37" style={{ marginTop: 50 }} />
        ) : (
          <FlatList
            data={commandes}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderOrderItem}
            contentContainerStyle={styles.listContainer}
            ListEmptyComponent={<Text style={styles.emptyText}>Aucune commande.</Text>}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  // On force une marge haute importante pour Android pour descendre sous la batterie
  safeHeaderBackground: {
    backgroundColor: '#2c3e50',
    paddingTop: Platform.OS === 'android' ? 40 : 0, // 40 pixels de marge manuelle
    paddingBottom: 5,
  },
  topBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    height: 50, // Hauteur fixe pour le bandeau bleu
  },
  logo: { width: 50, height: 40 },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    height: 35,
    borderRadius: 8,
    marginHorizontal: 10,
    paddingHorizontal: 10,
  },
  searchInput: { flex: 1, fontSize: 12, color: '#000' },
  headerIcons: { flexDirection: 'row', gap: 15 },
  cartBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 14,
    height: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },

  mainBody: {
    flex: 1,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  pageTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  logoutBtn: { backgroundColor: '#e74c3c', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 5 },
  logoutBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },

  listContainer: { padding: 15 },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    elevation: 3,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  orderId: { fontWeight: 'bold', fontSize: 14 },
  orderDate: { color: '#999', fontSize: 11 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 10, fontWeight: 'bold' },
  productRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  productImage: { width: 45, height: 45, borderRadius: 8, marginRight: 10 },
  productInfo: { flex: 1 },
  productName: { fontSize: 13, fontWeight: '500' },
  productQty: { fontSize: 11, color: '#777' },
  productPrice: { fontWeight: 'bold', fontSize: 13 },
  totalText: { textAlign: 'right', marginTop: 10, fontWeight: 'bold', fontSize: 16, color: '#2c3e50' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#999' }
});