import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import type { Task } from '../utils/types';

interface TaskFormProps {
  onAdd: (title: string, priority: 'low' | 'medium' | 'high') => void;
  onUpdate: (task: Task) => void;
  editingTask: Task | null;
  tasks: Task[];
}

const TaskForm: React.FC<TaskFormProps> = ({ onAdd, onUpdate, editingTask, tasks }) => {
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTaskName(editingTask.taskName);
      setPriority(editingTask.priority);
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }

    const isDuplicate = tasks.some(
      (t) => t.taskName?.toLowerCase() === taskName.trim().toLowerCase() && t.id !== editingTask?.id
    );
    if (isDuplicate) {
      setError('Tên công việc đã tồn tại');
      return;
    }

    if (editingTask) {
      onUpdate({ ...editingTask, taskName: taskName.trim(), priority });
    } else {
      onAdd(taskName.trim(), priority);
    }

    setTaskName('');
    setPriority('medium');
    setError('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md"
    >
      <TextField
        label="Công việc mới"
        variant="outlined"
        size="small"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        className="flex-1"
        error={!!error}
        helperText={error}
      />
      <FormControl size="small" className="w-36">
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" color="primary">
        {editingTask ? "Lưu" : "Thêm"}
      </Button>
    </form>
  );
};

export default TaskForm;
