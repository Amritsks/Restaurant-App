import { View, Text, Touchable, TouchableOpacity } from "react-native";
import React from "react";

export default function GuestPickerComponenet({
  selectedNumber,
  setSelectedNumber,
}) {
  const increment = () => {
    if (selectedNumber < 12) {
      setSelectedNumber(selectedNumber + 1);
    }
  };
  const decrement = () => {
    if (selectedNumber > 2) {
      setSelectedNumber(selectedNumber - 1);
    }
  };
  return (
    <View className="flex flex-row items-center rounded-lg text-white text-base">
      <TouchableOpacity onPress={decrement} className="rounded">
        <Text className="px-3 border text-white text-lg rounded-l-lg border-[#f49b33]">
          -
        </Text>
      </TouchableOpacity>
      <Text className="px-3 text-white bg-[#474747] border border-[#474747] text-lg">
        {selectedNumber}
      </Text>
      <TouchableOpacity onPress={increment} className="rounded">
        <Text className="px-3 border text-white text-lg rounded-l-lg border-[#f49b33]">
          +
        </Text>
      </TouchableOpacity>
    </View>
  );
}
