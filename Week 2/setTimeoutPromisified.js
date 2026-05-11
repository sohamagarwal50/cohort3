function setTimeoutPromisified(ms){
    return new Promise(function(resolve){
        setTimeout(resolve,ms);
    });
}
function callback(){
    console.log("hello there")
}
setTimeoutPromisified(ms).then(callback);
