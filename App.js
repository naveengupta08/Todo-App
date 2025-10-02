let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let input = document.querySelector("input");

function attachDeleteHandler(button) {
    button.addEventListener("click", function () {
        let parent = this.parentElement;
        if (parent) parent.remove();
    });
}

// Attach delete handlers to existing buttons
let delbtns = document.querySelectorAll(".delete");
for (let delbtn of delbtns) {
    attachDeleteHandler(delbtn);
}

btn.addEventListener("click", function () {
    let text = input.value.trim();
    if (!text) return;

    let item = document.createElement("li");
    item.innerText = text;

    let delbtn = document.createElement("button");
    delbtn.innerText = "delete";
    delbtn.classList.add("delete");
    attachDeleteHandler(delbtn);

    item.appendChild(delbtn);
    ul.appendChild(item);
    input.value = "";
});
