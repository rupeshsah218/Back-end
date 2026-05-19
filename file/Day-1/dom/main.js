// document.getElementsByClassName("hello1")[0].removeAttribute("id");
// document.getElementsByClassName("hello1")[1].innerHTML("Hey");


let data = ["Monitor", "Laptop", "Mic", "Mouse", "Keyboard", "Phone"];

// for ( let i = 0; i < data.length; i++) {
//     console(data[i], data);
// }                                                 //using for loop


// data.forEach((items, index)=> {
//     let letterIndex = String.fromCharCode(97 + index);
//     console.log(letterIndex, items);
// });


const ul = document.createElement("ul");
ul.style.listStyle = "none";
ul.style.padding = "10px";
ul.style.fontFamily = "Arial";


data.forEach((item)=> {
    const li = document.createElement("li");
    li.innerHTML = item;
    li.start = 5,                //starting 
    li.style.padding = "10px 15px";
    li.style.margin = "6px 0";
    li.style.backgroundColor = "#f5f5f5";
    li.style.borderLeft = "4px solid steelblue";
    li.style.borderRadius = "4px";
    li.style.fontSize = "16px";
    li.style.cursor = "pointer";
    

    li.addEventListener("mouseover",() =>{
        li.style.textDecoration = "underline"
    })

    li.addEventListener("mouseout", ()=>{
        li.style.textDecoration = "none";
    })
    ul.appendChild(li);
})

document.body.appendChild(ul);       // connects it to the actual page (DOM) so it becomes visible.xists in memory only

