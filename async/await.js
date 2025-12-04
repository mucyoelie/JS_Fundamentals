/*async function info() {
    try{
    let response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    let data = await response.json();
    console.log("The use info is:", data);
    }
    catch(error){
        console.error("Error:", error.message)
    } 
}
info();*/
const info = ()  => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(response => {
        if(!response.ok){
            throw new Error(`HTTP ERROR:,${response.status}`)
        }
        return response.json();
    })
    .then(data =>{
        console.log(data);
    })
    .catch(error => {
        console.error("ERROR:",error.message);
    })
}
info();