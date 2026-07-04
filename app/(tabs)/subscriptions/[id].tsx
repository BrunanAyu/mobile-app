import {View, Text} from "react-native";
import { Link, useLocalSearchParams } from "expo-router";

const SubscriptionDetails = () => {
    const {id} = useLocalSearchParams<{id: string}>();
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-success">Subscription Details: {id}</Text>
            <Link href="/(tabs)/subscriptions" className="mt-4 rounded bg-primary py-2 px-4 text-lg text-white">
                Go Back 
            </Link>
        </View>
    )
}

export default SubscriptionDetails;