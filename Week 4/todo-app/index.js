import express from "express"
import fs from "fs"
const app = express();
const users = JSON.parse(fs.readFileSync("kidneys.json","utf-8"));
const loggerMiddleWare = (req, res, next) => {
  // 1. Capture the data
  const method = req.method;
  const url = req.url;
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${method} request to: ${url}`);
  next();
};
let requestCount=0;
const countRequests = (req, res, next) => {
  requestCount++; // Increment on every incoming request
  console.log(requestCount);
  next();         // Pass control to the next function
};

app.use(express.json(),loggerMiddleWare ,countRequests);

app.get('/', (req, res) => {
  const tk = users[0].kidneys.length;
  const hk = users[0].kidneys.filter(kidney => kidney.healthy).length;
  const uhk = users[0].kidneys.filter(kidney => kidney.healthy === false).length;
  res.json({tk,hk,uhk});
});
app.post('/' ,(req, res)=>{
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy : isHealthy
    });
    fs.writeFileSync("kidneys.json", JSON.stringify(users, null, 2));
    res.json({
        msg : "done"
    });
});
app.put('/' ,(req, res)=>{
    for(let i=0;i<users[0].kidneys.length;i++){
        if(users[0].kidneys[i].healthy){
            users[0].kidneys[i].healthy = false;
        }
    }
    fs.writeFileSync("kidneys.json", JSON.stringify(users, null, 2));
    res.json({});
});
app.delete('/' ,(req, res)=>{
    if(users[0].kidneys.filter(kidney => kidney.healthy !== true).length ===0){
        res.status(411).json({msg : "You have no unhealthy kidneys"});
    }
    else{
        const nu = users[0].kidneys.filter(kidney => kidney.healthy === true);
        users[0].kidneys = nu; 
        fs.writeFileSync("kidneys.json", JSON.stringify(users, null, 2));
        res.json({});
    }
});
app.listen(3000)