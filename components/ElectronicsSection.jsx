import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";

const API = "http://10.0.2.2:5000/api";
const FALLBACK =
  "https://cdn-icons-png.flaticon.com/512/869/869636.png";

const ElectronicsSection = () => {
  const [grouped, setGrouped] = useState({});
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const load = async () => {
      const res = await axios.get(`${API}/products?limit=100`);
      const products = res.data.data.products;

      const map = {};
      products.forEach((p) => {
        if (!map[p.category]) map[p.category] = [];
        if (map[p.category].length < 2) map[p.category].push(p);
      });

      setGrouped(map);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return <ActivityIndicator style={{ marginTop: 20 }} />;
  }

  return (
    <View style={styles.wrapper}>
      {Object.keys(grouped).map((cat) => (
        <View key={cat} style={styles.section}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Text>
            <Text style={styles.seeAll}>See All</Text>
          </View>

          <View style={styles.row}>
            {grouped[cat].map((item) => (
              <TouchableOpacity key={item._id} style={styles.card}>
                <Image
                  source={{
                    uri:
                      item.thumbnail ||
                      item.images?.[0] ||
                      FALLBACK,
                  }}
                  style={styles.image}
                />

                <Text numberOfLines={2} style={styles.name}>
                  {item.title}
                </Text>

                <Text style={styles.price}>₹{item.price}</Text>

                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={13} color="#facc15" />
                  <Text style={styles.rating}>{item.rating}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

export default ElectronicsSection;

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 24,
  },

  section: {
    marginBottom: 30,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },

  seeAll: {
    fontSize: 13,
    fontWeight: "600",
    color: "#ef4444",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 12,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 120,
    resizeMode: "contain",
    borderRadius: 14,
    marginBottom: 8,
  },

  name: {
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
