
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Habit } from "../../types/habit";

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  onToggle,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.iconContainer}>
          <Ionicons
            name={
              (habit.icon as keyof typeof Ionicons.glyphMap) ||
              "checkmark-circle-outline"
            }
            size={24}
            color="#6366F1"
          />
        </View>

        <View style={styles.details}>
          <Text style={styles.title}>{habit.title}</Text>
          <Text style={styles.subtitle}>
            {habit.frequency}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => onToggle(habit._id)}
        style={[
          styles.checkbox,
          habit.completed && styles.completed,
        ]}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: habit.completed }}
      >
        {habit.completed && (
          <Ionicons
            name="checkmark"
            size={18}
            color="#FFFFFF"
          />
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#16102E",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#2D2053",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 45,
    height: 45,
    backgroundColor: "#27184A",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    marginLeft: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 12,
    color: "#9C96B5",
    marginTop: 5,
    textTransform: "capitalize",
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#54466F",
    alignItems: "center",
    justifyContent: "center",
  },
  completed: {
    backgroundColor: "#A83FE7",
    borderColor: "#A83FE7",
  },
});

export default HabitCard;
