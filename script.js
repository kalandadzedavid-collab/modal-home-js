const button = document.querySelector(".button")
console.log(button)

const modal = document.querySelector(".modal")
console.log(modal)

const close = document.querySelector(".close")
console.log(close)

button.addEventListener("click", () => {
    modal.style.display = "flex"
    console.log(modal)
})

close.addEventListener("click", () => {
    modal.style.display = "none"
    console.log(modal)
})