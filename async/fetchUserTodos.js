/**
 1. Create a function called `fetchUserTodos` that uses the `Promise.all()` 
 method to fetch users and todos concurrently from the provided API endpoints and combine them based on the `userId`. 
 The function should return a promise that resolves with the combined data.
- Users endpoints [`https://jsonplaceholder.typicode.com/users`](https://jsonplaceholder.typicode.com/users)
- Todos endpoints [`https://jsonplaceholder.typicode.com/todos`](https://jsonplaceholder.typicode.com/todos) 
The returned promise should resolve into an array of users, where each user object has a new key `todos`. 
This key should contain an array of todos that belong to the user, 
determined by matching the `userId` of the todo with the `id` of the user. User objects may look like
 */
async function fetchUserTodos(urls) {
    try{
        const response = await Promise.all(urls.map(url => fetch(url)));
        response.map(res =>{
            if(!res.ok){
                throw new Error(`HTTP ERROR: ${res.status}`)
            }
        })

        let [users,todos] = await Promise.all(response.map(res => res.json()))
        let combined = users.map(user => ({
            ...user,
            todos: todos.filter( todo => todo.userId === user.id)
        }))
        console.log("Data:",(JSON.stringify(combined,null,2)))
    }
    catch(error){
        console.error(`Errro: ${error.message}`)
    }
    
}
 fetchUserTodos(["https://jsonplaceholder.typicode.com/users","https://jsonplaceholder.typicode.com/todos"])
 