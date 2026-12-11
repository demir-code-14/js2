let bt = document.querySelector('.text')
let bts = document.querySelectorAll('button')

for(let b of bts){
    b.onclick = function(e){
       let info = e.target.textContent
       if(info == 'c'){
        bt.innerHTML = ''
       }else if(info == '<-'){
        bt.innerHTML = bt.innerHTML.slice(0,-1)
       }else if(info == '='){
         bt.innerHTML = eval(bt.innerHTML)
       }
       else{
        bt.innerHTML += info
        console.log(typeof info);
       }
    }
}

