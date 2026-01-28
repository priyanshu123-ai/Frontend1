import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const API = "http://10.0.2.2:5000/api";
const FALLBACK =
  "https://cdn-icons-png.flaticon.com/512/869/869636.png";

const ProductScreen = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get(`${API}/products?limit=20`);
      setProducts(res.data.data.products);
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const openProduct = (id) => {
    router.push(`/product/${id}`);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => openProduct(item._id)}
      activeOpacity={0.85}
    >
      <Image
        source={{
          uri:
            item.thumbnail && item.thumbnail.length > 0
              ? item.thumbnail
              : item.images?.[0] || FALLBACK,
        }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={styles.price}>₹{item.price}</Text>

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={13} color="#facc15" />
          <Text style={styles.rating}>{item.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#ff4d67" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>Product Page</Text>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default ProductScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#f5f6fa",
  },

  text:{
    fontSize:25,
    fontWeight:"bold",
    marginBottom:10

  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 140,
    resizeMode: "contain",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: "#f9fafb",
  },

  info: {
    padding: 10,
  },

  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 4,
  },

  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#ef4444",
    marginBottom: 4,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  rating: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },
});
