import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAuth } from "../providers/AuthProvider";

export default function AuthScreen() {
  const { signIn, signUp, sessionError } = useAuth();
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    setIsSubmitting(true);
    try {
      if (isRegistering) {
        await signUp({ name: name.trim(), email: email.trim(), password });
      } else {
        await signIn({ email: email.trim(), password });
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to sign in"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.card}>
          <Text style={styles.title}>
            {isRegistering ? "Create your account" : "Welcome back"}
          </Text>
          <Text style={styles.subtitle}>
            Sign in to keep your habits and goals in sync.
          </Text>

          {isRegistering && (
            <TextInput
              autoCapitalize="words"
              onChangeText={setName}
              placeholder="Name"
              style={styles.input}
              value={name}
            />
          )}
          <TextInput
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="Email"
            style={styles.input}
            value={email}
          />
          <TextInput
            autoComplete={isRegistering ? "new-password" : "current-password"}
            onChangeText={setPassword}
            placeholder="Password"
            secureTextEntry
            style={styles.input}
            value={password}
          />

          {(error || sessionError) && (
            <Text accessibilityRole="alert" style={styles.error}>
              {error || sessionError}
            </Text>
          )}

          <Pressable
            accessibilityRole="button"
            disabled={isSubmitting}
            onPress={() => void submit()}
            style={[styles.submitButton, isSubmitting && styles.disabled]}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.submitText}>
                {isRegistering ? "Create account" : "Sign in"}
              </Text>
            )}
          </Pressable>

          <Pressable
            accessibilityRole="button"
            disabled={isSubmitting}
            onPress={() => {
              setError(null);
              setIsRegistering((current) => !current);
            }}
            style={styles.switchButton}
          >
            <Text style={styles.switchText}>
              {isRegistering
                ? "Already have an account? Sign in"
                : "New to GrowthTrack? Create an account"}
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#09051B",
  },
  keyboard: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
  },
  card: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: "#16102E",
    borderWidth: 1,
    borderColor: "#2D2053",
    gap: 14,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "700",
  },
  subtitle: {
    color: "#9C96B5",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  input: {
    borderColor: "#54466F",
    borderWidth: 1,
    borderRadius: 10,
    color: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  error: {
    color: "#B91C1C",
    fontSize: 13,
  },
  submitButton: {
    alignItems: "center",
    backgroundColor: "#A83FE7",
    borderRadius: 10,
    justifyContent: "center",
    minHeight: 48,
    marginTop: 4,
  },
  disabled: {
    opacity: 0.65,
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  switchButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  switchText: {
    color: "#C567F4",
    fontSize: 13,
    fontWeight: "600",
  },
});
