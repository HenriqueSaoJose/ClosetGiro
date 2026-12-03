import React from "react";
import { Text, View, ViewStyle, TextStyle, StyleProp } from "react-native";
import { style } from "./styles";

type Props = {
    text: string,
    containerStyle?: StyleProp<ViewStyle>,
    textStyle?: StyleProp<TextStyle>
}

export function Label({ text, containerStyle, textStyle }: Props) {
    return (
        <View style={[style.container, containerStyle]}>
            <Text style={[style.text, textStyle]}>{text}</Text>
        </View>
    );
}
