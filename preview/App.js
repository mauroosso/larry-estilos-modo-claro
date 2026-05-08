// @ts-check
import { useState } from "react";
import { Pressable, StatusBar, StyleSheet, Text, View, useColorScheme } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeUIKitThemeProvider } from "@tecdata/native-ui-kit";
import { ComponentGallery } from "./components/ComponentGallery";

export default function App() {
  const systemScheme = useColorScheme();
  const [scheme, setScheme] = useState("system");
  const resolvedScheme = scheme === "system" ? systemScheme : scheme;

  return (
    <NativeUIKitThemeProvider scheme={scheme}>
      <SafeAreaView style={{ flex: 1, backgroundColor: resolvedScheme === "dark" ? "#191b1e" : "#fff" }}>
        <StatusBar
          barStyle={resolvedScheme === "dark" ? "light-content" : "dark-content"}
        />
        <View style={styles.toggleRow}>
          {["system", "light", "dark"].map((s) => (
            <Pressable
              key={s}
              onPress={() => setScheme(s)}
              style={[styles.toggleButton, scheme === s && styles.toggleButtonActive]}
            >
              <Text style={[styles.toggleText, scheme === s && styles.toggleTextActive]}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>
        <ComponentGallery />
      </SafeAreaView>
    </NativeUIKitThemeProvider>
  );
}

const styles = StyleSheet.create({
  toggleRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  toggleButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#555",
  },
  toggleButtonActive: {
    backgroundColor: "#5dabfa",
    borderColor: "#5dabfa",
  },
  toggleText: {
    color: "#999",
    fontSize: 14,
    fontWeight: "500",
  },
  toggleTextActive: {
    color: "#fff",
  },
});
