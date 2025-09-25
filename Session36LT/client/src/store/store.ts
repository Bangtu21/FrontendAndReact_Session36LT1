import { configureStore } from "@reduxjs/toolkit";
import taskManager from "./slice/taskManager"

export const store = configureStore({
    reducer: {
        taskMa: taskManager
    }
});


