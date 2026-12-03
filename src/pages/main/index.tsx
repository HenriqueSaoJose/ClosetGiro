import React from "react";
import { View, Text } from "react-native";
import { style } from "./styles";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Button } from "../../components/Button";

export default function Main (){
    const navigation = useNavigation<NavigationProp<any>>();
    return(
        <View style={style.container}>
            <View style={style.boxTop}>
                <Text style={style.txtTitle}>Moda Intíma</Text>
                <Text style={style.txtSubtitle}>Controle de sacolas</Text>
            </View>
            <View style={style.boxMid}> 
                <Button 
                    text="Sacola Push"
                    onPress={() => navigation.navigate('SacolaPush')} 
                />

                <Button 
                    text="Sacola Pull"
                    onPress={() => navigation.navigate('SacolaPull')} 
                />
            </View>
            <View style={style.boxMid}> 
                <Button 
                    iconName="person-add-outline"
                    iconSize={32}
                    onPress={() => navigation.navigate('Cliente')} 
                />

                <Button 
                    iconName="pricetag-outline"
                    iconSize={32}
                    //onPress={() => navigation.navigate('SacolaPull')} 
                />

            </View>
        </View>
    )
}