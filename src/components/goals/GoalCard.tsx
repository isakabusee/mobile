
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Goal } from "../../types/goal";

interface GoalCardProps {
  goal: Goal;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal }) => {
  const progress = Math.min(
    100,
    Math.max(0, goal.progress)
  );

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{goal.title}</Text>
          <Text style={styles.category}>
            {goal.category}
          </Text>
        </View>

        <Text style={styles.percentage}>
          {progress}%
        </Text>
      </View>

      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress}%` },
          ]}
        />
      </View>

      <Text style={styles.deadline}>
        {goal.deadline
          ? `Deadline: ${new Date(goal.deadline).toLocaleDateString()}`
          : "No deadline set"}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#16102E",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2D2053",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  category: {
    fontSize: 12,
    color: "#9C96B5",
    marginTop: 5,
  },
  percentage: {
    fontSize: 16,
    fontWeight: "700",
    color: "#C567F4",
  },
  progressBackground: {
    height: 8,
    backgroundColor: "#31264F",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#A83FE7",
    borderRadius: 10,
  },
  deadline: {
    fontSize: 11,
    color: "#9C96B5",
    marginTop: 10,
  },
});

export default GoalCard;
