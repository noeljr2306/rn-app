import { offers } from "@/constants";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  return (
    <SafeAreaView>
      <FlatList
        data={offers}
        renderItem={({ item, index }) => {
          return (
            <View>
              <Pressable className="bg-amber-600 p-5 rounded-xl m-5">
                <Text>{item.title}</Text>
              </Pressable>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}
