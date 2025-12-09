import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Settings from "../views/TabNavigator/Settings"
import Profile from "../views/TabNavigator/Profile/index.jsx"
import Tools from "../views/TabNavigator/Tools"
import IconTools from "../components/icons/IconTools"
import IconProfile from "../components/icons/IconProfile"
import IconSettings from "../components/icons/IconSettings"

const Tab = createBottomTabNavigator()

export default props => {
    return (
        <Tab.Navigator
            initialRouteName="Tools"
            screenOptions={( {route} ) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: "#3D3272",
                    borderTopWidth: 0,
                },
                tabBarLabel: () => {focused: false},
            })}
        >
            <Tab.Screen 
                name="Profile"
                component={Profile}
                options={{
                    tabBarIcon: ({focused}) => <IconProfile isFocused={focused} />
                }}
            />
            <Tab.Screen 
                name="Tools" 
                component={Tools}
                options={{
                    tabBarIcon: ({focused}) => <IconTools isFocused={focused} />
                }}
            />
            <Tab.Screen 
                name="Settings"
                component={Settings}
                options={{
                    tabBarIcon: ({focused}) => <IconSettings isFocused={focused} />
                }}
            />
        </Tab.Navigator>
    )
}