const express = require('express'); 
const app = express();

let userC = {};
setTimeout(userC={},2000);

app.use(function(res,req,next){
    const userId = req.headers["user-id"];
    
}); 

app.get("/ride1", function(req, res) {
    // This code ONLY runs if next() was called in the middleware
    res.json({
        msg: "Enjoy the Ride one baby boys and girls"
    });
});

app.get("/ride2", function(req, res) {
    res.json({
        msg: "Enjoy the Ride two baby boys and girls"
    });
});

app.listen(3000, () => console.log("Server started on port 3000"));