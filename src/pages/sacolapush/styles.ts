import { Dimensions, StyleSheet} from "react-native";
import { Themes } from "../../global/themes";

export const style = StyleSheet.create({ 
    container:{
        flex:1,
        backgroundColor: Themes.Colors.bkgColor,        
        alignItems:'center',
    },
    header:{
        width:'100%',
        height:Dimensions.get('window').height/10,
        backgroundColor:Themes.Colors.bkgColor,
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        paddingHorizontal:20,  
    },
    boxList:{
        flex:1,
        width:'100%',
        padding:20,
    },    
    button:{
        height:46,
        minWidth:46,
        backgroundColor:Themes.Colors.buttoncolor,
        padding:5,
        borderRadius:10,   
        justifyContent:'center',
        alignItems:'center',
    },
    containerInput:{
      width:"100%",
      height:Dimensions.get('window').height/8,
      gap:5,
      display: 'flex',
      padding:15,
      flexDirection: 'column',
      alignItems : "flex-start"

    },
    inputGeneric :{
      width:"95%",
      height:"100%",
      backgroundColor: Themes.Colors.secondary,
      borderRadius:15,
      paddingHorizontal:5, 
      borderWidth: 2,
      borderColor: "transparent",
      fontSize: 18,
    },
    actionsRow: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
        marginTop: 16,
    },
    actionButton: {
        flex: 1,
        width: undefined,
    },
    boxInput:{
        width:'80%'
    },
    card:{
        width:'100%',
        minHeight:60,
        backgroundColor:'#FFF',
        marginTop:6,
        borderRadius:10,
        justifyContent:'center',
        padding:10,
        borderWidth:1,
        borderColor:Themes.Colors.lightGray
    },
    rowCard:{
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between'
    },
    titleCard:{
        fontSize:16,
        fontWeight:'bold'
    },
    descriptionCard:{
        color:Themes.Colors.gray
    },
    rowCardLeft:{
        width:'70%',
        flexDirection:'row',
        gap:10,
        alignItems:'center'
    },
    btnText:{
        color: Themes.Colors.TitleColor,
        fontSize:16,
        fontWeight:"600",
        width: 150,
    },   
})