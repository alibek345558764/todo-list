let input = document.getElementById("task");
let add_btn = document.getElementById("add_btn");
let cleare = document.getElementById("cleare");
let tasks = document.getElementById("list");

function addTask() {
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement("li");
    li.textContent = text;

    li.addEventListener("click", () => {
        li.classList.toggle("done");
    });

    const del = document.createElement("button");
    del.textContent = "delete";
    del.addEventListener("click", () => {
        let con = confirm("Vazifani o'chirmoqchimisiz?");
        if (con) li.remove();
    });

    const edited = document.createElement("button");
    edited.textContent = "edit";
    edited.addEventListener("click", () => {
        const edit = prompt("Edit task", li.textContent);
        if (edit !== null) li.textContent = edit;
        li.appendChild(del);
        li.appendChild(edited);
    });

    li.appendChild(del);
    li.appendChild(edited);
    tasks.appendChild(li);

    input.value = "";
    alert("Task qo'shildi");
}

add_btn.addEventListener("click", addTask);

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});

cleare.addEventListener("click", () => {
    let con = confirm("Hamma vazifalarni o'chirmoqchimisiz?");
    if (con) {
        tasks.innerHTML = "";
        alert("Barcha vazifalar o'chirildi");
    } else {
        alert("Vazifalar o'chirilmadi");
    }
});
