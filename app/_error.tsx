import { Text, View } from "react-native";

export default function GlobalError({ error }: any) {
  console.log("🔥 GLOBAL ERROR:", error);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>APP CRASHED</Text>
      <Text>{String(error)}</Text>
    </View>
  );
}
