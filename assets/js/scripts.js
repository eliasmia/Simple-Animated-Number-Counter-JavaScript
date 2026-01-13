// Scripts code here
let counters = document.querySelector('.box1');
let counters1 = document.querySelector('.box2');
let counters2 = document.querySelector('.box3');
let count = 1;

setInterval(() => {
    if (count < 499) {
        count++;
        counters.innerText = count;
    }
}, 100)

setInterval(() => {
    if (count < 299) {
        count++;
        counters1.innerText = count;
    }
}, 200)

setInterval(() => {
    if (count < 199) {
        count++;
        counters2.innerText = count;
    }
}, 300)