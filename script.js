const addBtn = document.getElementById("addBtn");
const input = document.getElementById("text");
const taskList = document.getElementById("taskList");
addBtn.addEventListener("click", function () {
    const task = input.value;
    if (task === "") {
        return;
    }
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("flex","items-center","justify-between","border-b","border-gray-200","py-3"
    );
    const taskContent = document.createElement("div");
    taskContent.classList.add("flex","items-center","gap-3");  
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    const taskText = document.createElement("span");
    taskText.innerText = task;
    taskContent.appendChild(checkbox);
    taskContent.appendChild(taskText);
    taskDiv.appendChild(taskContent);
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("text-red-500","font-semibold","hover:text-red-700","cursor-pointer"
    );
    taskDiv.appendChild(deleteBtn);
    taskList.appendChild(taskDiv);
    input.value = "";
    deleteBtn.addEventListener("click", function () {
        taskDiv.remove();
    });
});