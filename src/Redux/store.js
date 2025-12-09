import { configureStore } from "@reduxjs/toolkit"
import userStateSlice from "./userStateSlice"

const store = configureStore({
    reducer: {
        userState: userStateSlice,
    },
})

export default store