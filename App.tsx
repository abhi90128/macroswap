import { searchUsdaFoods } from "./src/services/usda";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";

import {
  Keyboard,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

import { foods } from "./src/data/foods";
import { buildAlternatives, findBestFood } from "./src/lib/alternatives";
import { DietFilter, Food } from "./src/types";

const filters: Array<{ label: string; value: DietFilter }> = [
  { label: "All", value: "all" },
  { label: "Meat", value: "omnivore" },
  { label: "Veg", value: "vegetarian" },
  { label: "Vegan", value: "vegan" }
];

export default function App() {
  const [query, setQuery] = useState("chicken");
  const [submittedQuery, setSubmittedQuery] = useState("chicken");
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [usdaFood, setUsdaFood] = useState<Food | null>(null);
  const apiKey = "YS7xGUSxYPQndJTCWnDKQQK08Jkdyw7DFQaHRf3a";
const localFood = useMemo(
  () => findBestFood(submittedQuery, foods),
  [submittedQuery]
);

const selectedFood = usdaFood || localFood;

  const alternatives = useMemo(
    () =>
      selectedFood
        ? buildAlternatives(selectedFood, foods, dietFilter).slice(0, 8)
        : [],
    [dietFilter, selectedFood]
  );

  const submit = () => {
    setSubmittedQuery(query.trim());
    Keyboard.dismiss();
  };
useEffect(() => {
  async function loadFood() {
    if (!submittedQuery) return;

    const localMatch = findBestFood(submittedQuery, foods);

    if (localMatch) {
      setUsdaFood(null);
      return;
    }

    try {
      const results = await searchUsdaFoods(submittedQuery, apiKey);

      if (results.length > 0) {
        const bestMatch =
  results.find(food =>
    food.name.toLowerCase().includes(submittedQuery.toLowerCase())
  ) || results[0];

setUsdaFood(bestMatch);
      } else {
        setUsdaFood(null);
      }
    } catch (error) {
      console.error(error);
      setUsdaFood(null);
    }
  }

  loadFood();
}, [submittedQuery]);
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.page}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View style={styles.mark}>
            <Ionicons name="swap-horizontal" size={24} color="#0f5132" />
          </View>
          <View>
            <Text style={styles.appName}>MacroSwap</Text>
            <Text style={styles.caption}>Protein-first food alternatives</Text>
          </View>
        </View>

        <View style={styles.searchShell}>
          <Ionicons name="search" size={20} color="#69736d" />
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            enterKeyHint="search"
            onChangeText={setQuery}
            onSubmitEditing={submit}
            placeholder="Try chicken, paneer, tofu, tuna..."
            placeholderTextColor="#7d8782"
            returnKeyType="search"
            style={styles.input}
            value={query}
          />
          <Pressable
            accessibilityLabel="Search foods"
            onPress={submit}
            style={({ pressed }) => [
              styles.searchButton,
              pressed && styles.pressed
            ]}
          >
            <Ionicons name="arrow-forward" size={20} color="#ffffff" />
          </Pressable>
        </View>

        <View style={styles.segmented}>
          {filters.map((filter) => {
            const active = dietFilter === filter.value;
            return (
              <Pressable
                key={filter.value}
                onPress={() => setDietFilter(filter.value)}
                style={[styles.segment, active && styles.segmentActive]}
              >
                <Text
                  style={[styles.segmentText, active && styles.segmentTextActive]}
                >
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {selectedFood ? (
          <>
            <FoodSummary food={selectedFood} />
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Best swaps</Text>
              <Text style={styles.sectionMeta}>per 100 g</Text>
            </View>

            <View style={styles.list}>
              {alternatives.map((item) => (
                <AlternativeCard
                  key={item.food.id}
                  baseFood={selectedFood}
                  item={item}
                />
              ))}
            </View>
          </>
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="nutrition-outline" size={28} color="#0f5132" />
            <Text style={styles.emptyTitle}>No food found</Text>
            <Text style={styles.emptyText}>
              Try a simpler name like chicken, tofu, eggs, tuna, lentils, or
              paneer.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function FoodSummary({ food }: { food: Food }) {
  return (
    <View style={styles.summary}>
      <View style={styles.summaryTop}>
        <View>
          <Text style={styles.eyebrow}>Selected food</Text>
          <Text style={styles.foodName}>{food.name}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{food.diet}</Text>
        </View>
      </View>
      <View style={styles.macroGrid}>
        <Macro value={food.nutrients.protein} label="Protein" suffix="g" />
        <Macro value={food.nutrients.calories} label="Calories" suffix="" />
        <Macro value={food.nutrients.carbs} label="Carbs" suffix="g" />
        <Macro value={food.nutrients.fat} label="Fat" suffix="g" />
      </View>
    </View>
  );
}

function AlternativeCard({
  baseFood,
  item
}: {
  baseFood: Food;
  item: ReturnType<typeof buildAlternatives>[number];
}) {
  const serving = Math.round(
    (baseFood.nutrients.protein / item.food.nutrients.protein) * 100
  );
  const proteinDelta = item.food.nutrients.protein - baseFood.nutrients.protein;

  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.cardTitleBlock}>
          <Text style={styles.cardTitle}>{item.food.name}</Text>
          <Text style={styles.cardSubtitle}>{item.reason}</Text>
        </View>
        <View style={styles.scorePill}>
          <Text style={styles.score}>{item.score}</Text>
          <Text style={styles.scoreLabel}>match</Text>
        </View>
      </View>

      <View style={styles.cardStats}>
        <Stat
          label="Protein"
          value={`${item.food.nutrients.protein}g`}
          delta={formatDelta(proteinDelta, "g")}
        />
        <Stat
          label="Calories"
          value={`${item.food.nutrients.calories}`}
          delta={formatDelta(
            item.food.nutrients.calories - baseFood.nutrients.calories,
            ""
          )}
        />
        <Stat label="Same protein" value={`${serving}g`} />
      </View>
    </View>
  );
}

function Macro({
  label,
  suffix,
  value
}: {
  label: string;
  suffix: string;
  value: number;
}) {
  return (
    <View style={styles.macro}>
      <Text style={styles.macroValue}>
        {value}
        {suffix}
      </Text>
      <Text style={styles.macroLabel}>{label}</Text>
    </View>
  );
}

function Stat({
  delta,
  label,
  value
}: {
  delta?: string;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
      {delta ? <Text style={styles.delta}>{delta}</Text> : null}
    </View>
  );
}

function formatDelta(value: number, suffix: string) {
  if (Math.abs(value) < 0.1) {
    return "same";
  }

  const sign = value > 0 ? "+" : "";
  return `${sign}${Math.round(value * 10) / 10}${suffix}`;
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f7f3ec"
  },
  page: {
    gap: 18,
    padding: 20,
    paddingBottom: 36
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    marginTop: 6
  },
  mark: {
    alignItems: "center",
    backgroundColor: "#dcefd9",
    borderColor: "#b6d8b0",
    borderRadius: 8,
    borderWidth: 1,
    height: 46,
    justifyContent: "center",
    width: 46
  },
  appName: {
    color: "#17221c",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: 0
  },
  caption: {
    color: "#5f6f67",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2
  },
  searchShell: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#d8ddd6",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 10,
    paddingLeft: 14,
    paddingVertical: 8
  },
  input: {
    color: "#17221c",
    flex: 1,
    fontSize: 16,
    minHeight: 42
  },
  searchButton: {
    alignItems: "center",
    backgroundColor: "#0f5132",
    borderRadius: 8,
    height: 42,
    justifyContent: "center",
    marginRight: 8,
    width: 42
  },
  pressed: {
    opacity: 0.74
  },
  segmented: {
    backgroundColor: "#e8e1d6",
    borderRadius: 8,
    flexDirection: "row",
    gap: 4,
    padding: 4
  },
  segment: {
    alignItems: "center",
    borderRadius: 7,
    flex: 1,
    justifyContent: "center",
    minHeight: 38,
    paddingHorizontal: 4
  },
  segmentActive: {
    backgroundColor: "#ffffff",
    borderColor: "#d6cdc0",
    borderWidth: 1
  },
  segmentText: {
    color: "#5f6f67",
    fontSize: 13,
    fontWeight: "800"
  },
  segmentTextActive: {
    color: "#17221c"
  },
  summary: {
    backgroundColor: "#17221c",
    borderRadius: 8,
    gap: 18,
    padding: 18
  },
  summaryTop: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between"
  },
  eyebrow: {
    color: "#a7c9b0",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0,
    textTransform: "uppercase"
  },
  foodName: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 0,
    marginTop: 4,
    maxWidth: 230
  },
  badge: {
    backgroundColor: "#dcefd9",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7
  },
  badgeText: {
    color: "#0f5132",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "capitalize"
  },
  macroGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10
  },
  macro: {
    backgroundColor: "#26342d",
    borderColor: "#395045",
    borderRadius: 8,
    borderWidth: 1,
    flexBasis: "47%",
    flexGrow: 1,
    padding: 12
  },
  macroValue: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 0
  },
  macroLabel: {
    color: "#b9c6bf",
    fontSize: 12,
    fontWeight: "800",
    marginTop: 3
  },
  sectionHeader: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  sectionTitle: {
    color: "#17221c",
    fontSize: 21,
    fontWeight: "900",
    letterSpacing: 0
  },
  sectionMeta: {
    color: "#67776f",
    fontSize: 13,
    fontWeight: "800"
  },
  list: {
    gap: 12
  },
  card: {
    backgroundColor: "#ffffff",
    borderColor: "#d8ddd6",
    borderRadius: 8,
    borderWidth: 1,
    gap: 14,
    padding: 14
  },
  cardTop: {
    alignItems: "flex-start",
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between"
  },
  cardTitleBlock: {
    flex: 1,
    gap: 4
  },
  cardTitle: {
    color: "#17221c",
    fontSize: 18,
    fontWeight: "900",
    letterSpacing: 0
  },
  cardSubtitle: {
    color: "#63736b",
    fontSize: 13,
    fontWeight: "600",
    lineHeight: 18
  },
  scorePill: {
    alignItems: "center",
    backgroundColor: "#edf5eb",
    borderColor: "#c8dfc3",
    borderRadius: 8,
    borderWidth: 1,
    minWidth: 58,
    paddingHorizontal: 8,
    paddingVertical: 7
  },
  score: {
    color: "#0f5132",
    fontSize: 18,
    fontWeight: "900"
  },
  scoreLabel: {
    color: "#5b7864",
    fontSize: 10,
    fontWeight: "900",
    textTransform: "uppercase"
  },
  cardStats: {
    flexDirection: "row",
    gap: 8
  },
  stat: {
    backgroundColor: "#f8f6f1",
    borderRadius: 8,
    flex: 1,
    minHeight: 74,
    padding: 10
  },
  statValue: {
    color: "#17221c",
    fontSize: 16,
    fontWeight: "900"
  },
  statLabel: {
    color: "#627269",
    fontSize: 11,
    fontWeight: "800",
    marginTop: 3
  },
  delta: {
    color: "#0f5132",
    fontSize: 11,
    fontWeight: "900",
    marginTop: 5
  },
  emptyState: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderColor: "#d8ddd6",
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    padding: 24
  },
  emptyTitle: {
    color: "#17221c",
    fontSize: 19,
    fontWeight: "900"
  },
  emptyText: {
    color: "#63736b",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center"
  }
});
