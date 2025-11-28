let count = 0;
for(let i=1;i<21;i++){
    if(i%2===1){
        console.log(i);
        count+=1;
    }
    if(count===3){
        break;
    }
}