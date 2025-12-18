import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PaymentScreen({ route, navigation }) {
  const { loan } = route.params;

  const [amount, setAmount] = useState(
    loan.emi_due.toString()
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Make Payment</Text>
      <Text style={styles.subtitle}>
        Enter payment details for your loan account
      </Text>

      {/* Account Number */}
      <Text style={styles.label}>Account Number</Text>
      <View style={styles.readOnlyBox}>
        <Text style={styles.readOnlyText}>
          {loan.account_number}
        </Text>
      </View>

      {/* Amount */}
      <Text style={styles.label}>Payment Amount (₹)</Text>
      <TextInput
        style={styles.input}
        value={amount}
        keyboardType="numeric"
        onChangeText={setAmount}
      />

      <Text style={styles.emiDue}>
        EMI Due: ₹{loan.emi_due}
      </Text>

      {/* Loan Summary */}
      <View style={styles.summaryBox}>
        <Text style={styles.summaryTitle}>Loan Summary</Text>
        <Text>Interest Rate: {loan.interest_rate}%</Text>
        <Text>Tenure: {loan.tenure} months</Text>
        <Text>Issue Date: {loan.issue_date}</Text>
      </View>

      {/* Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={() =>
            navigation.navigate("PaymentSuccess", {
              loan,
              amount,
            })
          }
        >
          <Text style={styles.submitText}>Submit Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------- STYLES ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eef4ff",
    padding: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4,
  },

  subtitle: {
    color: "#6b7280",
    marginBottom: 20,
  },

  label: {
    fontWeight: "600",
    marginTop: 16,
    marginBottom: 6,
  },

  readOnlyBox: {
    backgroundColor: "#f3f4f6",
    padding: 14,
    borderRadius: 10,
  },

  readOnlyText: {
    fontSize: 16,
    fontWeight: "600",
  },

  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 14,
  },

  emiDue: {
    marginTop: 6,
    color: "#374151",
  },

  summaryBox: {
    backgroundColor: "#eef2ff",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },

  summaryTitle: {
    fontWeight: "700",
    marginBottom: 8,
    color: "#1e3a8a",
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 30,
  },

  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  cancelText: {
    fontWeight: "600",
  },

  submitButton: {
    flex: 1,
    backgroundColor: "#3f51b5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  submitText: {
    color: "#fff",
    fontWeight: "600",
  },
});


