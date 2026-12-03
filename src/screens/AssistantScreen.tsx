import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { fetch as expoFetch } from "expo/fetch";

import ChatBubble from "../components/assistant/chatBubble";
import ChatInput from "../components/assistant/chatInput";
import SuggestedPrompts from "../components/assistant/suggestedPrompts";
import { useAuth } from "../providers/AuthProvider";
import { getApiBaseUrl } from "../services/api";

export default function AssistantScreen() {
  const { token } = useAuth();
  const [input, setInput] = useState("");

  const { messages, sendMessage, status, error, stop } = useChat({
    transport: new DefaultChatTransport({
      api: `${getApiBaseUrl()}/assistant/chat`,
      fetch: expoFetch as unknown as typeof fetch,
      headers: () => {
        const headers: Record<string, string> = {};
        if (token) headers.Authorization = `Bearer ${token}`;
        return headers;
      },
    }),
  });

  const isLoading = status === "submitted" || status === "streaming";

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;
    sendMessage({ text: trimmed });
    setInput("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        <View style={styles.header}>
          <View style={styles.titleRow}>
            <View style={styles.titleIcon}>
              <Ionicons name="sparkles" size={18} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.title}>Growth Coach</Text>
              <Text style={styles.subtitle}>
                Advice for your goals and habits
              </Text>
            </View>
          </View>
          <View style={styles.coachBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.coachBadgeText}>Personal coach</Text>
          </View>
        </View>

        <ScrollView
          style={styles.messages}
          contentContainerStyle={styles.messageContent}
          keyboardShouldPersistTaps="handled"
        >
          {messages.length === 0 && (
            <View style={styles.welcome}>
              <Text style={styles.welcomeTitle}>Welcome to Growth Coach</Text>
              <Text style={styles.welcomeText}>
                Talk through a goal, build a realistic plan, or get ideas for
                making your habits easier to stick with. Your coach can use your
                active goals and recent habit progress to personalize its advice.
              </Text>
              <SuggestedPrompts onSelect={handleSend} />
            </View>
          )}

          {messages.map((message) => {
            const content = message.parts
              .filter((part) => part.type === "text")
              .map((part) => (part.type === "text" ? part.text : ""))
              .join("");

            return (
              <ChatBubble
                key={message.id}
                role={message.role === "user" ? "user" : "assistant"}
                content={content}
              />
            );
          })}

          {isLoading && (
            <View style={styles.loadingRow}>
              <ActivityIndicator color="#6366F1" />
              <Text style={styles.loadingText}>Your coach is thinking...</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => void stop()}
                style={styles.stopButton}
              >
                <Text style={styles.stopText}>Stop</Text>
              </Pressable>
            </View>
          )}

          {error && (
            <Text accessibilityRole="alert" style={styles.error}>
              {error.message || "Unable to get a response. Please try again."}
            </Text>
          )}
        </ScrollView>

        <ChatInput
          value={input}
          onChangeText={setInput}
          onSend={() => handleSend(input)}
          disabled={isLoading}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#09051B",
  },
  flex: {
    flex: 1,
  },
  header: {
    padding: 18,
    backgroundColor: "#100A24",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#2D2053",
  },
  titleRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  titleIcon: {
    alignItems: "center",
    backgroundColor: "#A83FE7",
    borderRadius: 12,
    height: 38,
    justifyContent: "center",
    width: 38,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 11,
    color: "#9C96B5",
    marginTop: 4,
  },
  coachBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#241843",
    padding: 8,
    borderRadius: 20,
    gap: 5,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#22C55E",
  },
  coachBadgeText: {
    fontSize: 10,
    color: "#C567F4",
  },
  messages: {
    flex: 1,
  },
  messageContent: {
    padding: 16,
    flexGrow: 1,
  },
  welcome: {
    flex: 1,
    justifyContent: "center",
    paddingTop: 30,
  },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#9C96B5",
    marginBottom: 20,
  },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    gap: 10,
  },
  loadingText: {
    fontSize: 12,
    color: "#64748B",
  },
  stopButton: {
    marginLeft: "auto",
    padding: 6,
  },
  stopText: {
    color: "#4338CA",
    fontSize: 12,
    fontWeight: "600",
  },
  error: {
    color: "#B91C1C",
    fontSize: 13,
    padding: 12,
  },
});
