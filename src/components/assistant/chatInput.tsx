
import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ChatInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
  value,
  onChangeText,
  onSend,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Ask your Growth Coach..."
        placeholderTextColor="#94A3B8"
        value={value}
        onChangeText={onChangeText}
        multiline
        maxLength={2000}
        editable={!disabled}
      />

      <TouchableOpacity
        style={[
          styles.sendButton,
          (!value.trim() || disabled) && styles.disabled,
        ]}
        onPress={onSend}
        disabled={!value.trim() || disabled}
      >
        <Ionicons name="send" size={19} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    margin: 12,
  },
  input: {
    flex: 1,
    maxHeight: 100,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: "#1E293B",
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.4,
  },
});

export default ChatInput;
