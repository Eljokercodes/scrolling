let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;


window.addEventListener('scroll' , function(){
    let scrollTop = document.documentElement.scrollTop;
    let el =document.querySelector('.scroller');
    el.style.width = `${(scrollTop/height) * 100}%`;    
})