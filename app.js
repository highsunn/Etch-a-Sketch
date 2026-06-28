const gridArea = document.getElementById("area")
function generateGridCells(totalCells){
    for(let i = 0; i < totalCells; i++){
        const cell = document.createElement("div");
        cell.classList.add("cell");
        gridArea.appendChild(cell);
    }
}

function attachGridHoverEffects(){
    gridArea.addEventListener("mouseover", (e) => {
        if (e.target.classList.contains("cell")){
            e.target.style.backgroundColor = "#1212127d";
        }
    });

    gridArea.addEventListener("mouseout", (e) => {
        if (e.target.classList.contains("cell")){
            e.target.style.backgroundColor = "";
        }
    });
}

function initApp(){
    generateGridCells(256);
    attachGridHoverEffects();
}

document.addEventListener("DOMContentLoaded", initApp);

