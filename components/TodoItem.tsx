import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = { text: string };

export default function TodoItem({ text }: Props) {
  return (
    <View style={styles.item}>
      <Text style={styles.itemText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#F2F2F7",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  itemText: {
    fontSize: 16,
    color: "#111",
  },
});
