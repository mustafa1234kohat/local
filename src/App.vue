<template>
  <div class="flex">
    <!-- Sidebar -->
    <div
      class="bg-yellow-600 transition-all p-3 duration-500 ease-in-out h-[100vh] overflow-hidden flex justify-between flex-col pb-[4%]"
      :class="showSidebar ? ' w-80' : ' w-12'"
    >
      <div @click="collapseSidebar" class="cursor-pointer">
        <i class="fa-solid fa-bars-staggered"></i>
      </div>

      <menus v-show="showSidebar" class="flex flex-col justify-center sidebarMenu" />

      <div class="flex flex-col gap-3">
        <i class="fa-regular fa-comments"></i><i class="fa-brands fa-x-twitter"></i
        ><i class="fa-brands fa-instagram"></i>
      </div>
    </div>

    <!-- Main -->
    <div :class="showSidebar ? 'w-full' : 'w-full'" class="bg-gray-800 px-[5%]">
      <div class="p-3 flex items-center">
        <Header class="text-white" title="Chiar" />
      </div>
      <!-- <div class="p-3">
        <div style="display: flex; gap: 10px">
          <EmployeeCard
            v-for="(value, index) in data"
            :name="value.name"
            :department="value.department"
            :salary="value.salary"
            :index="index"
            v-on:delete="deletedata"
          />
        </div>
      </div> -->
      <div>
        <HeroSection  />
      </div>
      <AboutSection />
    </div>
    
  </div>
</template>

<script setup>
import Header from "./components/Header.vue";
import EmployeeCard from "./components/EmployeeCard.vue";
import AboutSection from "./components/AboutSection.vue";

import Menus from "./components/Nav.vue";

import { ref } from "vue";

const employees = [
  { name: "John", department: "Web Designer", salary: 200 },
  { name: "Sarah", department: "Frontend Developer", salary: 300 },
  { name: "Michael", department: "Backend Developer", salary: 400 },
  { name: "Emily", department: "UI/UX Designer", salary: 250 },
];
const data = ref(employees);

const deletedata = (index) => {
  console.log(data.value);
  console.log(index);
  data.value.splice(index, 1);
};
const showSidebar = ref(true);

const collapseSidebar = () => {
  showSidebar.value = !showSidebar.value;
};
</script>
<script>
import HeroSection from "./components/HeroSection.vue";
export default {
  components: {
    HeroSection,
  },
  methods: {
    nextImage() {
      console.log("dklfjldkfj");
    },
  },
};
</script>
<style scoped>
.sidebarMenu {
  color: black;
}
</style>
