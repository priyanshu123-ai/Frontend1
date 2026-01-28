import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const API = "http://10.0.2.2:5000/api";
const FALLBACK =
  "https://cdn-icons-png.flaticon.com/512/869/869636.png";

const ProductDetail = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${API}/products/${id}`);
        setProduct(res.data.data);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#ff4d67" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.loader}>
        <Text>Product not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Product Details</Text>
          <Ionicons name="heart-outline" size={22} />
        </View>

        <Image
          source={{
            uri:
              product.thumbnail && product.thumbnail.length > 0
                ? product.thumbnail
                : product.images?.[0] || FALLBACK,
          }}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" size={16} color="#facc15" />
            <Text style={styles.rating}>{product.rating}</Text>
            <Text style={styles.stock}>
              {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </Text>
          </View>

          <Text style={styles.price}>₹{product.price}</Text>

          <Text style={styles.desc}>{product.description}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.info}>Brand: {product.brand}</Text>
            <Text style={styles.info}>
              Category: {product.category}
            </Text>
            <Text style={styles.info}>
              Warranty: {product.warrantyInformation}
            </Text>
            <Text style={styles.info}>
              Shipping: {product.shippingInformation}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.cartBtn}>
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProductDetail;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  image: {
    width: "100%",
    height: 260,
    resizeMode: "contain",
    backgroundColor: "#f9fafb",
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  rating: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: "600",
  },

  stock: {
    marginLeft: 12,
    fontSize: 13,
    color: "#16a34a",
    fontWeight: "600",
  },

  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ef4444",
    marginVertical: 8,
  },

  desc: {
    fontSize: 14,
    color: "#4b5563",
    lineHeight: 20,
    marginBottom: 14,
  },

  infoBox: {
    backgroundColor: "#f9fafb",
    borderRadius: 12,
    padding: 12,
  },

  info: {
    fontSize: 13,
    color: "#374151",
    marginBottom: 6,
  },

  footer: {
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
  },

  cartBtn: {
    height: 52,
    backgroundColor: "#ff4d67",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  cartText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
});
