import { FC } from "react";
import { View, Text, StyleSheet } from "react-native";

export type TodayCaloriesProps = {
  total: number | string;
  consumed: number | string;
  remaining: number | string;
  percentage: number;
};

const TodayCalories: FC<TodayCaloriesProps> = ({
  total = 2000,
  consumed = 0,
  remaining = 0,
  percentage = 0,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <Text>{`Percentage: ${percentage.toFixed(2)}%`}</Text>
        <Text>{`Total: ${total} cal`}</Text>
      </View>
      <View style={styles.rightContainer}>
        <Text style={styles.today}>Today</Text>
        <View style={styles.rightItem}>
          <Text style={styles.rightItemLegend}>Total</Text>
          <Text style={styles.rightItemValue}>{total}</Text>
        </View>
        <View style={styles.rightItem}>
          <Text style={styles.rightItemLegend}>Consumed</Text>
          <Text style={styles.rightItemValue}>{consumed}</Text>
        </View>
        <View style={styles.rightItem}>
          <Text style={styles.rightItemLegend}>Remaining</Text>
          <Text style={styles.rightItemValue}>{remaining}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  leftContainer: { flex: 1 },
  rightContainer: { flex: 1, justifyContent: "center" },
  today: { fontSize: 20, fontWeight: 500, marginBottom: 14 },
  rightItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  rightItemLegend: { flex: 1 },
  rightItemValue: { flex: 1, textAlign: "right" },
});

export default TodayCalories;
