function fetchWithRetry(url, retries = 3, delay = 500) {
  return new Promise((resolve, reject) => {
    const attemptFetch = (attempt) => {
      fetch(url)
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
          }
          return response.json();
        })
        .then(data => resolve(data))
        .catch(error => {
          if (attempt < retries) {
            console.log(`Retrying... (${attempt + 1}/${retries})`);

            setTimeout(() => {
              attemptFetch(attempt + 1);
            }, delay);

          } else {
            reject(new Error(`Request failed after ${retries} retries: ${error.message}`));
          }
        });
    };

    attemptFetch(0);  
  });
}
fetchWithRetry("https://jsonplaceholder.typicode.com/users", 3, 1000)
  .then(data => console.log("Success:", JSON.stringify(data,null,2)))
  .catch(err => console.error("Error:", err.message));
