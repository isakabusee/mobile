import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import type { GoalCategory, GoalFormData } from "../../types/goal";

const categories: GoalCategory[] = [
  "Career",
  "Health",
  "Finance",
  "Education",
  "Personal Growth",
];

interface CreateGoalModalProps {
  visible: boolean;
  onClose: () => void;
  onCreate: (goal: GoalFormData) => Promise<void>;
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export default function CreateGoalModal({
  visible,
  onClose,
  onCreate,
}: CreateGoalModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<GoalCategory>("Personal Growth");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setCategory("Personal Growth");
    setDeadline("");
    setError(null);
  };

  const close = () => {
    if (isSubmitting) return;
    resetForm();
    onClose();
  };

  const submit = async () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const trimmedDeadline = deadline.trim();

    if (!trimmedTitle) {
      setError("Enter a title for your goal.");
      return;
    }
    if (trimmedDeadline && !isValidDate(trimmedDeadline)) {
      setError("Enter a valid deadline in YYYY-MM-DD format.");
      return;
    }

    const goal: GoalFormData = {
      title: trimmedTitle,
      category,
      ...(trimmedDescription ? { description: trimmedDescription } : {}),
      ...(trimmedDeadline ? { deadline: trimmedDeadline } : {}),
    };

    setError(null);
    setIsSubmitting(true);
    try {
      await onCreate(goal);
      resetForm();
      onClose();
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to create your goal. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      animationType="slide"
      onRequestClose={close}
      transparent
      visible={visible}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.overlay}
      >
        <Pressable
          accessibilityLabel="Close create goal dialog"
          onPress={close}
          style={styles.backdrop}
        />
        <View style={styles.sheet}>
          <View style={styles.heading}>
            <View>
              <Text style={styles.title}>Create a goal</Text>
              <Text style={styles.subtitle}>
                Make a plan for something you want to achieve.
              </Text>
            </View>
            <Pressable
              accessibilityLabel="Close"
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={close}
              style={styles.closeButton}
            >
              <Text style={styles.closeText}>×</Text>
            </Pressable>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.label}>Goal title</Text>
            <TextInput
              maxLength={120}
              onChangeText={setTitle}
              placeholder="e.g. Read 12 books"
              placeholderTextColor="#94A3B8"
              style={styles.input}
              value={title}
            />

            <Text style={styles.label}>Category</Text>
            <View style={styles.categories}>
              {categories.map((item) => {
                const selected = category === item;
                return (
                  <Pressable
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    key={item}
                    onPress={() => setCategory(item)}
                    style={[
                      styles.categoryChip,
                      selected && styles.categoryChipSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        selected && styles.categoryTextSelected,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>Description (optional)</Text>
            <TextInput
              maxLength={2000}
              multiline
              onChangeText={setDescription}
              placeholder="What does success look like?"
              placeholderTextColor="#94A3B8"
              style={[styles.input, styles.descriptionInput]}
              textAlignVertical="top"
              value={description}
            />

            <Text style={styles.label}>Deadline (optional)</Text>
            <TextInput
              maxLength={10}
              onChangeText={setDeadline}
              placeholder="YYYY-MM-DD"
              placeholderTextColor="#94A3B8"
              style={styles.input}
              value={deadline}
            />

            {error && (
              <Text accessibilityRole="alert" style={styles.error}>
                {error}
              </Text>
            )}

            <Pressable
              accessibilityRole="button"
              disabled={isSubmitting}
              onPress={() => void submit()}
              style={[
                styles.submitButton,
                isSubmitting && styles.submitDisabled,
              ]}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.submitText}>Save goal</Text>
              )}
            </Pressable>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
  },
  sheet: {
    backgroundColor: "#F8FAFC",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  heading: {
    alignItems: "flex-start",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    color: "#172033",
    fontSize: 22,
    fontWeight: "700",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 5,
  },
  closeButton: {
    alignItems: "center",
    backgroundColor: "#E2E8F0",
    borderRadius: 18,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  closeText: {
    color: "#334155",
    fontSize: 26,
    lineHeight: 30,
  },
  label: {
    color: "#334155",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderRadius: 10,
    borderWidth: 1,
    color: "#172033",
    minHeight: 46,
    paddingHorizontal: 13,
    paddingVertical: 11,
  },
  descriptionInput: {
    minHeight: 84,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryChip: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  categoryChipSelected: {
    backgroundColor: "#EEF2FF",
    borderColor: "#6366F1",
  },
  categoryText: {
    color: "#475569",
    fontSize: 12,
  },
  categoryTextSelected: {
    color: "#4338CA",
    fontWeight: "600",
  },
  error: {
    color: "#B91C1C",
    fontSize: 13,
    marginTop: 12,
  },
  submitButton: {
    alignItems: "center",
    backgroundColor: "#6366F1",
    borderRadius: 11,
    justifyContent: "center",
    marginTop: 20,
    minHeight: 48,
  },
  submitDisabled: {
    opacity: 0.65,
  },
  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
});
