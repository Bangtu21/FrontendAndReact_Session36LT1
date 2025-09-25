import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import type { Task } from "../../utils/types";

export const getAllTask = createAsyncThunk("getAllTask", async () => {
    try {
        const response = await axios.get("http://localhost:8080/tasks")
        console.log(22, response);
        return response.data
    } catch (error) {
        console.log("err", error);
    }
})

export const addTask = createAsyncThunk("addTask", async (newTask: Task) => {
    const response = await axios.post("http://localhost:8080/tasks", newTask);
    return response.data;
});

export const deleteTask = createAsyncThunk("deleteTask", async (id: number) => {
    await axios.delete(`http://localhost:8080/tasks/${id}`);
    return id;
}
);

export const updateTask = createAsyncThunk("updateTask", async (updatedTask: Task) => {
    const response = await axios.put(`http://localhost:8080/tasks/${updatedTask.id}`, updatedTask);
    return response.data;
}
);

const taskManager = createSlice({
    name: "taskManager",
    initialState: {
        task: [] as Task[],
        loading: false
    },

    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getAllTask.pending, (state) => {
                console.log("Đang xử lý");
                state.loading = true;
            })

            .addCase(getAllTask.fulfilled, (state, action) => {
                console.log("Xử lý thành công", action);
                state.loading = false;
                state.task = action.payload
            })

            .addCase(addTask.fulfilled, (state, action) => {
                state.task.push(action.payload);
            })

            .addCase(deleteTask.fulfilled, (state, action) => {
                state.task = state.task.filter((t) => t.id !== action.payload);
            })

            .addCase(updateTask.fulfilled, (state, action) => {
                const index = state.task.findIndex((t) => t.id === action.payload.id);
                if (index !== -1) {
                    state.task[index] = action.payload;
                }
            })

    }
})

export const {setLoading} = taskManager.actions

export default taskManager.reducer