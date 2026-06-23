import { useRouter } from "expo-router";
import { Image, Text, TouchableOpacity, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import topLogo from "../assets/images/dinetimelogo.png";
import bottomLogo from "../assets/images/Frame.png";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const handleGuest = async () => {
    await AsyncStorage.setItem("isGeust", "true");
    router.push("/home");
  };
  const router = useRouter();
  return (
    <SafeAreaView className="bg-slate-900 flex justify-center items-center">
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={topLogo} style={{ height: 300, width: 300 }} />
          <View className="w-3/4">
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              className="bg-yellow-500 p-2 my-2 flex items-center font-lg rounded-2xl"
            >
              <Text>Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleGuest}
              className="border border-yellow-500 my-2 p-2 flex items-center rounded-2xl"
            >
              <Text className="text-yellow-500">Guest user</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-center text-base my-4 text-white font-semibold">
            <View className="border-b-2 border-yellow-500 p-2 mb-1 w-24" />
            Or <View className="border-b-2 border-yellow-500 p-2 mb-1 w-24" />
          </Text>
          <TouchableOpacity
            onPress={() => router.push("/login")}
            className="flex flex-row gap-2 items-center"
          >
            <Text className="text-white text-base font-semibold">
              Already a User?
            </Text>
            <Text className="text-yellow-500 font-semibold text-base underline">
              Log In
            </Text>
          </TouchableOpacity>
        </View>
        <View className="flex-1">
          <Image
            source={bottomLogo}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
