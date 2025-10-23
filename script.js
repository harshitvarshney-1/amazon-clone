const imgs = document.querySelectorAll('.Header-slider ul img');
const pre_button = document.querySelector('.control-previous');
const after_button = document.querySelector('.control-after');

let n = 0;

function changeSlide(){
    for (let i = 0; i < imgs.length; i++) {
        imgs[i].style.display = 'none';
    }
    imgs[n].style.display = 'block';
}
changeSlide();

pre_button.addEventListener('click',(e)=>{
    if(n>0){
        n--;
    }else{
        n = imgs.length -1;
    }
    changeSlide();

})

after_button.addEventListener('click',(e)=>{
    if(n<imgs.length -1){
        n++;
    }else{
        n = 0;
    }
    changeSlide();

})

const ScrollConntainer = document.querySelectorAll('.products');
for (const item of ScrollConntainer) {
    item.addEventListener('wheel',(evt)=>{
        evt.preventDefault();
        item.scrollLeft += evt.deltaY;
    })
}