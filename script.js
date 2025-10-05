let box = document.getElementsByClassName("box")
console.log(box)
function rancolor(){
    let val1 = Math.ceil(Math.random()*255)
    let val2 = Math.ceil(Math.random()*255)
    let val3 = Math.ceil(Math.random()*255)
    return `rgb(${val1} ${val2} ${val3})`
}
Array.from(box).forEach(e=>{
    e.style.backgroundColor = rancolor()
    e.style.color = rancolor()
})