import { createNativeStackNavigator } from "@react-navigation/native-stack"
import Timer from "../views/StackNavigator/Timer"
import CustomTimer from "../views/StackNavigator/CustomTimer"
import SplashScreen from "../views/StackNavigator/SplashScreen"
import TabRoute from "./TabRoute"
import ExercicesList from "../views/StackNavigator/ExercicesList"
import Exercice from "../views/StackNavigator/Exercice"
import Name from "../views/StackNavigator/Name"
import LoginPage from "../views/StackNavigator/Login"
import RegisterPage from "../views/StackNavigator/Register"
import ForgotPage from "../views/StackNavigator/ForgotScreen"
import MemoryGame from "../views/StackNavigator/Games/MemoryGame"
import SequencyGame from "../views/StackNavigator/Games/SequencyGame"
import Ranking from "../views/StackNavigator/Ranking"
import GamesList from "../views/StackNavigator/GamesList"

const Stack = createNativeStackNavigator()

getScreens = () => {
    const screens = [
        {name: "SplashScreen", component: SplashScreen},
        {name: "Name", component: Name},
        {name: "TabRoute", component: TabRoute},
        {name: "Timer", component: Timer},
        {name: "CustomTimer", component: CustomTimer},
        {name: "ExercicesList", component: ExercicesList},
        {name: "Exercice", component: Exercice},
        {name: "LoginPage", component: LoginPage},
        {name: "RegisterPage", component: RegisterPage},
        {name: "ForgotPage", component: ForgotPage},
        {name: "MemoryGame", component: MemoryGame},
        {name: "SequencyGame", component: SequencyGame},
        {name: "Ranking", component: Ranking},
        {name: "GamesList", component: GamesList}
    ]

    return screens.map((screen, index) => <Stack.Screen key={index} name={screen.name} component={screen.component} />)
}

export default props => {
    return (
        <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
            {getScreens()}
        </Stack.Navigator>
    )
}