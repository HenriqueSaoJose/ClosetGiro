import React, { useContext, useRef, useState } from "react";
import { View, Text, TextInput } from "react-native";
import { style } from "./styles";
import { Swipeable, TouchableOpacity } from 'react-native-gesture-handler';
import { Themes } from "../../global/themes";
import { PropCard, AuthContextType } from "../../global/Props";
import { AuthContextList } from "../../context/authContext_list";
import { Ball } from "../../components/Ball";
import { Flag } from "../../components/Flag";

import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { Label } from "../../components/Label";

export default function SacolaPush( ){

    const [cliente,setCliente] = useState("")
    const [telefone,setTelefone] = useState("")
    const [endereco,setEndereco] = useState("")

    const {taskList,handleDelete,handleEdit,filter} = useContext<AuthContextType>(AuthContextList)!;

    const swipeableRefs = useRef<(Swipeable | null)[]>([]);

    const navigation = useNavigation<NavigationProp<any>>();

    // const renderRightActions = () => (
    //     <View style={style.button}>
    //       {/* <AntDesign 
    //         name="delete"
    //         size={20}
    //         color={'#FFF'}
    //       /> */}
    //     </View>
    // );

    // const renderLeftActions = () => (
    //     <View style={[style.button,{backgroundColor:Themes.Colors.blueLight}]}>
    //         {/* <AntDesign 
    //             name="edit"
    //             size={20}
    //             color={'#FFF'}
    //         /> */}
    //     </View>
    // );

    // const handleSwipeOpen = (direction: string, item: PropCard, index: number) => {
    //     if (direction === 'right') {
    //         handleDelete(item)
    //         swipeableRefs.current[index]?.close();
    //     } else if (direction === 'left') {
    //         handleEdit(item)
    //         swipeableRefs.current[index]?.close();
    //     }
    // }

    // const _renderCard = (item:PropCard,index:number) =>{        
    //     const color  = item.flag === 'opcional'?Themes.Colors.blueLight:Themes.Colors.red
    //     return (
    //         <Swipeable  
    //             ref={(ref: any) => swipeableRefs.current[index] = ref as Swipeable | null} 
    //             key={item.item} 
    //             renderRightActions={renderRightActions} 
    //             renderLeftActions={renderLeftActions}
    //             onSwipeableOpen={(direction: string) => handleSwipeOpen(direction,item,index)}
                
    //         >
    //             <View style={style.card}>
    //                 <View style={style.rowCard}>
    //                     <View style={style.rowCardLeft}>
    //                         <Ball color={color} />
    //                         <View>
    //                             <Text style={style.titleCard}>{item.title}</Text>
    //                             <Text style={style.descriptionCard}>{item.description}</Text>
    //                             {/* <Text style={style.descriptionCard}>até {formatDateToBR(item.timeLimit)}</Text> */}
    //                         </View>
    //                     </View>
    //                     <Flag 
    //                         caption={item.flag || 'urgente'} 
    //                         color={color} 
    //                     />
    //                 </View>
    //             </View>
    //         </Swipeable >
    //     )
    // }
    
    return (
        <View style={style.container}>
            <View style={style.header}>
                <Label text="Sacola Push teste" />
                <Button 
                    iconName="arrow-undo-outline" 
                    onPress={() => navigation.navigate('Main')} 
                />
            </View>
            <View style={style.boxList}>

                <Input
                    title='Cliente :'
                    value={cliente}
                    onChangeText={setCliente}
                />

                <Input
                    title='Telefone :'
                    value={telefone}
                    placeholder='(19) 99999-9999'
                    onChangeText={setTelefone}
                />

                <Input
                    title='Endereço :'
                    value={endereco}
                    placeholder='Digite o endereço'
                    onChangeText={setEndereco}
                />

                <View style={style.actionsRow}>
                    <Button 
                        text="Finaliza"
                        style={style.actionButton}
                        onPress={() => navigation.navigate('Main')}     
                    />
                    <Button 
                        text="Adicionar Item"
                        style={style.actionButton}
                        onPress={() => navigation.navigate('AddItem')} 
                    />
                </View>

            </View>
        </View>
    )

}    
