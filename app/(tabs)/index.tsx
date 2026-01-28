import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  TextInput,
  ActivityIndicator,
  Image,
  ScrollView,
} from "react-native";
import { useEffect, useState, useContext } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import ElectronicsSection from "../../components/ElectronicsSection";
import { CategoryContext } from "../context/Category";

const API = "http://10.0.2.2:5000/api";

const Index = () => {
  const router = useRouter();

  const { categories, loading: categoryLoading } =
    useContext(CategoryContext);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  /* Load user */
  useEffect(() => {
    AsyncStorage.getItem("user").then((u) => {
      if (u) setUser(JSON.parse(u));
    });
  }, []);

  /* Login */
  const login = async () => {
    try {
      setLoading(true);

      const res = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });

      await AsyncStorage.setItem(
        "user",
        JSON.stringify(res.data.data)
      );

      setUser(res.data.data);
    } catch {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  /* Logout */
  const logout = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);
  };


  const getToken = async () => {
  const user = await AsyncStorage.getItem("user");
  if (!user) return null;
   console.log(user)
  return JSON.parse(user).token;
 
};


useEffect(() => {
  getToken()
},[])


  const handleCategory = (id) => {
    router.push(`/category/${id}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {user ? (
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* HEADER */}
          <View style={styles.topHeader}>
            <Text style={styles.headerTitle}>Home</Text>
            <View style={styles.headerIcons}>
              <Ionicons name="search-outline" size={22} />
              <Ionicons name="heart-outline" size={22} />
            </View>
          </View>

          {/* BANNER */}
          <Image
            source={{
              uri: "https://www.shutterstock.com/image-vector/super-sale-header-banner-design-260nw-1663164736.jpg",
            }}
            style={styles.banner}
          />

          {/* CATEGORIES */}
          <Text style={styles.sectionTitle}>Categories</Text>

          {categoryLoading ? (
            <ActivityIndicator />
          ) : (
            <View style={styles.categoryGrid}>
              {categories.map((c) => (
                <TouchableOpacity
                  key={c.id}
                  style={styles.categoryCard}
                  onPress={() => handleCategory(c.name)}
                  activeOpacity={0.8}
                >
                  <Image
                    source={{ uri: c.image }}
                    style={styles.categoryIcon}
                  />
                  <Text style={styles.categoryText}>
                    {c.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* PRODUCTS */}
          <ElectronicsSection />

          {/* LOGOUT */}
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={logout}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        /* LOGIN */
        <View style={styles.card}>
          <Text style={styles.heading}>Welcome Back</Text>

          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />

          <TextInput
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.loginBtn}
            onPress={login}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginText}>Login</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Index;



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    paddingHorizontal: 16,
  },

  topHeader: {
    height: 58,
    backgroundColor: "#ffe4ec",
    borderRadius: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  headerIcons: {
    flexDirection: "row",
    gap: 16,
  },

  banner: {
    width: "100%",
    height: 170,
    borderRadius: 18,
    marginBottom: 22,
    resizeMode: "cover",
    backgroundColor: "#e5e7eb",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  categoryCard: {
    width: "23%",
    backgroundColor: "#fff",
    borderRadius: 16,
    alignItems: "center",
    paddingVertical: 14,
    marginBottom: 18,
    elevation: 3,
  },

  categoryIcon: {
    width: 46,
    height: 46,
    marginBottom: 6,
  },

  categoryText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 26,
    marginTop: 90,
  },

  heading: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 16,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },

  loginBtn: {
    height: 50,
    backgroundColor: "#ff4d67",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  logoutBtn: {
    height: 48,
    borderWidth: 1.5,
    borderColor: "#ef4444",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 28,
  },

  logoutText: {
    color: "#ef4444",
    fontWeight: "700",
  },
});
