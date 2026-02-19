let cc = document.querySelector('#cc');



cc.addEventListener('mouseenter' , () =>{
    let x = Math.random() * (window.innerWidth - cc.clientHeight);
    let y = Math.random() * (window.innerHeight - cc.clientWidth);
    cc.style.left = x + "px"
    cc.style.top = y + "px"
})