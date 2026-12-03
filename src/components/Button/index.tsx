import React from "react";
import { style } from "./styles";
import { TouchableOpacity, TouchableOpacityProps, ActivityIndicator, StyleProp, ViewStyle, Text, useWindowDimensions } from 'react-native';
import { Ionicons } from "@expo/vector-icons";
import { Themes } from "../../global/themes";

type Props = TouchableOpacityProps & {
    text?: string,
    iconName?: React.ComponentProps<typeof Ionicons>["name"],
    iconSize?: number,
    iconColor?: string,
    fitToText?: boolean,
    textButtonWidth?: number,
    loading?: boolean,
    style?: StyleProp<ViewStyle>
}

export function Button({ text, iconName, iconSize = 35, iconColor = Themes.Colors.titColor, fitToText = false, textButtonWidth, loading = false, style: buttonStyle, ...rest }: Props) {
    const { width: windowWidth } = useWindowDimensions();
    const isIconMode = Boolean(iconName);
    const autoTextWidth = fitToText && text
        ? Math.min(windowWidth * 0.9, Math.max(120, text.length * 11 + 42))
        : undefined;
    const defaultTextWidth = Math.min(windowWidth * 0.9, 360);
    const resolvedTextWidth = !isIconMode ? textButtonWidth ?? autoTextWidth ?? defaultTextWidth : undefined;

    return (
        <TouchableOpacity
            {...rest}
            style={[style.button, isIconMode && style.iconButton, resolvedTextWidth ? { width: resolvedTextWidth } : undefined, buttonStyle]}
            activeOpacity={0.6}
        >
            {loading ? (
                <ActivityIndicator color={iconColor} />
            ) : isIconMode ? (
                <Ionicons name={iconName} size={iconSize} color={iconColor} />
            ) : (
                <Text style={style.textButton}>{text}</Text>
            )}
        </TouchableOpacity>
    );
}