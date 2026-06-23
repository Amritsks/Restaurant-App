import { useRouter } from "expo-router";
import {
  Image,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import topLogo from "@/assets/images/dinetimelogo.png";
import bottomLogo from "@/assets/images/Frame.png";
import { Formik } from "formik";
import loginValidationSchema from "@/lib/loginSchema";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "@/config/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const router = useRouter();

  const handleGuest = async () => {
    await AsyncStorage.setItem("isGuest", "true");
    router.push("/home");
  };
  async function handleSubmit(values: { email: string; password: string }) {
    try {
      const usercredentials = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password,
      );
      const user = await usercredentials.user;
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        console.log(userDoc.data());
        await AsyncStorage.setItem("userEmail", values.email);
        await AsyncStorage.setItem("isGuest", "false");
        router.push("/home");
      } else {
        console.log("No Doc found");
      }
    } catch (error: any) {
      if (error.code === "auth/invalid-credential") {
        Alert.alert(
          "Signin Failed!",
          "Incorrect credentials. Please try again.",
          [{ text: "OK" }],
        );
      } else {
        Alert.alert(
          "Sign in Error",
          "An unexpected error occurred. Please try again later.",
          [{ text: "OK" }],
        );
      }
    }
  }
  return (
    <SafeAreaView className="bg-slate-900 flex justify-center items-center">
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={topLogo} style={{ height: 220, width: 300 }} />
          <Text className="text-white text-xl fonr-bold">
            Let&apos;s Get Started
          </Text>
          <View className="w-5/6">
            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={loginValidationSchema}
              onSubmit={handleSubmit}
            >
              {({
                handleChange,
                handleBlur,
                values,
                errors,
                touched,
                handleSubmit,
              }) => (
                <View className="w-full">
                  <Text className="text-[#f49b33] mt-4 mb-2">Email</Text>

                  <TextInput
                    keyboardType="email-address"
                    onChangeText={handleChange("email")}
                    value={values.email}
                    onBlur={handleBlur("email")}
                    className="border h-10 border-white text-white rounded-xl p-2 lowercase"
                  />
                  {touched.email && errors.email && (
                    <Text className="text-red-500 text-xs mb-2">
                      {errors.email}
                    </Text>
                  )}

                  <Text className="text-[#f49b33] mt-4 mb-2">Password</Text>

                  <TextInput
                    secureTextEntry
                    onChangeText={handleChange("password")}
                    value={values.password}
                    onBlur={handleBlur("password")}
                    className="border h-10 border-white text-white rounded-xl px-2"
                  />
                  {touched.password && errors.password && (
                    <Text className="text-red-500 text-xs mb-2">
                      {errors.password}
                    </Text>
                  )}
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="bg-yellow-500 p-2 mt-4 flex items-center font-lg rounded-2xl"
                  >
                    <Text>Log In</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>
          <View className="w-3/4">
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              className="flex flex-row gap-2 items-center justify-center mt-4"
            >
              <Text className="text-white text-base font-semibold">
                New User?
              </Text>
              <Text className="text-yellow-500 font-semibold text-base underline">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
          <Text className="text-center text-base my-4 text-white font-semibold">
            <View className="border-b-2 border-yellow-500 p-2 mb-1 w-24" />
            Or <View className="border-b-2 border-yellow-500 p-2 mb-1 w-24" />
          </Text>
          <TouchableOpacity
            onPress={handleGuest}
            className="flex flex-row gap-2 items-center"
          >
            <Text className="text-white text-base font-semibold">Be a -</Text>
            <Text className="text-yellow-500 font-semibold text-base underline">
              Guest User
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
