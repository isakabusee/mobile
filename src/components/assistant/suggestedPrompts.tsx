
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

interface SuggestedPromptsProps {
  onSelect: (prompt: string) => void;
}

const prompts = [
  "How am I progressing this week?",
  "How can I improve my habits?",
  "Help me achieve my career goals.",
  "Create a plan for next week.",
];

const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What would you like help with?</Text>

      {prompts.map((prompt) => (
        <TouchableOpacity
          key={prompt}
          style={styles.prompt}
          onPress={() => onSelect(prompt)}
        >
          <Text style={styles.promptText}>{prompt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 10,
  },
  heading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 5,
  },
  prompt: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#16102E",
    borderWidth: 1,
    borderColor: "#2D2053",
  },
  promptText: {
    fontSize: 13,
    color: "#C567F4",
  },
});

export default SuggestedPrompts;
