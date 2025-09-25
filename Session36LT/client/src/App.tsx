import { useDispatch, useSelector } from 'react-redux';
import FilterControls from './components/FilterControls';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskItem';
import { useEffect, useState } from 'react';
import { addTask, deleteTask, getAllTask, setLoading, updateTask } from './store/slice/taskManager';
import type { Task } from './utils/types';
import Loading from './components/Loading';

const App = () => {
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    search: '',
  });

  const result = useSelector((data: any) => {
    console.log(111111, data);
    return data.taskMa.task
  })

  const loading = useSelector((data: any) => {
    return data.taskMa.loading
  })

  const dispatch: any = useDispatch();

  useEffect(() => {
    dispatch(setLoading(true));
    setTimeout(() => {
      dispatch(getAllTask());
      dispatch(setLoading(false));
    }, 2000);
  }, [dispatch])

  const handleAdd = (taskName: string, priority: 'low' | 'medium' | 'high') => {
    const newTask: Task = {
      id: Date.now(),
      taskName,
      completed: false,
      priority,
    };
    dispatch(addTask(newTask));
  };

  const handleToggle = (id: number) => {

  };

  const handleDelete = (id: number) => {
    const task = result.find((t: Task) => t.id === id);
    if (task) {
      const confirmDelete = window.confirm(`Bạn có chắc muốn xóa công việc "${task.taskName}" không?`);
      if (confirmDelete) {
        dispatch(deleteTask(id));
      }
    }
  };

  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const handleUpdate = (updatedTask: Task) => {
    dispatch(updateTask(updatedTask));
    setEditingTask(null);
  };

  // ==========================================================================================

  const filteredTasks = result.filter((task: Task) => {
    // lọc theo tên
    if (filters.search.trim() !== '' && !task.taskName.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }

    return true;
  });

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">📝 Task Manager</h1>
      <TaskForm onAdd={handleAdd} tasks={result} onUpdate={handleUpdate} editingTask={editingTask} />
      <FilterControls
        status={filters.status}
        priority={filters.priority}
        search={filters.search}
        onStatusChange={(status) => setFilters({ ...filters, status })}
        onPriorityChange={(priority) => setFilters({ ...filters, priority })}
        onSearchChange={(search) => setFilters({ ...filters, search })}
      />
      <div>
        {loading ? (
          <div style={{display:"flex", justifyContent:"center", alignItems:"center"}}>
            <Loading></Loading>
          </div>
        ) : (
          filteredTasks.map((item: Task) => (
            <TaskItem
              key={item.id}
              id={item.id}
              taskName={item.taskName}
              completed={item.completed}
              priority={item.priority}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={setEditingTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default App;
