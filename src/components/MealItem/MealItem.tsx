import { FC } from "react";
import { View, Text, StyleSheet, Pressable, Alert } from "react-native";

import { Meal } from "../../types";
import { MaterialIcons } from "@expo/vector-icons";
import useFoodStorage from "../../hooks/useFoodStorage";

type MealItemProps = Meal & {
  isAbleToAdd?: boolean;
  onCompleteAddRemove?: () => void;
  itemPosition?: number;
};

const MealItem: FC<MealItemProps> = ({
  calories,
  name,
  portion,
  isAbleToAdd,
  itemPosition,
  onCompleteAddRemove,
}) => {
  const { onSaveTodayFood, onDeleteTodayFood } = useFoodStorage();

  const handleIconPress = async () => {
    try {
      if (isAbleToAdd) {
        await onSaveTodayFood({ calories, name, portion });
        Alert.alert("Comida agregada a la lista de hoy");
      } else {
        await onDeleteTodayFood(itemPosition ?? -1);
        Alert.alert("Comida eliminada de la lista de hoy");
      }
      onCompleteAddRemove?.();
    } catch (error) {
      console.error("Error al agregar la comida:", error);
      Alert.alert("Error al agregar la comida");
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.portion}>{portion}</Text>
      </View>
      <View style={styles.rightContainer}>
        <Pressable style={styles.button} onPress={handleIconPress}>
          <MaterialIcons
            style={styles.buttonText}
            name={isAbleToAdd ? "add-circle-outline" : "close"}
            size={24}
            color="black"
          />
          <Text style={styles.calories}>{calories} cal</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ade8af",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    flexDirection: "row",
  },
  leftContainer: { flex: 1, justifyContent: "center" },
  rightContainer: { flex: 1, justifyContent: "center", alignItems: "flex-end" },
  name: {
    fontSize: 18,
    fontWeight: 500,
  },
  portion: { fontSize: 13, color: "#808080", fontWeight: 500 },
  calories: { fontSize: 18, fontWeight: 500 },
  button: {},
  buttonText: { marginBottom: -8, marginRight: 4 },
});

export default MealItem;
