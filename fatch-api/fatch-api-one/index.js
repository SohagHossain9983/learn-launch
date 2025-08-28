


// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then ((response) => response.json())
// .then((data) => {
//     console.log("post data:" data)
//   })


// fetch("https://jsonplaceholder.typicode.com/posts")
//   .then((response) => response.json())
//   .then((data) => {
//     console.log(data)
//     const MainDiv = document.querySelector('.fetch-api-area')
//     let allCards = "" 

//     data?.forEach((post) => {
//       allCards += `
//         <div class="fetch-api-card">
//           <h2 class="fetch-api-title">${post.title}</h2>
//           <img class="fetch-api-img" src="../assets/fetch-api-img-one.webp" alt="Post Image" />
//           <p class="fetch-api-description">${post.body}</p>
//           <a class="fetch-api-button" href="#">Details</a>
//         </div>
//       `
//     })

//     MainDiv.innerHTML = allCards
//   })


fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((data) => {
    const MainDiv = document.querySelector('.fetch-api-area')

    data?.forEach((post) => {
      MainDiv.innerHTML += `
        <div class="fetch-api-card">
          <h2 class="fetch-api-title"> Id: ${post.id} - ${post.title}</h2>
          <img class="fetch-api-img" src="../assets/fetch-api-img-one.webp" alt="Post Image" />
          <p class="fetch-api-description">${post.body}</p>
          <a class="fetch-api-button" href="./details.html?id=${post.id}">Details</a>
        </div>
      `
    })
  })

// for details page
const urlParams = new URLSearchParams(window.location.search)
const id = urlParams.get("id")

fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  .then((response) => response.json())
  .then((data) => {
    const MainDiv = document.querySelector('.fetch-api-detaisl')
    const post = data
    MainDiv.innerHTML = `
        <div class="fetch-api-card">
          <h2 class="fetch-api-title"> Id: ${post.id} - ${post.title}</h2>
          <img class="fetch-api-img" src="../assets/fetch-api-img-one.webp" alt="Post Image" />
          <p class="fetch-api-description">${post.body}</p>
          <a class="details-button" href="./index.html">Go back</a>
        </div>
      `
  })