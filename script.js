const boxes = document.querySelectorAll(".box")
const reset_btn = document.querySelector(".reset")
const win_msg = document.querySelector(".msg")
const winning_combinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]
let player0 = true

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (player0) {
            box.innerText = "O"
            player0 = false
        }
        else {
            box.innerText = "X"
            player0 = true

        }
        box.disabled = true

        checking()
    });
});

const winner_msg = (winner) => {
    win_msg.classList.remove("hide")
    win_msg.innerText = `Congratulations, Player ${winner} Wins The Match`

}

const disableboxes = () => {
    for (const box of boxes) {
        box.disabled = true
    }
}
const enableboxes = () => {
    for (const box of boxes) {
        box.disabled = false
        box.innerText = ""
    }
}
const resetgame = () => {
    player0 = true
    win_msg.classList.add("hide")
    enableboxes()

}
const checking = () => {
    for (const combination of winning_combinations) {
        const val1 = boxes[combination[0]].innerText
        const val2 = boxes[combination[1]].innerText
        const val3 = boxes[combination[2]].innerText

        if (val1 != "" && val2 != "" && val3 != "") {
            if (val1 === val2 && val2 === val3) {
                winner_msg(val1)
                disableboxes()
            }

        }
    }
}

reset_btn.addEventListener("click", () => {
    resetgame()

})
