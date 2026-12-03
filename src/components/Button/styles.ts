import { StyleSheet } from "react-native";
import { Themes } from "../../global/themes";

export const style = StyleSheet.create({
    button:{
        height:50,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:Themes.Colors.btColor,
        borderRadius:40,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.29,
        shadowRadius: 4.65,

        elevation: 7,
    },
    iconButton: {
        width: 68,
    },
    textButton:{
        fontSize:16,
        color: Themes.Colors.titColor,
        fontWeight:'bold'
    },
})
