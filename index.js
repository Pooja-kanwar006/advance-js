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
  fav: function () {
    let p = () => {
      console.log(this.name);
    };
    p();
  },
};
obj4.fav();

// call

obj = { name: "har" };
function cocaine() {
  console.log("this using call", this);
}
cocaine.call(obj);

// bind
let sap = { 1: 1, 2: 2 };
function gk(a, b) {
  console.log(this, a + b);
}
let fnc = gk.bind(sap, 3, 4);
fnc();

//task on bind Imagine you have a user named Pooja who has two properties: her name and age.

//You also have a function called introduce that displays a person's name, age, city, and country.

let user = { name: "pooja", age: 20 };
function introduce(city,country) {
  console.log(`hello ${this.name},age${this.age} from ${city} ${country}`);
}
let intro=introduce.bind(user,"jodhpur","india");
intro()