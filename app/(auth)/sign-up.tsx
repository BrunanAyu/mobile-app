import { View, Text } from "react-native";

import { Link } from "expo-router";

const SignUP= () => {
  return (
    <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-xl font-bold text-success">Sign Up</Text>
        <Link href="/(auth)/sign-in" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
          Go to Sign In
        </Link>
    </View>
    
  );
}

export default SignUP;

