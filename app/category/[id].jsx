import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import { useLocalSearchParams, useRouter } from "expo-router";

const API = "http://10.0.2.2:5000/api";

const ProductsByCategory = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, [id]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        `${API}/products/category/${id}?page=1&limit=10`
      );
      setProducts(res.data.data.products);
    } catch (error) {
      console.log("Product fetch failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <Text style={styles.title}>{id?.toUpperCase()}</Text>

      {/* Product List */}
      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image
              source={{ uri: item.thumbnail }}
              style={styles.image}
            />
            <Text numberOfLines={1} style={styles.name}>
              {item.title}
            </Text>
            <Text style={styles.price}>₹ {item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default ProductsByCategory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
    backgroundColor: "#f5f6fa",
  },

  header: {
    marginBottom: 10,
  },

  backText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#007AFF",
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 14,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    marginBottom: 16,
    padding: 10,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },

  name: {
    fontSize: 14,
    fontWeight: "600",
  },

  price: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "700",
    color: "#ff4d67",
  },
});
