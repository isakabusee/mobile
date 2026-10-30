
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import StatCard from "../components/dashboard/StatCard";
import HabitCard from "../components/habits/HabitCard";
import GoalCard from "../components/goals/GoalCard";

import { habitsData, goalsData } from "../data/mockData";
import { Habit } from "../types/habit";

const DashboardScreen: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(habitsData);

  const toggleHabit = (id: string): void => {
    setHabits((current) =>
      current.map((habit) =>
        habit._id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  const completedHabits = habits.filter(
    (habit) => habit.completed
  ).length;

  const progress = habits.length
    ? Math.round((completedHabits / habits.length) * 100)
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good morning,</Text>
            <Text style={styles.username}>Isaac 👋</Text>
          </View>

          <TouchableOpacity style={styles.avatar}>
            <Ionicons
              name="person-outline"
              size={24}
              color="#6366F1"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>
            Your daily progress
          </Text>

          <Text style={styles.progressValue}>
            {progress}%
          </Text>

          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress}%` },
              ]}
            />
          </View>

          <Text style={styles.progressSubtitle}>
            {completedHabits} of {habits.length} habits completed
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Overview</Text>
        </View>

        <View style={styles.statsContainer}>
          <StatCard
            title="Habits"
            value={completedHabits}
            subtitle="Completed today"
            icon="checkmark-circle-outline"
            color="#6366F1"
          />

          <StatCard
            title="Goals"
            value={goalsData.length}
            subtitle="Active goals"
            icon="trophy-outline"
            color="#F59E0B"
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Today&apos;s Habits
          </Text>
        </View>

        <View style={styles.content}>
          {habits.map((habit) => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onToggle={toggleHabit}
            />
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Goals</Text>
        </View>

        <View style={styles.content}>
          {goalsData.map((goal) => (
            <GoalCard key={goal._id} goal={goal} />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 14,
    color: "#64748B",
  },
  username: {
    fontSize: 25,
    fontWeight: "700",
    color: "#172033",
    marginTop: 5,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },
  progressCard: {
    backgroundColor: "#6366F1",
    margin: 20,
    marginTop: 5,
    padding: 20,
    borderRadius: 18,
  },
  progressTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  progressValue: {
    fontSize: 35,
    fontWeight: "700",
    color: "#FFFFFF",
    marginVertical: 12,
  },
  progressBar: {
    height: 9,
    backgroundColor: "#A5B4FC",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
  },
  progressSubtitle: {
    color: "#E0E7FF",
    fontSize: 12,
    marginTop: 10,
  },
  sectionHeader: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#172033",
  },
  statsContainer: {
    flexDirection: "row",
    marginHorizontal: 15,
  },
  content: {
    marginHorizontal: 20,
  },
});

export default DashboardScreen;
