import { useNavigation } from "@react-navigation/native";
import axios from "axios";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/customer")
      .then((response) => {
        setLoans(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching customers:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#3f51b5" />
        <Text>Loading loan accounts...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* SEARCH SECTION */}
      <View style={styles.searchCard}>
        <Text style={styles.title}>Search Loan Account</Text>
        <Text style={styles.subtitle}>
          Find your loan account to make a payment
        </Text>
        <TextInput
          placeholder="Enter Account Number (e.g., ACC001)"
          style={styles.input}
        />
      </View>

      {/* LOAN CARDS */}
      <View style={styles.cardGrid}>
        {loans.map((loan) => (
          <View key={loan.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardIcon}>💳</Text>
              <Text style={styles.cardTitle}>
                {loan.account_number}
              </Text>
            </View>

            <Text style={styles.cardSubtitle}>Loan Account Details</Text>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <Text style={styles.label}>📅 Issue Date</Text>
              <Text style={styles.value}>{loan.issue_date}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>📊 Interest Rate</Text>
              <Text style={styles.value}>
                {loan.interest_rate}%
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>⏳ Tenure</Text>
              <Text style={styles.value}>
                {loan.tenure} months
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.emiRow}>
              <Text style={styles.emiLabel}>💲 EMI Due</Text>
              <Text style={styles.emi}>
                ₹{loan.emi_due}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              onPress={() =>
                navigation.navigate("Payment", { loan })
              }
            >
              <Text style={styles.buttonText}>Make Payment</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#eef4ff",
    padding: 16,
  },

  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  searchCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
  },

  subtitle: {
    color: "#6b7280",
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 12,
  },

  cardGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    width: "32%",
    marginBottom: 20,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  cardIcon: {
    fontSize: 20,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
  },

  cardSubtitle: {
    color: "#6b7280",
    marginVertical: 10,
  },

  divider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginVertical: 10,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },

  label: {
    color: "#374151",
  },

  value: {
    fontWeight: "600",
  },

  emiRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 12,
  },

  emiLabel: {
    fontSize: 16,
  },

  emi: {
    fontSize: 20,
    fontWeight: "700",
    color: "#16a34a",
  },

  button: {
    backgroundColor: "#3f51b5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

