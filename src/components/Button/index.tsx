
import { TouchableOpacity, Text,TouchableOpacityProps } from "react-native";

import { styles } from "./styles";

export function Button({ title, onPress }: ButtonProps) {
    return (
        <TouchableOpacity
            style={styles.container}
            activeOpacity={0.7}
            onPress={onPress}
        >
            <Text style={styles.title}>{title}</Text>
        </TouchableOpacity>
    );
}
export type ButtonProps = {
    title: string;
    onPress: () => void;
};