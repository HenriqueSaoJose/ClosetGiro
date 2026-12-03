import { StyleSheet } from "react-native";
import { Themes } from "../../global/themes";

export const style = StyleSheet.create({
    container: {
        minHeight: 46,
        borderWidth: 2,
        borderRadius: 10,
        paddingHorizontal: 12,
        justifyContent: "center",
    },
    text: {
        fontSize: 20,
        color: Themes.Colors.txtColor,
        fontFamily: Themes.Fonts.fntTitle,
    },
});
