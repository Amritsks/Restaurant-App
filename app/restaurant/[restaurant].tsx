import {
  View,
  Text,
  Image,
  Platform,
  ScrollView,
  Dimensions,
  FlatList,
  ListRenderItem,
  Linking,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/config/firebaseConfig";
import Ionicons from "@expo/vector-icons/Ionicons";
import DatePickerComponent from "@/components/restaurant/DatePickerComponent";
import GuestPickerComponenet from "@/components/restaurant/GuestPickerComponenet";
import FindSlot from "@/components/restaurant/FindSlot";

type CarouselItem = {
  images: string[];
};
type Restaurant = {
  name: string;
  address: string;
  image: string;
  opening: string;
  closing: string;
};

type Slot = {
  time: string;
};

export default function Restaurant() {
  const { restaurant } = useLocalSearchParams();
  const flatlistRef = useRef<FlatList<any> | null>(null);
  const windowwidth = Dimensions.get("window").width;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [restaurantData, setRestaurantData] = useState<Restaurant | null>(null);
  const [slotsData, setSlotsData] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [carouselData, setCarouselData] = useState<CarouselItem[]>([]);
  const [date, setDate] = useState(new Date());
  const [selectedNumber, setSelectedNumber] = useState(2);

  const handleNextImage = () => {
    const carouselLength = carouselData[0]?.images.length;
    if (currentIndex < carouselLength - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      flatlistRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }

    if (currentIndex == carouselLength - 1) {
      const nextIndex = 0;
      setCurrentIndex(nextIndex);
      flatlistRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }
  };

  const handlePrevImage = () => {
    const carouselLength = carouselData[0]?.images.length;
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      flatlistRef.current?.scrollToIndex({
        index: prevIndex,
        animated: true,
      });
    }

    if (currentIndex == 0) {
      const prevIndex = carouselLength - 1;
      setCurrentIndex(prevIndex);
      flatlistRef.current?.scrollToIndex({
        index: prevIndex,
        animated: true,
      });
    }
  };

  const carouselItem: ListRenderItem<string> = ({ item }) => {
    return (
      <View
        style={{ width: windowwidth - 2, position: "relative" }}
        className="h-64"
      >
        <View
          style={{
            position: "absolute",
            top: "50%",
            backgroundColor: "rgba(0,0,0,0.6)",
            borderRadius: 50,
            padding: 5,
            zIndex: 10,
            right: "10%",
          }}
        >
          <Ionicons
            onPress={handleNextImage}
            name="arrow-forward"
            size={24}
            color="white"
          />
        </View>
        <View
          style={{
            position: "absolute",
            top: "50%",
            backgroundColor: "rgba(0,0,0,0.6)",
            borderRadius: 50,
            padding: 5,
            zIndex: 10,
            left: "2%",
          }}
        >
          <Ionicons
            onPress={handlePrevImage}
            name="arrow-back"
            size={24}
            color="white"
          />
        </View>
        <View
          style={{
            position: "absolute",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
            left: "50%",
            transform: [{ translateX: -50 }],
            zIndex: 10,
            bottom: 15,
          }}
        >
          {carouselData[0]?.images?.map((_, i) => (
            <View
              key={i}
              className={`bg-white h-2 w-2 ${
                i == currentIndex && "h-3 w-3"
              }p-1 mx-1 rounded-full`}
            />
          ))}
        </View>
        <Image
          source={{ uri: item }}
          style={{
            opacity: 0.5,
            backgroundColor: "black",
            justifyContent: "center",
            marginRight: 20,
            marginLeft: 5,
            borderRadius: 25,
          }}
          className="h-64"
        />
      </View>
    );
  };

  const getRestaurantData = async () => {
    try {
      const restaurantQuery = query(
        collection(db, "restaurant-list"),
        where("name", "==", restaurant),
      );
      const restaurantSnapshot = await getDocs(restaurantQuery);
      if (restaurantSnapshot.empty) {
        console.log("No matching restaurant found");
        return;
      }

      for (const doc of restaurantSnapshot.docs) {
        const restaurantData = doc.data() as Restaurant;
        setRestaurantData(restaurantData);

        const carouselQuery = query(
          collection(db, "carousel-list"),
          where("res_id", "==", doc.ref),
        );
        const carouselSnapshot = await getDocs(carouselQuery);
        const carouselImage: any = [];
        if (carouselSnapshot.empty) {
          console.log("No Carousel Found");
          return;
        }
        carouselSnapshot.forEach((carouselDoc) => {
          carouselImage.push(carouselDoc.data());
        });
        setCarouselData(carouselImage);

        const slotsQuery = query(
          collection(db, "slot-list"),
          where("ref_id", "==", doc.ref),
        );
        const slotsSnapshot = await getDocs(slotsQuery);
        const slotsImage: any = [];
        if (slotsSnapshot.empty) {
          console.log("No Snapshots Found");
        }
        slotsSnapshot.forEach((slotsDoc) => {
          slotsImage.push(slotsDoc.data());
        });
        setSlotsData(slotsImage[0]?.slot);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getRestaurantData();
  }, []);

  const handleLocation = async () => {
    const url =
      "https://www.google.com/maps/place/darjeeling/data=!4m2!3m1!1s0x39e42e654cf501bb:0x4175555979d4702a?sa=X&ved=1t:155783&ictx=111";
    const supportUrl = await Linking.canOpenURL(url);

    if (supportUrl) {
      await Linking.openURL(url);
    } else {
      console.log("Location Not Found");
    }
  };
  return (
    <SafeAreaView
      style={[
        { backgroundColor: "#2b2b2b" },
        Platform.OS === "android" && { paddingBottom: 55 },
        Platform.OS === "ios" && { paddingBottom: 20 },
      ]}
    >
      <ScrollView className="h-full">
        <View className="flex-1 my-2 p-2">
          <Text className="text-[#f49b33] text-xl mr-2 font-semibold">
            {restaurant}
          </Text>
          <View className="border-b border-[#f49b33] " />
        </View>
        <View className="h-64 max-w-[90%] mx-2 rounded-md flex">
          <FlatList
            ref={flatlistRef}
            data={carouselData[0]?.images || []}
            renderItem={carouselItem}
            horizontal
            scrollEnabled={false}
            style={{ borderRadius: 25 }}
          />
        </View>
        <View className="flex mt-2 p-2 flex-row">
          <Ionicons
            name="location-sharp"
            size={26}
            onPress={handleLocation}
            color={"#f49b33"}
            className="mt-2"
          />
          <Text className="max-w-[75%] text-white p-1">
            {restaurantData?.address} {""}| {""}
            <Text
              onPress={handleLocation}
              className="underline text-[#f49b33] italic"
            >
              Get Location
            </Text>
          </Text>
        </View>
        <View className="flex  p-2 flex-row">
          <Ionicons
            name="time"
            size={24}
            color={"#f49b33"}
            className="mt-2 pl-1"
          />
          <Text className="max-w-[50%] text-white p-2">
            {restaurantData?.opening} - {restaurantData?.closing}
          </Text>
        </View>
        <View className="flex flex-1 border m-2 p-2 border-[#b49b33] rounded-lg ">
          <View className="flex-1 flex-row m-2 p-2 justify-end items-center">
            <View className="flex-1 flex-row gap-2">
              <Ionicons name="calendar" size={20} color={"#f49b33"} />
              <Text className="text-white text-base mx-2">
                Select Booking Date
              </Text>
            </View>
            <DatePickerComponent date={date} setDate={setDate} />
          </View>
          <View className="flex-1 flex-row m-2 p-2 bg-[#474747] border-[#474747 ] justify-end items-center">
            <View className="flex-1 flex-row gap-2">
              <Ionicons name="people" size={20} color={"#f49b33"} />
              <Text className="text-white text-base mx-2">
                Select Number of Guests
              </Text>
            </View>
            <GuestPickerComponenet
              selectedNumber={selectedNumber}
              setSelectedNumber={setSelectedNumber}
            />
          </View>
        </View>
        <View className="flex-1">
          <FindSlot
           restaurant = {restaurant}
            date={date}
            selectedNumber={selectedNumber}
            slots={slotsData}
            selectedSlot={selectedSlot}
            setSelectedSlot={setSelectedSlot}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
