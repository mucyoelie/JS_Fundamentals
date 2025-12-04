/*
const apiUrls = [
  'https://jsonplaceholder.typicode.com/posts/4',
  'https://jsonplaceholder.typicode.com/posts/5',
  'https://jsonplaceholder.typicode.com/posts/6'
];
 */
async function multiple(urls) {
  try {
    let response = await Promise.all(urls.map(url => fetch(url)));
    response.forEach(res => {
      if (!res.ok) {
        throw new Error("Network Error");
      }
    });

    let data = await Promise.all(response.map(res => res.json()));
    console.log("Data:", data);
  } catch (error) {
    console.error("Error:", error.message);
  }
}
multiple([
  'https://jsonplaceholder.typicode.com/posts/4',
  'https://jsonplaceholder.typicode.com/posts/5',
  'https://jsonplaceholder.typicode.com/posts/6'
]);