console.log("globle", this);

function abcd() {
  console.log("inside fucction", this);
}
abcd();
(() => {
  console.log("array globle fun", this);
})();

let obj = { name: "pooja", class: "grad", fav: this };
console.log("obj", obj);

//method
let obj2 = {
  name: "pooj",
  class: "grad",
  fav: function () {
    console.log(this.name);
  },
};
obj2.fav();
let obj3 = {
  name: "poo",
  class: "grad",
  fav: () => {
    console.log("obj3 me fun", this);
  },
};
obj3.fav();
let obj4 = {
  name: "po",
  class: "grad",
    function  () {
    () => {
      const a = this;
    };
    console.log(a);
  },
};
obj4.fav();
