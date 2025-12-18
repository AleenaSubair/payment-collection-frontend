import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PaymentSuccessScreen({ route, navigation }) {
  const { loan, amount } = route.params;

  const transactionId = Math.random()
    .toString(36)
    .substring(2, 10)
    .toUpperCase();

  const paymentDate = new Date().toLocaleString();

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.successTitle}>Payment Successful!</Text>
      <Text style={styles.subtitle}>
        Your payment has been processed successfully
      </Text>

      {/* DETAILS CARD */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}> Transaction ID</Text>
          <Text style={styles.value}>{transactionId}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}> Account Number</Text>
          <Text style={styles.value}>{loan.id}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}> Amount Paid</Text>
          <Text style={styles.amount}>${amount}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}> Payment Date</Text>
          <Text style={styles.value}>{paymentDate}</Text>
        </View>
      </View>

      {/* NOTE */}
      <View style={styles.noteBox}>
        <Text style={styles.noteText}>
          Note: A confirmation email has been sent to your registered email
          address. Please keep this transaction ID for your records.
        </Text>
      </View>

      {/* BUTTONS */}
      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.primaryText}>Back to Home</Text>
        </TouchableOpacity>

       <TouchableOpacity
  style={styles.secondaryButton}
  onPress={() => window.print()}
>
  <Text style={styles.printText}>Print Receipt</Text>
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

  successTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#16a34a",
    marginBottom: 6,
  },

  subtitle: {
    color: "#374151",
    marginBottom: 24,
  },

  card: {
    backgroundColor: "#ecfdf5",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#bbf7d0",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  label: {
    fontSize: 15,
    color: "#374151",
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
  },

  amount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#16a34a",
  },

  divider: {
    height: 1,
    backgroundColor: "#bbf7d0",
    marginVertical: 14,
  },

  noteBox: {
    backgroundColor: "#dbeafe",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },

  noteText: {
    color: "#1e3a8a",
    fontSize: 14,
  },

  buttonRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 30,
  },

  primaryButton: {
    flex: 1,
    backgroundColor: "#3f51b5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  primaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#fff",
  },

  secondaryText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
