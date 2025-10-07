<template>
  <header id="home" class="flex justify-between items-center w-full" style="margin: auto">
    <router-link to="/" class="text-[20px]"
      ><span class="text-[30px]"> i</span>{{ props.title }}</router-link
    >
    <Nav />

    <div><CartBtn /></div>
  </header>
</template>

<script setup>
import Nav from "./Nav.vue";
const props = defineProps({
  title: String,
});
</script>
<script>
import CartBtn from "../components/CartBtn.vue";
export default {
  components: { CartBtn },

  data() {
    return {
      message: "Welcome to Vue 3!",
    };
  },

  methods: {
    sayHello() {
      alert("Hello from Vue function!");
    },
  },
};
</script>
<style>
.nav {
  display: flex;
  gap: 1rem;
}
.nav li {
  list-style-type: none;
}
</style>
