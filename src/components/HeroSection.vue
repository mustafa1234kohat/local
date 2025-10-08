<template>
  <div class="text-white flex p-3">
    <div class="w-[50%] pt-[8%]">
      <h1 class="text-[50px] font-bold">Hayperflex Gaming <br />Throne 3.2</h1>
      <p>
        Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilla
        Curae, <br />
        Donec vilit
      </p>
      <div class="flex gap-4 text-[20px] items-center my-6">
        COLOR
        <div class="flex gap-3">
          <div class="w-6 h-6 bg-blue-400 border-4 rounded-full"></div>
          <div class="w-6 h-6 bg-green-400 border-4 rounded-full"></div>
          <div class="w-6 h-6 bg-red-400 border-4 rounded-full"></div>
        </div>
      </div>
      <div class="flex gap-6 items-center mb-6">
        <button class="px-4 py-3 bg-yellow-600 rounded">LEARN MORE</button>
        <p class="line-through">$<span>399</span></p>
        <h2 class="text-[30px] text-yellow-600 font-bold">$<span>379</span></h2>
      </div>
      <div class="flex justify-between w-[80%] relative">
        <img
          src="https://png.pngtree.com/png-vector/20240909/ourmid/pngtree-blue-and-black-gaming-chair-clipart-illustration-png-image_13800515.png"
          alt=""
          class="w-40"
        />
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/022/909/204/small_2x/gaming-chair-on-transparent-background-front-view-generative-ai-png.png"
          alt=""
          class="w-44"
        />
        <img
          src="https://paracon.ie/images/paracon/brawler/brawler-green-ergonomic.png"
          alt=""
          class="w-48"
        />
        <button
          class="w-8 h-8 rounded-full bg-gray-700 shadow shadow-white absolute top-[40%] hover:bg-yellow-600"
        >
          <i class="fa-solid fa-arrow-left"></i>
        </button>
        <button
          class="w-8 h-8 rounded-full bg-gray-700 shadow shadow-white absolute top-[40%] right-0 hover:bg-yellow-600"
        @nextImage="nextImage" 
        >
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    </div>
    <div class="flex justify-center items-center w-[49%] relative">
      <div class="absolute z-30">
        <img
          src="https://png.pngtree.com/png-vector/20240909/ourmid/pngtree-blue-and-black-gaming-chair-clipart-illustration-png-image_13800515.png"
          alt=""
          class="w-[100%]"
        />
      </div>
      <div class="absolute rounded-full bg-yellow-600 w-90 h-90 z-0"></div>
      <div class="absolute rounded-full border-4 w-130 h-130 z-0"></div>
      <div
        class="absolute top-30 right-[18%] rounded-full bg-yellow-600 w-20 h-20 z-40 flex justify-center items-center cursor-pointer"
      >
        <i class="fa-solid fa-play text-[26px]"></i>
      </div>
      <div
        class="absolute bottom-30 left-[18%] rounded-full bg-yellow-600 w-20 h-20 z-40 flex justify-center items-center cursor-pointer"
        
      >
        <i class="fa-solid fa-play text-[26px]" ></i>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "HeroSection",
  components: {},
  data() {
    return {};
  },
  methods: {
    nextImage() {
      console.log("next image");
    },
  },
};
</script>
