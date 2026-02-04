import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, Subtask } from '../../types';

interface TasksState {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    isRecording: boolean;
    currentTranscription: string;
}

const initialState: TasksState = {
    tasks: [],
    isLoading: false,
    error: null,
    isRecording: false,
    currentTranscription: '',
};

const tasksSlice = createSlice({
    name: 'tasks',
    initialState,
    reducers: {
        setTasks: (state, action: PayloadAction<Task[]>) => {
            state.tasks = action.payload;
        },
        addTask: (state, action: PayloadAction<Task>) => {
            state.tasks.unshift(action.payload);
        },
        updateTask: (state, action: PayloadAction<Task>) => {
            const index = state.tasks.findIndex(task => task.id === action.payload.id);
            if (index !== -1) {
                state.tasks[index] = action.payload;
            }
        },
        deleteTask: (state, action: PayloadAction<string>) => {
            state.tasks = state.tasks.filter(task => task.id !== action.payload);
        },
        toggleSubtask: (state, action: PayloadAction<{ taskId: string; subtaskId: string }>) => {
            const task = state.tasks.find(t => t.id === action.payload.taskId);
            if (task) {
                const subtask = task.subtasks.find(st => st.id === action.payload.subtaskId);
                if (subtask) {
                    subtask.completed = !subtask.completed;

                    // Update task status based on subtasks
                    const allCompleted = task.subtasks.every(st => st.completed);
                    const someCompleted = task.subtasks.some(st => st.completed);

                    if (allCompleted) {
                        task.status = 'completed';
                    } else if (someCompleted) {
                        task.status = 'in-progress';
                    } else {
                        task.status = 'pending';
                    }

                    task.updatedAt = new Date().toISOString();
                }
            }
        },
        addSubtask: (state, action: PayloadAction<{ taskId: string; subtask: Subtask }>) => {
            const task = state.tasks.find(t => t.id === action.payload.taskId);
            if (task) {
                task.subtasks.push(action.payload.subtask);
                task.updatedAt = new Date().toISOString();
            }
        },
        removeSubtask: (state, action: PayloadAction<{ taskId: string; subtaskId: string }>) => {
            const task = state.tasks.find(t => t.id === action.payload.taskId);
            if (task) {
                task.subtasks = task.subtasks.filter(st => st.id !== action.payload.subtaskId);
                task.updatedAt = new Date().toISOString();
            }
        },
        setRecording: (state, action: PayloadAction<boolean>) => {
            state.isRecording = action.payload;
        },
        setTranscription: (state, action: PayloadAction<string>) => {
            state.currentTranscription = action.payload;
        },
        clearTranscription: (state) => {
            state.currentTranscription = '';
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
    },
});

export const {
    setTasks,
    addTask,
    updateTask,
    deleteTask,
    toggleSubtask,
    addSubtask,
    removeSubtask,
    setRecording,
    setTranscription,
    clearTranscription,
    setLoading,
    setError,
} = tasksSlice.actions;

export default tasksSlice.reducer;
