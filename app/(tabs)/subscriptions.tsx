import { View, Text } from "react-native";
import react from "react";
import { Link } from "expo-router";

const subscriptions = () => {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">Subscriptions</Text>
        </View>
    );
}

export default subscriptions;