import { Buffer } from 'buffer';
global.Buffer = global.Buffer || Buffer;

import i18n from './components/i18n';
import { WalletProvider, walletContext } from './components/walletContext'

import configScreen from './components/configScreen';
import InicioScreen from './components/inicioScreen';
import HomeScreen from './components/homeScreen';

import { useTranslation } from 'react-i18next';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AntDesign, Entypo, Ionicons, SimpleLineIcons } from 'react-native-vector-icons'


const Tab = createBottomTabNavigator();


export default function App() {

  return (
    <WalletProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1518e7ff',
            borderTopWidth: 0,
            height: 60,
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#ccc',
          tabBarLabelStyle: {
            fontSize: 14,
            fontWeight: 'bold',
          },
        }}>

          <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => (<Entypo name='wallet' color={'white'} size={24} />) }} />
          <Tab.Screen name="Início" component={InicioScreen} options={{ tabBarIcon: () => (<Entypo name='home' color={'white'} size={24} />) }} />
          <Tab.Screen name="Config" component={configScreen} options={{ tabBarIcon: () => (<Ionicons name='settings' color={'white'} size={24} />) }} />
        </Tab.Navigator>
      </NavigationContainer>
    </WalletProvider>
  )
}

