// src/composables/useTodo.js
import { ref, computed, watch, onMounted } from 'vue'

export function useTodo() {
    const tasks = ref([])

    const loadTasks = () => {
        const saved = localStorage.getItem('todo-tasks')
        if (saved) {
            tasks.value = JSON.parse(saved)
        } else {
            tasks.value = [
                { id: 1, text: 'Выучить Vue', completed: false },
                { id: 2, text: 'Сделать To-Do лист', completed: false },
                { id: 3, text: 'Кликни на задачу для деталей', completed: false }
            ]
        }
    }

    const saveTasks = () => {
        localStorage.setItem('todo-tasks', JSON.stringify(tasks.value))
    }

    // ПРАВИЛЬНАЯ ФУНКЦИЯ addTask
    const addTask = (text) => {
        if (text && text.trim()) {
            tasks.value.push({
                id: Date.now(),
                text: text.trim(),
                completed: false
            })
            saveTasks()
            return true
        }
        return false
    }

    const deleteTask = (id) => {
        tasks.value = tasks.value.filter(t => t.id !== id)
        saveTasks()
    }

    const completedCount = computed(() => {
        return tasks.value.filter(t => t.completed).length
    })

    watch(tasks, () => {
        saveTasks()
    }, { deep: true })

    onMounted(() => {
        loadTasks()
    })

    return {
        tasks,
        addTask,
        deleteTask,
        completedCount
    }
}