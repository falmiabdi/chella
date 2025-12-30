import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "@/services/api";
import type { RootState } from "@/store/store";

interface Task {
  id: string;
  title: string;
  rewardAmount: number;
  taskDate: string;
  completed: boolean;
}

interface CompleteTaskResponse {
  updatedTask: Task;
}
//step state inni irra jiru add baasu
interface TasksState {
  tasks: Task[];
  loading: boolean;
  completedTasks:Task[];
  completingTaskId: string | null;
  error: string | null;
}

//step 2 intializes the data
const initialState: TasksState = {
  tasks: [],
  loading: false,
  completedTasks:[],
  completingTaskId: null,
  error: null,
};
// daily task aragchuu
export const getTodaysTask = createAsyncThunk<Task[]>(
  "tasks/getTodaysTask",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/tasks/get-today-tasks");
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Fetch failed");
    }
  }
);

export const completeTask = createAsyncThunk<CompleteTaskResponse, string>(
  "tasks/completeTask",
  async (taskId, { rejectWithValue }) => {
    try {
      const res = await api.patch(`/tasks/complete-task/${taskId}`);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Complete failed");
    }
  }
);
//step 3 create asynthunkcompleted task 
export const myCompletedTask = createAsyncThunk(
  "tasks/get-my-completed",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get("/tasks/get-my-completed-tasks");
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Complete failed");
    }
  }
);

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(getTodaysTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getTodaysTask.fulfilled,
        (state, action: PayloadAction<Task[]>) => {
          state.loading = false;
          state.tasks = action.payload;
        }
      )
      .addCase(getTodaysTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Complete task
      .addCase(completeTask.pending, (state, action) => {
        state.completingTaskId = action.meta.arg;
      })
      .addCase(completeTask.fulfilled, (state, action) => {
        state.completingTaskId = null;

        const taskId = action.meta.arg;

        const task = state.tasks.find((t) => t.id === taskId);
        if (task) {
          task.completed = true;
        }
      })

      .addCase(completeTask.rejected, (state, action) => {
        state.completingTaskId = null;
        state.error = action.payload as string;
      })
      //step 4 getCompletedTask extra Reducers 


      .addCase(myCompletedTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(myCompletedTask.fulfilled, (state, action) => {
        state.loading = false;
        state.completedTasks = action.payload;
      })
      .addCase(myCompletedTask.rejected,(state,action)=>{
        state.loading=false;
        state.error=action.payload as string ;
      });
  },
});

export default tasksSlice.reducer;

// Selectors

export const selectmyCompletdTask=(state:RootState)=>state.tasks.completedTasks;
export const selectTasks = (state: RootState) => state.tasks.tasks;
export const selectTasksLoading = (state: RootState) => state.tasks.loading;
export const selectTasksError = (state: RootState) => state.tasks.error;
