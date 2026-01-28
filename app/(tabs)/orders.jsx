import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const API = "http://10.0.2.2:5000/api";

const OrdersPage = () => {
  const router = useRouter();

  const [orders, setOrders] = useState([]);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load token
  useEffect(() => {
    (async () => {
      try {
        const user = await AsyncStorage.getItem("user");
        if (!user) {
          setError("Please login to view orders");
          setLoading(false);
          return;
        }

        const parsed = JSON.parse(user);
        setToken(parsed.token);
      } catch {
        setError("Failed to read login data");
        setLoading(false);
      }
    })();
  }, []);

  // Fetch orders when token exists
  useEffect(() => {
    if (!token) return;

    (async () => {
      try {
        const res = await axios.get(
          `${API}/orders?page=1&limit=10`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("ORDERS RESPONSE:", res.data);

        setOrders(res.data.data.orders || []);
      } catch (err) {
        console.log("ORDER ERROR:", err.response?.data);
        setError(
          err.response?.data?.message ||
          "Failed to fetch orders"
        );
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  // Loading state
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.loader}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            You have not placed any orders yet
          </Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/orders/${item._id}`)}
          >
            <View style={styles.rowBetween}>
              <Text style={styles.orderId}>
                Order #{item._id.slice(-6)}
              </Text>

              <View
                style={[
                  styles.statusBadge,
                  styles[`status_${item.status}`],
                ]}
              >
                <Text style={styles.statusText}>
                  {item.status}
                </Text>
              </View>
            </View>

            <Text style={styles.text}>
              Products: {item.totalProducts}
            </Text>

            <Text style={styles.text}>
              Quantity: {item.totalQuantity}
            </Text>

            <View style={styles.rowBetween}>
              <Text style={styles.total}>
                ₹ {item.grandTotal.toFixed(2)}
              </Text>

              <Text style={styles.date}>
                {new Date(item.createdAt).toDateString()}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default OrdersPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 14,
    backgroundColor: "#f5f6fa",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 14,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    elevation: 3,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  orderId: {
    fontSize: 14,
    fontWeight: "700",
  },

  text: {
    marginTop: 6,
    fontSize: 13,
    color: "#555",
  },

  total: {
    fontSize: 16,
    fontWeight: "700",
    color: "#007AFF",
    marginTop: 10,
  },

  date: {
    fontSize: 12,
    color: "#777",
    marginTop: 10,
  },

  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#777",
  },

  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "capitalize",
    color: "#fff",
  },

  status_pending: { backgroundColor: "#f39c12" },
  status_confirmed: { backgroundColor: "#2980b9" },
  status_processing: { backgroundColor: "#8e44ad" },
  status_shipped: { backgroundColor: "#16a085" },
  status_delivered: { backgroundColor: "#27ae60" },
  status_cancelled: { backgroundColor: "#c0392b" },
});
