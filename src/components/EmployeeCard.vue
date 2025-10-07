<template>
  <div class="border px-8 py-5 rounded shadow w-96 bg-gray-100">
    <h2>Name : {{ props.name }}</h2>
    <p>Department : {{ props.department }}</p>
    <p>Salary : {{ props.salary }}</p>
    <button
      class="border px-6 py-3 rounded cursor-pointer mt-3"
      @click="$emit('delete', props.index)"
    >
      Delete
    </button>
  </div>
</template>
<script setup>
name: "EmployeeCard";
const props = defineProps({
  name: String,
  department: String,
  salary: Number,
  index: Number,
});
</script>
