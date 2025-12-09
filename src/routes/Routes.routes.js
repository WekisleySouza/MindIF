import React from "react"
import { NavigationContainer } from "@react-navigation/native"
import StackRoute from './StackRoute'

export default props => {
  return (
    <NavigationContainer>
      <StackRoute />
    </NavigationContainer>
  )
}