document.querySelector("#grandparent")
    .addEventListener('click',()=>{
        console.log("Grandparent Clicked!!");
    },true)


document.querySelector("#parent")
    .addEventListener('click',()=>{
        console.log("Parent Called!!");
    },false)

document.querySelector("#child")
    .addEventListener('click',()=>{
        console.log("Child Called!!");
    },true)