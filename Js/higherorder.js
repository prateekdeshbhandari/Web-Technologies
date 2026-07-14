var number=[2,4,6,8]
var square=number.map((number)=>number*number);
console.log(square);

var filtered=number.filter((number)=>number>4);
console.log(filtered);

function reducearray(number){
    var sum=0;
    for(var i=0;i<number.length;i++){
        sum+=number[i];
    }
    console.log(sum);

}
reducearray(number);

var reduce=number.reduce((acc,number)=>{
return (acc=acc+number);
});
console.log(reduce);