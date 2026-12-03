
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ChatBubbleProps {
  role: "user" | "assistant";
  content: string;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({
  role,
  content,
}) => {
  const isUser = role === "user";

  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.assistantContainer,
      ]}
    >
      {!isUser && (
        <View style={styles.avatar}>
          <Ionicons name="sparkles" size={18} color="#FFFFFF" />
        </View>
      )}

      <View
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.assistantBubble,
        ]}
      >
        <Text
          style={[
            styles.message,
            isUser ? styles.userText : styles.assistantText,
          ]}
        >
          {content}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginVertical: 8,
    alignItems: "flex-end",
    gap: 8,
  },
  userContainer: {
    justifyContent: "flex-end",
  },
  assistantContainer: {
    justifyContent: "flex-start",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#A83FE7",
    justifyContent: "center",
    alignItems: "center",
  },
  bubble: {
    maxWidth: "82%",
    padding: 14,
    borderRadius: 16,
  },
  userBubble: {
    backgroundColor: "#A83FE7",
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: "#16102E",
    borderWidth: 1,
    borderColor: "#2D2053",
    borderBottomLeftRadius: 4,
  },
  message: {
    fontSize: 14,
    lineHeight: 22,
  },
  userText: {
    color: "#FFFFFF",
  },
  assistantText: {
    color: "#D5D0E7",
  },
});

export default ChatBubble;
