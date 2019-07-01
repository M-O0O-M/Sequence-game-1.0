let background=[1, 2, 3, 4, 5, 6, 7, 8], Steps=100;
const colorMap = {
    1: "#6610f2", 2: "#0d6efd", 3: "#6c757d", 4: "#198754", 5: "#0dcaf0", 6: "#ffc107", 7: "#dc3545", 8: "#212529", 0: "#c1cbd6",
}
background.sort(function(){return 0.5 - Math.random()});
for (let i = 0; i < 8; i++) {
    document.getElementById('css'+Number(i+1)).innerHTML=background[i];
    document.getElementById('css'+Number(i+1)).style.backgroundColor = colorMap[background[i]]
}
background[8] = 0;
document.getElementById('css'+Number(9)).innerHTML=0;
document.getElementById('css'+Number(9)).style.backgroundColor = colorMap[0];

const move = (e) => {
    if (Steps == 0){over();}
    //if (Steps == 0) {alert ('GAME OVER! Try again.')}
    else Steps--;
    document.getElementById('steps').innerHTML=Steps;
    document.getElementById('steps').style.width=Steps+'%';
    if(Steps<=50){document.getElementById('steps').style.backgroundColor='red';}
    let number =background.findIndex(value => value == e.srcElement.childNodes[0].data);
    let j =background.findIndex(value => value == 0); 
    //let idnamechange=e.target.id;
    // if(Math.abs(number-j) ==1 || Math.abs(number-j) ==3){
    if((number-j) == -1){
        let right = document.getElementById('css'+Number(number+1)); right.classList.add('right'); 
            setTimeout (function() { right.classList.remove('right'); change();}, 250); 
            }
    else if((number-j) == 1){
        let left = document.getElementById('css'+Number(number+1)); left.classList.add('left');
        setTimeout (function() { left.classList.remove('left'); change();}, 250); 
    }
    if((number-j) == -3){
        let up = document.getElementById('css'+Number(number+1)); up.classList.add('up'); 
            setTimeout (function() { up.classList.remove('up'); change();}, 250); 
            }
    else if((number-j) == 3){
        let down = document.getElementById('css'+Number(number+1)); down.classList.add('down');
        setTimeout (function() { down.classList.remove('down'); change();}, 250); 
    }
    else if (Math.abs(number-j)==0 || Math.abs(number-j)==2 || Math.abs(number-j)==4 || Math.abs(number-j)==5|| Math.abs(number-j)==6|| Math.abs(number-j)==7|| Math.abs(number-j)==8){showmessage(); Steps++;}
   // else {alert('You can not move the elemnt!')}
    if (background[0] == 1 && background[1] == 2 && background[2] == 3 && background[3] == 4 && background[4] == 5 && background[5] == 6 && background[6] == 7 && background[7] == 8) {
        // alert('you are a winner.');console.log("OK");
       winner();
    }
    function change(){
        document.getElementById('css'+Number(j+1)).innerHTML=e.target.innerHTML
        document.getElementById('css'+Number(number+1)).innerHTML=background[j]
        document.getElementById('css'+Number(j+1)).style.backgroundColor=colorMap[background[number]]
        document.getElementById('css'+Number(j+1)).style.color='white'
        document.getElementById('css'+Number(number+1)).style.backgroundColor=colorMap[background[j]]
        document.getElementById('css'+Number(number+1)).style.color='#c1cbd6'
        let bnumber=background[number];
        background[number]=background[j];
        background[j]=bnumber;
    }
}

function showmessage() {
    let message = document.getElementById('message');
    message.classList.add('show');
    setTimeout (function() {
        message.classList.remove('show'); }, 2000);
    }
function over() {
    let over = document.getElementById('over');
        over.classList.add('show');
    }
function winner() {
    let winner = document.getElementById('winner');
    winner.classList.add('show');
    }


document.addEventListener('keydown', function(evt) {
  //  if (Steps == 0) {alert ('GAME OVER! Try again.')}
    if (Steps <= 0) {over(); pause();}
    
    if(Steps<=50){document.getElementById('steps').style.backgroundColor='red';}
    var b;
    let j =background.findIndex(value => value == 0); 
    if (evt.keyCode == 37 && j != 6 && j != 3 && j != 0) {
        b = j - 1;
        Steps--;
        let righ = document.getElementById('css'+Number(b+1)); righ.classList.add('right');
        setTimeout (function() { righ.classList.remove('right'); kchange();}, 250); 
    }
    else if (evt.keyCode == 39 && j != 8 && j != 5 && j != 2) {
        b = j + 1;
        Steps--;
        let left = document.getElementById('css'+Number(b+1)); left.classList.add('left');
        setTimeout (function() { left.classList.remove('left'); kchange();}, 250); 
    }
    else if (evt.keyCode == 38 && j != 0 && j != 1 && j != 2) {
        b = j - 3;
        Steps--;
        let up = document.getElementById('css'+Number(b+1)); up.classList.add('up');
        setTimeout (function() { up.classList.remove('up'); kchange();}, 250);
    }
    else if (evt.keyCode == 40 && j != 6 && j != 7 && j != 8) {
        b = j + 3;
        Steps--;
        let down = document.getElementById('css'+Number(b+1)); down.classList.add('down');
        setTimeout (function() { down.classList.remove('down'); kchange();}, 250); 
    }
    else {showmessage();}
    document.getElementById('steps').innerHTML=Steps;
    document.getElementById('steps').style.width=Steps+'%';
   // else {alert('You can not move the elemnt!')}
    if (background[0] == 1 && background[1] == 2 && background[2] == 3 && background[3] == 4 && background[4] == 5 && background[5] == 6 && background[6] == 7 && background[7] == 8) {
        alert('you are a winner.');console.log("OK");
        winner();
    }
    function kchange() {
        document.getElementById('css'+Number(j+1)).innerHTML=document.getElementById('css'+Number(b+1)).innerHTML        
        document.getElementById('css'+Number(b+1)).innerHTML=background[j]
        document.getElementById('css'+Number(j+1)).style.backgroundColor=colorMap[background[Number(b)]]
        document.getElementById('css'+Number(j+1)).style.color='white'
        document.getElementById('css'+Number(b+1)).style.backgroundColor=colorMap[background[j]]
        document.getElementById('css'+Number(b+1)).style.color='#c1cbd6'
        let knumber=background[Number(b)];
        background[Number(b)]=background[j]
        background[j]=knumber;
    }
})
