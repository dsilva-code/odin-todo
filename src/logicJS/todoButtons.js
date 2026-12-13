function todoButtons () {
    const htmlList = document.getElementById("todoList");

    htmlList.addEventListener("click", (event) => {
        const todoSelect = event.target.closest(".todoSelect");
        const todoFinished = event.target.closest(".todoFinished");

        if(todoSelect) {
            console.log("test");
        }

        if(todoFinished) {
            console.log("test");
        }
    });
}

export {todoButtons}