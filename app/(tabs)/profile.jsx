import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const API = "http://10.0.2.2:5000/api";

const FALLBACK_IMAGE =
  "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const ProfileScreen = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const user = await AsyncStorage.getItem("user");
      if (!user) throw new Error("No user");

      const token = JSON.parse(user).token;

      const res = await axios.get(`${API}/users/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile(res.data.data);
    } catch (error) {
      console.log("PROFILE ERROR:", error.response?.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#ff4d67" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.loader}>
        <Text>Please login to view profile</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <Ionicons
            name="arrow-back"
            size={24}
            onPress={() => router.back()}
          />
          <Text style={styles.headerTitle}>Profile</Text>
          <View />
        </View>

        {/* PROFILE CARD */}
        <View style={styles.profileCard}>
          <Image
            source={{
              uri:
                !imgError && profile.image
                  ? profile.image
                  : FALLBACK_IMAGE,
            }}
            onError={() => setImgError(true)}
            style={styles.avatar}
          />

          <Text style={styles.name}>
            {profile.firstName} {profile.lastName}
          </Text>

          <Text style={styles.email}>{profile.email}</Text>

          <Text style={styles.role}>
            {profile.role.toUpperCase()}
          </Text>
        </View>

        {/* INFO */}
        <View style={styles.infoCard}>
          <InfoRow icon="call-outline" text={profile.phone || "N/A"} />
          <InfoRow
            icon="location-outline"
            text={`${profile.address.address}, ${profile.address.city}, ${profile.address.state}`}
          />
          <InfoRow
            icon="calendar-outline"
            text={`Joined ${new Date(
              profile.createdAt
            ).toDateString()}`}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const InfoRow = ({ icon, text }) => (
  <View style={styles.row}>
    <Ionicons name={icon} size={18} color="#6b7280" />
    <Text style={styles.rowText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    paddingVertical: 26,
    marginHorizontal: 16,
    marginBottom: 18,
    elevation: 3,
  },

  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    marginBottom: 12,
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
  },

  email: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
  },

  role: {
    marginTop: 6,
    fontSize: 12,
    color: "#ff4d67",
    fontWeight: "700",
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginHorizontal: 16,
    padding: 16,
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  rowText: {
    marginLeft: 10,
    fontSize: 14,
    color: "#374151",
  },
});
