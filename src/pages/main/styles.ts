import { StyleSheet,Dimensions} from "react-native";
import { Themes } from "../../global/themes";

export const style = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor: Themes.Colors.bkgColor,
    },
    boxTop:{
        flex:1,
        marginTop:100,
        alignItems:'center',
        justifyContent:'center',
        height: Dimensions.get('window').height/10,
    },
    boxMid:{
        flex:1,
//        flexDirection:'row',        
        width: '100%',
        height: Dimensions.get('window').height/10,
        alignItems:'center',
        padding:20,
        gap:40,
    },
    txtTitle:{
        fontSize:60,
        height:"auto",
        fontFamily: Themes.Fonts.fntTitle,
        color: Themes.Colors.txtColor,
    },
    txtSubtitle:{
        fontSize:25,
        fontWeight:"500",
        color: Themes.Colors.txtColor,
    },
})
