import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TodoItem from "../../components/TodoItem";

export default function TodoListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Todo List</Text>

      {/* Liste statique de tâches */}
      <TodoItem text="Faire devoir React Native" />
      <TodoItem text="Entrainement" />
      <TodoItem text="Préparer présentation appli" />
      <TodoItem text="Envoyer doc ndls" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
