const fs = require("fs");
function readFilePromisified(filepath){
    return new Promise(function(resolve){
        fs.readFile(filepath,"utf8",function(err,data){
            resolve(data);
        });
    });
}
function callback(content){
    console.log(content);
}
readFilePromisified(filepath).then(callback);