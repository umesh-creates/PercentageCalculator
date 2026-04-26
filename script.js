let total = document.getElementById("total")
let marks = document.getElementById('marks')
let percent = document.querySelector('.percent')
let submit = document.getElementById('submit-btn')
let progress = document.querySelector('.bar .progress');

function percentage(){
    return (Number(marks.value)*100) / Number(total.value)
}
submit.addEventListener('click', () => {
    percent.textContent = `${percentage().toFixed(2)}%`;
    progress.style.transform = `translate(${percentage()}%)`;

})