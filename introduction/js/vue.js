const app = Vue.createApp({
  data() {
    return {
      message: "Moved css and js into their own folder/files",
      manyFoods: ["Pizza", "Burger", "Pasta", "Sushi"]
    };
  }
});

app.mount("#app");
