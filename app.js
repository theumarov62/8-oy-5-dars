// console.log(String.fromCharCode(Math.floor(Math.random() * 100) + 1));

// const Input = document.getElementById("input");
// const Copy = document.getElementById("btn");

// Copy.addEventListener("click", () => {
//   navigator.clipboard.writeText(Input.value);
// });
let arr = [];
let FuncForArr = [];
let countChecked = 0;
const allowed = [
  ...Array.from({ length: 47 - 32 + 1 }, (_, i) => 32 + i), // 32-47
  ...Array.from({ length: 64 - 58 + 1 }, (_, i) => 58 + i), // 58-64
  ...Array.from({ length: 96 - 91 + 1 }, (_, i) => 91 + i), // 91-96
  ...Array.from({ length: 126 - 123 + 1 }, (_, i) => 123 + i), // 123-126
];

const funcObj = {
  upperCase: () => {
    let result = Math.floor(Math.random() * (90 - 65 + 1)) + 65;
    return String.fromCharCode(result);
  },
  lowerCase: () => {
    let result = Math.floor(Math.random() * (122 - 97 + 1)) + 97;
    return String.fromCharCode(result);
  },
  numbers: () => {
    let result = Math.floor(Math.random() * 10);
    return result;
  },
  symbols: () => {
    const randomIndex = Math.floor(Math.random() * allowed.length);
    let result = allowed[randomIndex];
    return String.fromCharCode(result);
  },
};

function FunctionForArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    // 0 dan i gacha bo‘lgan random index
    const j = Math.floor(Math.random() * (i + 1));

    // i va j elementlarini almashtiramiz
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  FuncForArr = arr;
  console.log(FuncForArr);
}

const upperCase = document.getElementById("UpperCase");
const lowerCase = document.getElementById("LowerCase");
const numbers = document.getElementById("Numbers");
const symbols = document.getElementById("Symbols");
const generateBtn = document.getElementById("generate");
const Form = document.getElementById("form");
//
const RangeInput = document.getElementById("range");
const CharacterLength = document.getElementById("characterLength");
let upCase;
let lowCase;
let nums;

RangeInput.addEventListener("input", (e) => {
  CharacterLength.textContent = e.target.value;
});

Form.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(Form);
  if (formData.get("upperCase") == "on") {
    FuncForArr.push(1);
    upCase = funcObj.upperCase();
  }
  if (formData.get("lowerCase") == "on") {
    // countChecked += 1;
    FuncForArr.push(2);
    lowCase = funcObj.lowerCase();
  }
  if (formData.get("numbers") == "on") {
    countChecked += 1;
    FuncForArr.push(3);
    nums = funcObj.numbers();
  }
  if (formData.get("symbols") == "on") {
    countChecked += 1;
    syms = funcObj.symbols();
    FuncForArr.push(4);
  }

  //   for (let i = 1; i <= countChecked; i++) {
  //     FuncForArr.push(i);
  //   }

  //   FunctionForArray(FuncForArr);
  console.log(FuncForArr);

  //   FuncForArr.forEach((el) => {
  //     if (el == 1) {
  //       arr.push(upCase);
  //     } else if (el == 2) {
  //       arr.push(lowCase);
  //     } else if (el == 3) {
  //       arr.push(nums);
  //     } else {
  //       arr.push(syms);
  //     }
  //   });
  let str = arr.join("");
  console.log(str);
  arr.length = 0;
});
