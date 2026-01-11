const delivery=document.querySelector(".delivery");
const show=document.querySelector(".show");
let setUp=document.querySelector(".setup");
let generate=document.querySelector(".gen");
function api(){
    fetch(`https://v2.jokeapi.dev/joke/any`)
    .then(data=>data.json())
    .then(data=>{setUp.textContent=data.setup;
        show.addEventListener("click",()=>{
            delivery.textContent=data.delivery;
        })
    }
    )
}
api();
generate.addEventListener("click",()=>{
   api();
   delivery.textContent=""; 
});
























































































/*let list=document.getElementsByClassName("list");
let ip=document.getElementsByClassName("ip");
let add=document.getElementsByClassName("add");
let list=document.querySelector(".list");
let ip=document.querySelector(".ip");
let addTask=document.querySelector("#addEle");
addTask.addEventListener("click",x=>{
   createEle();

});
window.addEventListener("keypress",x=>{
    if(x.key=="Enter"){
        createEle();
    }
    else if(ip.value==""){
        console.log("");
    }

});
function createEle(){
    let ele=document.createElement("p");
    ele.innerHTML=ip.value+ ` <button>Remove</button>`;
    list.append(ele);
    ip.value="";
    ip.setAttribute="autofocus";
}
function removeEle(){

}
let list=document.querySelector(".list");
let btn=document.getElementById("show");
let gen=document.getElementById("generate");
let x=document.createElement("p");
let y=document.createElement("p");
console.log(fetch("https://official-joke-api.appspot.com/jokes/random"))
function gene(){
 
}
gen.addEventListener("click",
    async function gene2(){
        let x=await gene()
    }
)
let auth=document.querySelector("#author")
let quotes=document.querySelector("#quote");
gen.addEventListener("click",()=>{
    fetch("https://quotes-api-self.vercel.app/quote")
    .then(res=>res.json())
    .then(data=>{
        console.log(data.quote)
        console.log(data.author)
        quotes.textContent=data.quote;
        auth.textContent=`-${data.author}`;
    })
})*/
