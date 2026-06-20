const btn = document.querySelector("button");

let randomNum = ()=>{
    return Math.floor(Math.random() * 256);
};
let themeChange = ()=>{
    // console.log("function run");
    let randomColor = `rgb(${randomNum()},${randomNum()}, ${randomNum()})`;
     document.body.style.backgroundColor = randomColor;
};

btn.addEventListener("click",themeChange);
window.addEventListener("load", themeChange);
  