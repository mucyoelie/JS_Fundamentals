//Write a function that takes a URL and fetches data from that URL but aborts when the request takes more than 10ms
const fetchwithTimeout = (url,timeout) => {
   return new Promise((resolve,reject) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort,timeout);
    fetch(url,{signal: controller.signal})
    .then(response => {
        clearTimeout(timer);
        if(!response.ok){
            reject(new Error(`HTTP ERROR: ${response.status}`))
        }
        return response.json();
    })
    .then(data => resolve(data))
    .catch(error =>{
        clearTimeout(timer);
        if(error.name === "AbortError" ){
          reject(new Error("Request abort due to timeout"))
        }
        else{
            reject(error);
        }
    })
   })
}
fetchwithTimeout("https://jsonplaceholder.typicode.com/todos",1000)
.then(data => console.log("Data:",JSON.stringify(data,null,2)))
.catch(err => console.error("Error",err.message))