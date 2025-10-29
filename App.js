import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import Contacts from "./pages/Contacts";
import Informations from "./pages/Informations";
export default function App() {
  
  const Stack = createStackNavigator();
  
  return (
   <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Contacts" component={Contacts}/>
        <Stack.Screen name="Informations" component={Informations}/>
      </Stack.Navigator>
   </NavigationContainer>
  );
}


