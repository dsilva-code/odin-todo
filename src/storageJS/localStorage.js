function saveLocal(allProjects) {
    localStorage.setItem("all", JSON.stringify(allProjects));
};

function getLocal() {
    console.log(JSON.parse(localStorage.getItem("all")));
};

export {saveLocal, getLocal}