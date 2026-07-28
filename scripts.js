let prevButton = document.getElementById('prev')
let nextButton = document.getElementById('next')
let container = document.querySelector('.container')
let items = container.querySelectorAll('.list .item')
let indicator = document.querySelector('.indicators')
let number = indicator.querySelector('.number')
let dots = indicator.querySelectorAll('ul li')

let active = 0
let firstPosition = 0
let lastPosition = items.length - 1

function updateSlider(newActive) {
    let itemOld = container.querySelector('.list .item.active')
    let dotOld = indicator.querySelector('ul li.active')

    itemOld.classList.remove('active')
    dotOld.classList.remove('active')

    active = newActive

    items[active].classList.add('active')
    dots[active].classList.add('active')
    number.innerHTML = String(active + 1).padStart(2, '0')
}

function setSlider(direction) {
    if (direction === 'next') {
        updateSlider(active + 1 > lastPosition ? firstPosition : active + 1)
    } else {
        updateSlider(active - 1 < firstPosition ? lastPosition : active - 1)
    }
}

nextButton.onclick = () => setSlider('next')
prevButton.onclick = () => setSlider('prev')

dots.forEach((dot, index) => {
    dot.onclick = () => updateSlider(index)
})
