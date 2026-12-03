
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  color,
}) => {
  return (
    <View style={styles.card}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: `${color}20` },
        ]}
      >
        <Ionicons name={icon} size={22} color={color} />
      </View>

      <Text style={styles.value}>{value}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#16102E",
    padding: 16,
    borderRadius: 18,
    margin: 5,
    borderWidth: 1,
    borderColor: "#2D2053",
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  value: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    color: "#D5D0E7",
    marginTop: 4,
  },
  subtitle: {
    fontSize: 11,
    color: "#9C96B5",
    marginTop: 5,
  },
});

export default StatCard;
