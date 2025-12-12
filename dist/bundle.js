(() => {
  // src/MyModule.js
  function sayHello(name) {
    return "hello " + name;
  }

  // src/index.js
  console.log(sayHello("world"));
})();
