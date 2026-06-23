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
import signupValidationSchema from "@/lib/signupValidationSchema";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { db, auth } from "@/config/firebaseConfig";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const router = useRouter();

  const handleGuest = async () => {
    await AsyncStorage.setItem("isGuest", "true");
    router.push("/home");
  };
  async function handleSubmit(values: {
    email: string;
    password: string;
    name: string;
  }) {
    try {
      const userCredentials = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password,
      );
      
      const user = userCredentials.user;
      await setDoc(doc(db, "users", user.uid), {
        name: values.name,
        email: values.email,
        createdAt: new Date(),
      });

      await AsyncStorage.setItem("userEmail", values.email);
      await AsyncStorage.setItem("isGuest", "false");

      router.push("/home");
    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        Alert.alert("Signup Failed!", "Email is Allready in Use", [
          { text: "Ok" },
        ]);
      } else {
        Alert.alert(
          "Signup Error",
          "An unexpected error occurred. Please try again later.",
          [{ text: "Ok" }],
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
              initialValues={{ email: "", password: "", name: "" }}
              validationSchema={signupValidationSchema}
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
                  <Text className="text-[#f49b33] mt-4 mb-2">Name</Text>
                  <TextInput
                    onChangeText={handleChange("name")}
                    value={values.name}
                    onBlur={handleBlur("name")}
                    className="border h-10 border-white text-white p-2 rounded-xl"
                  />
                  {touched.name && errors.name && (
                    <Text className="text-red-500 text-xs mb-2">
                      {errors.name}
                    </Text>
                  )}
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
                    className="bg-yellow-500 p-2 mt-4 flex items-center rounded-2xl"
                  >
                    <Text>Sign Up</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>
          <View className="w-3/4">
            <TouchableOpacity
              onPress={() => router.push("/login")}
              className="flex flex-row gap-2 items-center justify-center mt-4"
            >
              <Text className="text-white text-base font-semibold">
                Allready a User?
              </Text>
              <Text className="text-yellow-500 font-semibold text-base underline">
                Log In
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
