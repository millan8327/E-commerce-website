let h1=document.querySelector("h1");
let inputtag=document.querySelector(".inputtag");
let btnb=document.querySelector(".btnb");
let paragraph=document.querySelector("h4");
let recipecontainer=document.querySelector(".recipecontainer");
let showcard=document.querySelector(".showcard");
let submit=document.querySelector(".submit");
let mainsec=document.querySelector(".mainsec");

async function demo() {
try{
const data= await fetch(`https://fakestoreapi.com/products`);
const responce = await data.json();
// console.log(responce.meals[1]);

responce.forEach(product=>{
    const recipediv=document.createElement("div");
    recipediv.classList.add("recipedivv");
   recipediv.innerHTML=`<img src="${product.image}">
    <p>${product.title}</p>
  <h2>price:$${product.price}</h2>
    `
   const button=document.createElement("button");
   button.innerHTML="Add a card";
   button.classList.add("viewbtn");
   button.addEventListener("click",()=>{
  alert("successfully Added🥳🥳🥳")
});
const button2=document.createElement("button");
    button2.innerHTML="view details";
    button2.classList.add("detailsbtn");
    recipediv.appendChild(button2);

   recipediv.appendChild(button);
    // paragraph.innerHTML="";
    recipecontainer.appendChild(recipediv);

    function newdiv(product){
        mainsec.innerHTML="";
         let details=document.createElement("div");
        details.classList.add("showdetails");
        mainsec.appendChild(details);
       details.innerHTML=`<img src="${product.image}">
    <p>${product.title}</p>
  <h2>price:$${product.price}</h2>`

  const buybtn=document.createElement("button");
  buybtn.classList.add("buybutton");
  buybtn.innerHTML="Buy now";
  details.appendChild(buybtn);

  buybtn.addEventListener("click",()=>{
        alert("Order submit sucessfull🥳🥳");
    })
}
    button2.addEventListener("click",()=>{
        newdiv(product);
    })

});
}
catch(err){
    recipecontainer.innerHTML="somthing wrong";
}
}
demo();
    async function fetchrecipi(input){
const data= await fetch(`https://fakestoreapi.com/products/category/${input}`);
const responce =await data.json();
// console.log(responce.meals[1]);

responce.forEach(product=>{
    const recipediv=document.createElement("div");
    recipediv.classList.add("recipedivv");
   recipediv.innerHTML=`<img src="${product.image}">
   <p>${product.title}</p>
  <h2>price:$${product.price}</h2> `
   const button=document.createElement("button");
   button.innerHTML="Add a card";
   button.classList.add("viewbtn");
button.addEventListener("click",()=>{
  alert("successfully Added🥳🥳🥳")
});
const button2=document.createElement("button");
    button2.innerHTML="view details";
    button2.classList.add("detailsbtn");
    recipediv.appendChild(button2);
recipediv.appendChild(button);
    recipecontainer.appendChild(recipediv);

    function newdiv(){
        mainsec.innerHTML="";
         let details=document.createElement("div");
        details.classList.add("showdetails");
        mainsec.appendChild(details);
       details.innerHTML=`<img src="${product.image}">
    <p>${product.title}</p>
  <h2>price:$${product.price}</h2>`
  const buybtn=document.createElement("button");
  buybtn.classList.add("buybutton");
  buybtn.innerHTML="Buy now";
  details.appendChild(buybtn);
  buybtn.addEventListener("click",()=>{
        alert("Order submit sucessfull🥳🥳");
    })

    //button color change
    function addrandomcolor(){
let h1=document.querySelector("h1");
let inputtag=document.querySelector(".inputtag");
let btnb=document.querySelector(".btnb");
let paragraph=document.querySelector("h4");
let recipecontainer=document.querySelector(".recipecontainer");
let showcard=document.querySelector(".showcard");
let submit=document.querySelector(".submit");
let mainsec=document.querySelector(".mainsec");
async function demo() {
try{
const data= await fetch(`https://fakestoreapi.com/products`);
const responce = await data.json();
// console.log(responce.meals[1]);

responce.forEach(product=>{
    const recipediv=document.createElement("div");
    recipediv.classList.add("recipedivv");
   recipediv.innerHTML=`<img src="${product.image}">
    <p>${product.title}</p>
  <h2>price:$${product.price}</h2>
    `
   const button=document.createElement("button");
   button.innerHTML="Add a card";
   button.classList.add("viewbtn");
   button.addEventListener("click",()=>{
  alert("successfully Added🥳🥳🥳")
});
const button2=document.createElement("button");
    button2.innerHTML="view details";
    button2.classList.add("detailsbtn");
    recipediv.appendChild(button2);

   recipediv.appendChild(button);
    // paragraph.innerHTML="";
    recipecontainer.appendChild(recipediv);

    function newdiv(product){
        mainsec.innerHTML="";
         let details=document.createElement("div");
        details.classList.add("showdetails");
        mainsec.appendChild(details);
       details.innerHTML=`<img src="${product.image}">
    <p>${product.title}</p>
  <h2>price:$${product.price}</h2>`

  const buybtn=document.createElement("button");
  buybtn.classList.add("buybutton");
  buybtn.innerHTML="Buy now";
  details.appendChild(buybtn);

  buybtn.addEventListener("click",()=>{
        alert("Order submit sucessfull🥳🥳");
    })
}
    button2.addEventListener("click",()=>{
        newdiv(product);
    })

});
}
catch(err){
    recipecontainer.innerHTML="somthing wrong";
}
}
demo();
    async function fetchrecipi(input){
const data= await fetch(`https://fakestoreapi.com/products/category/${input}`);
const responce =await data.json();
// console.log(responce.meals[1]);

responce.forEach(product=>{
    const recipediv=document.createElement("div");
    recipediv.classList.add("recipedivv");
   recipediv.innerHTML=`<img src="${product.image}">
   <p>${product.title}</p>
  <h2>price:$${product.price}</h2> `
   const button=document.createElement("button");
   button.innerHTML="Add a card";
   button.classList.add("viewbtn");
button.addEventListener("click",()=>{
  alert("successfully Added🥳🥳🥳")
});
const button2=document.createElement("button");
    button2.innerHTML="view details";
    button2.classList.add("detailsbtn");
    recipediv.appendChild(button2);
recipediv.appendChild(button);
    recipecontainer.appendChild(recipediv);

    function newdiv(){
        mainsec.innerHTML="";
         let details=document.createElement("div");
        details.classList.add("showdetails");
        mainsec.appendChild(details);
       details.innerHTML=`<img src="${product.image}">
    <p>${product.title}</p>
  <h2>price:$${product.price}</h2>`
  const buybtn=document.createElement("button");
  buybtn.classList.add("buybutton");
  buybtn.innerHTML="Buy now";
  details.appendChild(buybtn);
  buybtn.addEventListener("click",()=>{
        alert("Order submit sucessfull🥳🥳");
    })

    }
    button2.addEventListener("click",()=>{
        newdiv();
    })
})
}
btnb.addEventListener("click",()=>{
recipecontainer.innerHTML="";
const search=inputtag.value.trim();
 fetchrecipi(search);
})
submit.addEventListener("click",()=>{
    confirm("submit to press ok");
})
}
buybtn.addEventListener("click",()=>{
    setInterval(()=>{
       buybtn.style.backgroundColor=addrandomcolor();
    },1000)
});
    }
    button2.addEventListener("click",()=>{
        newdiv();
    })
})
}
btnb.addEventListener("click",()=>{
recipecontainer.innerHTML="";
const search=inputtag.value.trim();
 fetchrecipi(search);
})
submit.addEventListener("click",()=>{
    confirm("submit to press ok");
})

let colorarr = ["red", "green", "blue"];
let colorindx = 0;
  btnb.addEventListener("click",()=>{
 setInterval(() => {
    btnb.style.backgroundColor=colorarr[colorindx];
    colorindx++;
    if (colorindx >= colorarr.length) {
      colorindx = 0;
    }
  }, 100);
  })


  //h1 color
  let colorarr2 = ["red", "white", "red"];
let colorindx2 = 0;
  setInterval(() => {
    h1.style.color=colorarr2[colorindx2];
    colorindx2++;
    if (colorindx2 >= colorarr2.length) {
      colorindx2= 0;
    }
  }, 110);
