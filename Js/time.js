console.log("start the time");
setTimeout(function(){
    console.log("call back func1")
},5000);
setTimeout(function(){
    console.log("call back func2")
},2500);
setTimeout(function(){
    console.log("call back func3")
},1000);
console.log("end the times");