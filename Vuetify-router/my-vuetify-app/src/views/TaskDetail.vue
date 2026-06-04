<!-- src/views/TaskDetail.vue -->
<template>
  <div>
    <v-btn @click="goBack" class="mb-4" color="primary" variant="tonal">
      <v-icon left>mdi-arrow-left</v-icon>
      Назад
    </v-btn>

    <v-card v-if="task" class="pa-4">
      <v-card-title class="d-flex align-center">
        <v-checkbox v-model="task.completed" hide-details class="mr-3"></v-checkbox>
        <span :class="{ done: task.completed }" class="text-h5">
          {{ task.text }}
        </span>
      </v-card-title>

      <v-divider class="my-4"></v-divider>

      <v-card-text>
        <p><strong>ID задачи:</strong> {{ task.id }}</p>
        <p><strong>Дата создания:</strong> {{ formattedDate }}</p>
        <p><strong>Статус:</strong> 
          <v-chip :color="task.completed ? 'success' : 'warning'" small>
            {{ task.completed ? 'Выполнена ✅' : 'В процессе 🔄' }}
          </v-chip>
        </p>
      </v-card-text>

      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="error" @click="deleteAndGoBack" variant="tonal">
          <v-icon left>mdi-delete</v-icon>
          Удалить задачу
        </v-btn>
      </v-card-actions>
    </v-card>

    <v-card v-else class="pa-8 text-center">
      <v-icon size="64" color="grey">mdi-alert-circle</v-icon>
      <p class="text-h6 mt-4">Задача не найдена</p>
      <v-btn @click="goBack" color="primary">Вернуться</v-btn>
    </v-card>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTodo } from '../composables/useTodo.js'

const route = useRoute()
const router = useRouter()
const { tasks } = useTodo()

const taskId = Number(route.params.id)
const task = computed(() => tasks.value.find(t => t.id === taskId))

const formattedDate = computed(() => {
  if (!task.value) return ''
  return new Date(task.value.id).toLocaleString('ru-RU')
})

const goBack = () => {
  router.push('/')
}

const deleteAndGoBack = () => {
  tasks.value = tasks.value.filter(t => t.id !== taskId)
  router.push('/')
}
</script>

<style scoped>
.done {
  text-decoration: line-through;
  opacity: 0.7;
}
</style>