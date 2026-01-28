import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API = "http://10.0.2.2:5000/api";

const Home = () => {
  const [email, setEmail] = useState("john.doe@example.com");
  const [password, setPassword] = useState("password123");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔁 auto login
  useEffect(() => {
    checkLogin();
  }, []);

  const checkLogin = async () => {
    const data = await AsyncStorage.getItem("user");
    if (data) {
      setUser(JSON.parse(data));
    }
  };

  // 🔐 backend login
  const login = async () => {
    try {
      setLoading(true);

      const response = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });

      const userData = response.data.data;

      await AsyncStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.log("Login failed", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  // 🚪 logout
  const logout = async () => {
    await AsyncStorage.removeItem("user");
    setUser(null);
  };

  // ✅ Logged-in view
  if (user) {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Welcome 👋</Text>
        <Text style={styles.text}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={styles.text}>{user.email}</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ✅ Login UI (E-commerce style)
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Welcome Back</Text>
      <Text style={styles.subHeading}>Login to continue shopping</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.loginBtn} onPress={login}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginText}>Login</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.forgot}>Forgot Password?</Text>
      </View>
    </View>
  );
};

export default Home;
