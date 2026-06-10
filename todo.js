const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");

addBtn.addEventListener("click", function() {

    const task = inputBox.value;

    if (task === "") return;

 
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-white p-3 rounded-lg shadow";

   
    const span = document.createElement("span");
    span.textContent = task;


    const delBtn = document.createElement("button");
    delBtn.textContent = "Del";
    delBtn.className = "bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600";

    
    delBtn.addEventListener("click", function() {
        li.remove();
    });


    li.appendChild(span);
    li.appendChild(delBtn);
    listContainer.appendChild(li);

    inputBox.value = "";

});






// const inputBox = document.getElementById("input-box");
// const addBtn = document.getElementById("add-btn");
// const listContainer = document.getElementById("list-container");
// // const delBtn = document.getElementById("del-btn");

// addBtn.addEventListener("click", function() {
//     const task = inputBox.value;
//     if (task === "") 
//         return;
//     console.log(task);

//     const li = document.createElement("li");
//     li.textContent = task;
//     listContainer.appendChild(li);

//     const delBtn = document.createElement("button");
// delBtn.textContent = "Del";
// console.log(delBtn);
// li.appendChild(delBtn);

// delBtn.addEventListener("click", function() {
//     li.remove();
// });





