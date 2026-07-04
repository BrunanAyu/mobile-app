import { View, Text } from "react-native";
import react from "react";
import { Link } from "expo-router";

const SignIn = () => {
  return (
    <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-xl font-bold text-success">SignIn</Text>
        <Link href="/(auth)/sign-up" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
          Go to Sign Up
        </Link>
    </View>
    
  );
}

export default SignIn;

