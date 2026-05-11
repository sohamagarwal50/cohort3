function setTimeoutPromisified(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function solve() {
	await setTimeoutPromisified(1000);
	console.log("hi");
	await setTimeoutPromisified(3000);
	console.log("hello");
	await setTimeoutPromisified(5000);
	console.log("hi there");
}

solve();

/*Q: Write a function that
Reads the contents of a file
Trims the extra space from the left and right
Writes it back to the file*/
const fs = require("fs");

function cleanFile(filePath) {
  return new Promise(function (resolve, reject) {
    fs.readFile(filePath, "utf-8", function (err, data) {
      if (err) {
        return reject(err); // reject if read fails
      }

      data = data.trim();

      fs.writeFile(filePath, data, function (err) {
        if (err) {
          return reject(err); // reject if write fails
        }
        resolve(); // success
      });
    });
  });
}

async function main() {
  try {
    await cleanFile("a.txt");
    console.log("Done cleaning file");
  } catch (err) {
    console.error("Error:", err.message);
  }
}

main();
//without asyn await to properly handle errors
const fs = require("fs");

function readFilePromisified(filePath) {
  return new Promise(function (resolve, reject) {
    fs.readFile(filePath, "utf-8", function (err, data) {
      if (err) {
        reject("Error while reading file");
      } else {
        resolve(data);
      }
    });
  });
}

function onDone(data) {
  console.log(data);
}

function onError(err) {
  console.log("Error: " + err);
}

readFilePromisified("a.txt").then(onDone).catch(onError);
function fetchPosts() {
  // fetch() returns a Promise
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((res) => {
      // res is the Response object; we return another Promise here
      return res.json();
    })
    .then((json) => {
      // json is the final parsed data
      document.getElementById("posts").innerHTML = json.title;
    })
    .catch((error) => {
      // Handles any errors that happened in the chain
      console.error("Request failed", error);
    });
}

fetchPosts();