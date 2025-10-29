import React from "react";
import { View, Text } from "react-native";


export default function Contacts({navigation}) {
    return (
        <View style={{marginTop: 60}}>
            <View>
                <Text>Nome: Joao</Text>
                <Text>Telefone: (11) 999999-999999</Text>
                <Text
                    onPress={() => navigation.navigate('Informations')}
                >Information...</Text> 
            </View>
            <View>
                <Text>Nome: Joao</Text>
                <Text>Telefone: (11) 999999-999999</Text>
                <Text
                    onPress={() => navigation.navigate('Informations')}
                    >Information...</Text> 
            </View>
                       
        </View>
    );
}