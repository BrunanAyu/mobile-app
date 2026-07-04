import "@/global.css"
import { Link } from "expo-router";
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link href="/onBoarding" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
        Go to OnBoarding
      </Link>
      <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
        Go to SignIn
      </Link>
      <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
        Go to Sign Up
      </Link>
      <Link href="/(tabs)/subscriptions" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
        Spotify Subscriptions
      </Link>
      <Link href={{pathname: "/subscriptions/[id]", params: {id: "claude"}}} className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
        Claude max subscription
      </Link>
    </View>
  );
}