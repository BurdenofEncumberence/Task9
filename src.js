let currentLevel = 1;

const b = document.getElementById("icon");
const c = document.getElementById("msg");
const m = document.getElementById("lvlB");

m.addEventListener('click', () => {
    if(currentLevel < 6){
        currentLevel++;
        b.innerHTML = '<i class="bi bi-bar-chart-steps me-1"></i> Level '+ currentLevel
        c.innerHTML = '<i class="bi bi-arrow-up-circle-fill me-1"></i> You leveled up! Current Level: ' + currentLevel;
    }
});