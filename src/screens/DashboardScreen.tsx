import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import StatCard from "../components/dashboard/StatCard";
import HabitCard from "../components/habits/HabitCard";
import CreateGoalModal from "../components/goals/CreateGoalModal";
import GoalCard from "../components/goals/GoalCard";
import { useAuth } from "../providers/AuthProvider";
import { ApiError } from "../services/api";
import { getDashboard, type DashboardData } from "../services/dashboardService";
import { createGoal } from "../services/goalService";
import { setHabitCompletion } from "../services/habitService";
import type { GoalFormData } from "../types/goal";

const DashboardScreen: React.FC = () => {
  const { token, user, signOut } = useAuth();
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCreateGoalVisible, setIsCreateGoalVisible] = useState(false);
  const [updatingHabitIds, setUpdatingHabitIds] = useState<Set<string>>(
    () => new Set()
  );

  useEffect(() => {
    if (!token) return;
    let active = true;

    void getDashboard(token)
      .then((data) => {
        if (!active) return;
        setDashboard(data);
        setError(null);
      })
      .catch(async (requestError: unknown) => {
        if (requestError instanceof ApiError && requestError.status === 401) {
          try {
            await signOut();
          } catch (signOutError) {
            if (active) {
              setError(
                signOutError instanceof Error
                  ? signOutError.message
                  : "Unable to clear the expired session"
              );
            }
            return;
          }
        }
        if (active) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Unable to load your dashboard"
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [signOut, token]);

  const toggleHabit = async (id: string) => {
    if (!token || !dashboard || updatingHabitIds.has(id)) return;
    const habit = dashboard.habits.find((item) => item._id === id);
    if (!habit) return;

    setUpdatingHabitIds((current) => new Set(current).add(id));
    setError(null);
    try {
      const dayKey = new Date().toISOString().slice(0, 10);
      await setHabitCompletion(id, token, dayKey, habit.completed);
      setDashboard((current) => {
        if (!current) return current;
        const habits = current.habits.map((item) =>
          item._id === id ? { ...item, completed: !item.completed } : item
        );
        const completedHabits = habits.filter((item) => item.completed).length;
        return {
          ...current,
          habits,
          stats: {
            ...current.stats,
            completedHabits,
            habitProgress: habits.length
              ? Math.round((completedHabits / habits.length) * 100)
              : 0,
          },
        };
      });
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to update habit"
      );
    } finally {
      setUpdatingHabitIds((current) => {
        const next = new Set(current);
        next.delete(id);
        return next;
      });
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (signOutError) {
      setError(
        signOutError instanceof Error
          ? signOutError.message
          : "Unable to sign out"
      );
    }
  };

  const handleCreateGoal = async (goalData: GoalFormData) => {
    if (!token) throw new Error("Please sign in again to create a goal.");
    const goal = await createGoal(goalData, token);
    setDashboard((current) =>
      current
        ? {
            ...current,
            goals: [goal, ...current.goals],
            stats: {
              ...current.stats,
              activeGoals: current.stats.activeGoals + 1,
            },
          }
        : current
    );
  };

  const habits = dashboard?.habits ?? [];
  const goals = dashboard?.goals ?? [];
  const completedHabits = habits.filter((habit) => habit.completed).length;
  const progress = habits.length
    ? Math.round((completedHabits / habits.length) * 100)
    : 0;
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay() + 1);
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
    (label, index) => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + index);
      return { label, day: date.getDate(), current: date.toDateString() === today.toDateString() };
    }
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good to see you,</Text>
            <Text style={styles.username}>{user?.name || "there"}</Text>
          </View>

          <TouchableOpacity
            accessibilityLabel="Sign out"
            accessibilityRole="button"
            onPress={() => void handleSignOut()}
            style={styles.avatar}
          >
            <Ionicons name="log-out-outline" size={24} color="#6366F1" />
          </TouchableOpacity>
        </View>

        <View style={styles.weekRow}>
          {weekDays.map((item) => (
            <View
              key={item.label}
              style={[styles.dayItem, item.current && styles.currentDay]}
            >
              <Text style={[styles.dayName, item.current && styles.currentDayText]}>
                {item.label}
              </Text>
              <Text style={[styles.dayNumber, item.current && styles.currentDayText]}>
                {item.day}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Your daily progress</Text>
          <Text style={styles.progressValue}>{progress}%</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressSubtitle}>
            {completedHabits} of {habits.length} habits completed
          </Text>
        </View>

        {error && (
          <Text accessibilityRole="alert" style={styles.error}>
            {error}
          </Text>
        )}

        {isLoading && !dashboard && (
          <ActivityIndicator color="#6366F1" style={styles.loader} />
        )}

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
            value={dashboard?.stats.activeGoals ?? 0}
            subtitle="Active goals"
            icon="trophy-outline"
            color="#F59E0B"
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Today&apos;s Habits</Text>
        </View>

        <View style={styles.content}>
          {habits.map((habit) => (
            <HabitCard
              key={habit._id}
              habit={habit}
              onToggle={(id) => void toggleHabit(id)}
            />
          ))}
          {!isLoading && habits.length === 0 && (
            <Text style={styles.emptyState}>
              No habits yet. Add one to start tracking your progress.
            </Text>
          )}
        </View>

        <View style={styles.goalsHeader}>
          <Text style={styles.sectionTitle}>Your Goals</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setIsCreateGoalVisible(true)}
            style={styles.addGoalButton}
          >
            <Ionicons name="add" size={18} color="#FFFFFF" />
            <Text style={styles.addGoalText}>Add goal</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          {goals.map((goal) => (
            <GoalCard key={goal._id} goal={goal} />
          ))}
          {!isLoading && goals.length === 0 && (
            <Text style={styles.emptyState}>
              No active goals yet. Create a goal to get started.
            </Text>
          )}
        </View>
      </ScrollView>
      <CreateGoalModal
        visible={isCreateGoalVisible}
        onClose={() => setIsCreateGoalVisible(false)}
        onCreate={handleCreateGoal}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#09051B",
  },
  scrollContent: {
    paddingBottom: 110,
    paddingHorizontal: 16,
  },
  header: {
    paddingTop: 12,
    paddingBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 12,
    color: "#9C96B5",
  },
  username: {
    fontSize: 25,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 3,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#21143F",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#4B3672",
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  dayItem: {
    width: 43,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
  currentDay: {
    backgroundColor: "#A83FE7",
  },
  dayName: {
    color: "#77718F",
    fontSize: 10,
    fontWeight: "700",
  },
  dayNumber: {
    color: "#F4F1FA",
    fontSize: 16,
    fontWeight: "800",
    marginTop: 5,
  },
  currentDayText: {
    color: "#FFFFFF",
  },
  progressCard: {
    backgroundColor: "#16102E",
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#2D2053",
    marginBottom: 8,
  },
  progressTitle: {
    color: "#D5D0E7",
    fontSize: 13,
    fontWeight: "700",
  },
  progressValue: {
    fontSize: 35,
    fontWeight: "800",
    color: "#FFFFFF",
    marginVertical: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: "#31264F",
    borderRadius: 8,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#B53EF1",
    borderRadius: 8,
  },
  progressSubtitle: {
    color: "#9C96B5",
    fontSize: 11,
    marginTop: 8,
  },
  loader: {
    marginTop: 16,
  },
  error: {
    color: "#FCA5A5",
    fontSize: 13,
    marginHorizontal: 20,
  },
  sectionHeader: {
    marginTop: 18,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  goalsHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
    marginBottom: 12,
  },
  addGoalButton: {
    alignItems: "center",
    backgroundColor: "#A83FE7",
    borderRadius: 18,
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  addGoalText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  statsContainer: {
    flexDirection: "row",
    marginHorizontal: -5,
  },
  content: {
    marginHorizontal: 0,
  },
  emptyState: {
    color: "#9C96B5",
    fontSize: 13,
    paddingVertical: 8,
  },
});

export default DashboardScreen;
