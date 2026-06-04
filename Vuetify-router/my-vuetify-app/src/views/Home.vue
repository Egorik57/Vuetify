<!-- src/views/Home.vue -->
<template>
  <div>
    <h1 class="mb-4">📝 Мои задачи</h1>
    
    <!-- ФОРМА ДОБАВЛЕНИЯ (была потеряна, теперь вернули) -->
    <v-card class="mb-4 pa-4">
      <v-text-field
        v-model="newTask"
        label="Новая задача"
        outlined
        clearable
        @keyup.enter="addNewTask"
        append-inner-icon="mdi-plus"
        @click:append-inner="addNewTask"
      ></v-text-field>
    </v-card>

    <!-- Список задач -->
    <v-list>
      <v-list-item 
        v-for="task in tasks" 
        :key="task.id"
        @click="goToTask(task.id)"
        style="cursor: pointer"
      >
        <template v-slot:prepend>
          <v-checkbox 
            v-model="task.completed" 
            hide-details 
            @click.stop
          ></v-checkbox>
        </template>

        <v-list-item-title :class="{ done: task.completed }">
          {{ task.text }}
        </v-list-item-title>

        <template v-slot:append>
          <v-btn 
            icon 
            color="error" 
            @click.stop="deleteTask(task.id)"
          >
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-list-item>
    </v-list>

    <!-- Пустое состояние -->
    <v-card v-if="tasks.length === 0" class="pa-8 text-center">
      <v-icon size="64" color="grey">mdi-clipboard-text-outline</v-icon>
      <p class="text-h6 mt-4">Нет задач</p>
      <p class="text-grey">Добавьте первую задачу!</p>
    </v-card>

    <!-- Статистика -->
    <v-card class="mt-4 pa-3">
      <v-row>
        <v-col class="text-center">
          <div class="text-h5">{{ tasks.length }}</div>
          <div>Всего</div>
        </v-col>
        <v-col class="text-center">
          <div class="text-h5 text-success">{{ completedCount }}</div>
          <div>Выполнено</div>
        </v-col>
        <v-col class="text-center">
          <div class="text-h5 text-warning">{{ tasks.length - completedCount }}</div>
          <div>Осталось</div>
        </v-col>
      </v-row>
    </v-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTodo } from '../composables/useTodo.js'

const router = useRouter()
const { tasks, completedCount, addTask, deleteTask } = useTodo()
const newTask = ref('')

// ДОБАВЛЯЕМ ЗАДАЧУ (исправлено)
const addNewTask = () => {
  if (newTask.value.trim()) {
    addTask(newTask.value)
    newTask.value = ''
  }
}

const goToTask = (id) => {
  router.push(`/task/${id}`)
}
</script>

<style scoped>
.done {
  text-decoration: line-through;
  opacity: 0.7;
}
</style>