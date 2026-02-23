import { StatusBar } from "react-native";
import AppNavigator from "./appNavigator/appNavigator";


export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000000" hidden={false} />
      <AppNavigator />
    </>
  );
}


