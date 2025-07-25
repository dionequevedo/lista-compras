import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },
    title: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333333",
    },
    description: {
        flex: 1,
        fontSize: 14,
        fontWeight: 600,
        color: "#666666",
    },
});