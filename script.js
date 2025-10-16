let nex = document.querySelector(`.nex`);
let pre = document.querySelector(`.pre`);
let slide = document.querySelector(`.slide`);

nex.addEventListener(`click`, function(){
    let first = slide.firstElementChild;
    if(first){
        slide.appendChild(first);
    }
});

pre.addEventListener(`click`, function(){
    let last = slide.lastElementChild;
    let first = slide.firstElementChild;
    if(last && first){
        slide.insertBefore(last, first);
    }
});