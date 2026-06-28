const gridArea = document.getElementById("area")
const gridChange = document.querySelector("#gridSizeChange");
let currentMode = "draw";
function generateGridCells(totalCells){
    for(let i = 0; i < totalCells; i++){
        const cell = document.createElement("div");
        cell.classList.add("cell");
        gridArea.appendChild(cell);
    }
}

function attachGridCellEffects(){
    let isDrawing = false;

    gridArea.addEventListener("mousedown", (e) => {
        if (e.button === 0 && e.target.classList.contains("cell")){
            e.preventDefault();
            isDrawing = true;

            if (currentMode === "draw"){
                e.target.style.backgroundColor = "#121212ff";
            e.target.classList.add("painted");
            } else if (currentMode === "erase"){
                e.target.style.backgroundColor = "";
                e.target.classList.remove("painted");
            }
        }
    });

    gridArea.addEventListener("mouseover", (e) => {
        if (e.target.classList.contains("cell")){
            if (isDrawing){

                if (currentMode === "draw"){
                    e.target.style.backgroundColor = "#121212ff";
                    e.target.classList.add("painted");
                } else if (currentMode === "erase") {
                    e.target.style.backgroundColor = "";
                    e.target.classList.remove("painted");
                }
            } else {
                if (currentMode === "draw" && !e.target.classList.contains("painted")){
                     e.target.style.backgroundColor = "#1212127d";
                }
            }
        }
    });

    gridArea.addEventListener("mouseout", (e) => {
        if (e.target.classList.contains("cell")){
            if (currentMode === "draw" && !e.target.classList.contains("painted")){
                e.target.style.backgroundColor = "";
            } else if (currentMode === "erase" && e.target.classList.contains("painted")){
                e.target.style.backgroundColor = "#121212ff";
            }
        }
    });

    window.addEventListener("mouseup", () => {
        isDrawing = false;
    })

}
function changeGridSize(){
    let userNumberInput;
    let newSizeInput;
   gridChange.addEventListener("click", () => {
        userNumberInput = prompt("Enter new grid size:");
        if (userNumberInput === null){
            return;
        }
        newSizeInput = parseInt(userNumberInput);
        if (Number.isNaN(newSizeInput)){
            alert("Not read as a number, try inputting an actual number and try again.")
            return;
        }
        if (newSizeInput > 100){
            alert("Too high of a number, please try again.");
            return;
        } else if (newSizeInput < 8){
            alert("Too low of a number, please try again.");
            return;
        }

        gridArea.innerHTML = "";
        document.documentElement.style.setProperty("--grid-collumn", newSizeInput);
        generateGridCells(newSizeInput * newSizeInput);
   })
}

function setupToolSelection(){
    const drawBtn = document.getElementById("drawBtn");
    const eraseBtn = document.getElementById("eraseBtn");

    

    drawBtn.addEventListener("click", () => {
        console.log("e");
        currentMode = "draw";

        drawBtn.classList.add("active");
        eraseBtn.classList.remove("active");
    });

    eraseBtn.addEventListener("click", () => {
        console.log("e");
        currentMode = "erase";

        eraseBtn.classList.add("active");
        drawBtn.classList.remove("active");
    });
}

function initApp(){
    generateGridCells(256);
    attachGridCellEffects();
    changeGridSize();
    setupToolSelection();
}

document.addEventListener("DOMContentLoaded", initApp);

