var count=0;


function colour(){
     if(count>0){
        document.getElementById("don").style.color="green";
    }
else if(count<0){
    document.getElementById("don").style.color="red";
}
else{
    document.getElementById("don").style.color="gray";
}

}

function counter2(){
     count++;
    document.getElementById("don").innerHTML=count;
    colour()
}
function counter(){
    count--;
    document.getElementById("don").innerHTML=count;
      colour()
}
function counter1(){
     count=0;
    document.getElementById("don").innerHTML=count;
      colour()
}


