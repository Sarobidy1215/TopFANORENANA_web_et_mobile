import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image_url: string;
  quantity: number;
}

interface CartItem extends Product {
  qty: number;
}

const COLORS = {
  navy: '#1e3a5a',
  gold: '#D4AF37',
  white: '#FFFFFF',
  bgGray: '#f8fafc',
  textGray: '#64748b',
  blueAction: '#2563eb'
};

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const sliderImages = [
    { id: '1', url: 'http://10.137.142.122:8000/storage/Image/1.jpg' },
    { id: '2', url: 'http://10.137.142.122:8000/storage/Image/2.jpg' },
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://10.137.142.122:8000/api/products');
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error("Erreur fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? {...item, qty: item.qty + 1} : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.qty), 0);

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productCard}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: item.image_url }} style={styles.productImage} resizeMode="contain" />
        {item.quantity <= 0 && (
          <View style={styles.outOfStockBadge}>
            <Text style={styles.outOfStockText}>ÉPUISÉ</Text>
          </View>
        )}
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.productDesc} numberOfLines={2}>{item.description}</Text>
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.priceLabel}>Prix</Text>
            <Text style={styles.productPrice}>{new Intl.NumberFormat('fr-FR').format(item.price)} Ar</Text>
          </View>
          <TouchableOpacity 
            style={[styles.cartButton, item.quantity <= 0 && { opacity: 0.3 }]}
            onPress={() => addToCart(item)}
            disabled={item.quantity <= 0}
          >
            <Ionicons name="cart" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  if (loading) return <ActivityIndicator size="large" color={COLORS.navy} style={{flex:1}} />;

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER CORRIGÉ */}
      <View style={styles.header}>
        <Image 
          source={{ uri: 'http://10.137.142.122:8000/storage/Image/logo.jpg' }} 
          style={styles.logo}
          resizeMode="contain"
        />
        
        {/* Conteneur pour grouper les boutons à droite */}
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.registerBtnHeader} 
            onPress={() => router.push('/Register')}
          >
            <Text style={styles.registerBtnText}>S'INSCRIRE</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.iconBtn} 
            onPress={() => router.push('/Login')}
          >
            <Ionicons name="person-outline" size={24} color={COLORS.gold} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.iconBtn} 
            onPress={() => setIsCartOpen(true)}
          >
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cart.length}</Text>
            </View>
            <Ionicons name="cart-outline" size={26} color={COLORS.gold} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderProduct}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.searchContainer}>
              <View style={styles.searchBar}>
                <TextInput placeholder="Rechercher un produit..." style={styles.searchInput} placeholderTextColor={COLORS.textGray} />
                <Ionicons name="search" size={20} color={COLORS.textGray} />
              </View>
            </View>
            <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} style={styles.slider}>
              {sliderImages.map(img => (
                <Image key={img.id} source={{ uri: img.url }} style={styles.sliderImage} />
              ))}
            </ScrollView>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Nos Articles</Text>
              <View style={styles.line} />
            </View>
          </>
        }
      />

      <Modal visible={isCartOpen} animationType="fade" transparent={true} onRequestClose={() => setIsCartOpen(false)}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={styles.dismissArea} activeOpacity={1} onPress={() => setIsCartOpen(false)} />
          <View style={styles.cartDrawer}>
            <View style={styles.cartHeader}>
              <Text style={styles.cartTitle}>Mon Panier</Text>
              <TouchableOpacity onPress={() => setIsCartOpen(false)}>
                <Ionicons name="close" size={28} color={COLORS.textGray} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.cartItemsList}>
              {cart.map((item, index) => (
                <View key={index} style={styles.cartItem}>
                  <Image source={{ uri: item.image_url }} style={styles.cartItemImg} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.cartItemName}>{item.name}</Text>
                    <Text style={styles.cartItemPrice}>{new Intl.NumberFormat('fr-FR').format(item.price)} Ar</Text>
                  </View>
                  <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                    <Ionicons name="trash-outline" size={18} color="red" />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
            <View style={styles.cartFooter}>
              <Text style={styles.totalValue}>{new Intl.NumberFormat('fr-FR').format(cartTotal)} Ar</Text>
              <TouchableOpacity style={styles.confirmButton} onPress={() => { setIsCartOpen(false); router.push('/Login'); }}>
                <Text style={styles.confirmButtonText}>Confirmer la commande</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgGray },
  header: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 15,
    paddingTop: 50,
    paddingBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10, // Assure que le header est au premier plan
  },
  logo: { width: 100, height: 40 },
  headerIcons: { 
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1 // Prend l'espace disponible pour pousser le logo à gauche
  },
  registerBtnHeader: { 
    borderWidth: 1, 
    borderColor: COLORS.gold, 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 4,
    marginRight: 10 
  },
  registerBtnText: { color: COLORS.gold, fontSize: 10, fontWeight: 'bold' },
  iconBtn: { padding: 5, marginLeft: 5 },
  badge: {
    position: 'absolute', top: 0, right: 0,
    backgroundColor: 'red', borderRadius: 9,
    width: 18, height: 18, justifyContent: 'center', alignItems: 'center', zIndex: 1
  },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  searchContainer: { padding: 15, backgroundColor: COLORS.white },
  searchBar: {
    flexDirection: 'row', backgroundColor: '#f1f5f9',
    borderRadius: 8, paddingHorizontal: 15, height: 45, alignItems: 'center'
  },
  searchInput: { flex: 1, fontSize: 14, color: '#000' },
  slider: { height: 180, marginVertical: 10 },
  sliderImage: { width: width - 30, height: 180, marginHorizontal: 15, borderRadius: 15 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginVertical: 20 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#334155', marginRight: 10 },
  line: { flex: 1, height: 2, backgroundColor: '#e2e8f0', borderRadius: 2 },
  listContent: { paddingHorizontal: 10, paddingBottom: 20 },
  productCard: {
    backgroundColor: COLORS.white,
    width: (width / 2) - 20,
    margin: 5,
    borderRadius: 20,
    padding: 12,
    elevation: 3,
  },
  imageContainer: {
    height: 120, backgroundColor: '#f8fafc',
    borderRadius: 15, justifyContent: 'center', alignItems: 'center',
    marginBottom: 10, overflow: 'hidden'
  },
  productImage: { width: '90%', height: '90%' },
  outOfStockBadge: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.6)',
    justifyContent: 'center', alignItems: 'center'
  },
  outOfStockText: { backgroundColor: '#334155', color: 'white', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, fontSize: 10, fontWeight: 'bold' },
  productInfo: { marginTop: 5 },
  productName: { fontWeight: 'bold', color: COLORS.navy, fontSize: 14 },
  productDesc: { color: COLORS.textGray, fontSize: 11, marginVertical: 4, height: 30 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 8 },
  priceLabel: { fontSize: 10, color: '#94a3b8', fontWeight: 'bold' },
  productPrice: { color: COLORS.blueAction, fontWeight: 'bold', fontSize: 14 },
  cartButton: { backgroundColor: '#0f172a', width: 35, height: 35, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', flexDirection: 'row' },
  dismissArea: { flex: 1 },
  cartDrawer: { width: width * 0.8, backgroundColor: 'white', height: '100%', padding: 20 },
  cartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#eee', paddingBottom: 15, marginBottom: 15 },
  cartTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.navy },
  cartItemsList: { flex: 1 },
  cartItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: '#f8fafc', padding: 10, borderRadius: 12 },
  cartItemImg: { width: 50, height: 50, borderRadius: 8, marginRight: 10 },
  cartItemName: { fontSize: 13, fontWeight: 'bold', color: '#334155' },
  cartItemPrice: { color: COLORS.blueAction, fontWeight: 'bold', fontSize: 12 },
  emptyText: { textAlign: 'center', color: COLORS.textGray, marginTop: 50 },
  cartFooter: { borderTopWidth: 1, borderTopColor: '#eee', paddingTop: 15 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { color: COLORS.textGray, fontSize: 14 },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: COLORS.navy },
  confirmButton: { backgroundColor: COLORS.blueAction, padding: 15, borderRadius: 12, alignItems: 'center' },
  confirmButtonText: { color: 'white', fontWeight: 'bold', fontSize: 15 }
});