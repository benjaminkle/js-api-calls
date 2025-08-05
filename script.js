// Select DOM elements
const fetchBtn = document.getElementById("fetchBtn");
const xhrBtn = document.getElementById("xhrBtn");
const output = document.getElementById("output");

// Task 1: Fetch API - Using GET Request

fetchBtn.addEventListener("click", () => {
  // Make a GET request using fetch()
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
      if (!response.ok) throw new Error("Network response was not ok.");
      return response.json();
    })
    .then((data) => {
      // Display the title and body on the page
      output.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
    })
    .catch((error) => {
      // Handle errors
      output.innerHTML = `<p style="color: red;">Fetch error: ${error.message}</p>`;
    });
});

// Task 2: Using XMLHttpRequest

xhrBtn.addEventListener("click", () => {
  // Make a GET request using XMLHttpRequest
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/2");

  xhr.onload = () => {
    if (xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      // Display the title and body on the page
      output.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
    } else {
      // Handle HTTP errors
      output.innerHTML = `<p style="color: red;">XHR error: ${xhr.status}</p>`;
    }
  };

  xhr.onerror = () => {
    // Handle request failure
    output.innerHTML = `<p style="color: red;">XHR request failed.</p>`;
  };

  xhr.send();
});

// Task 3: Fetch API - Send data using POST

document.getElementById("postForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from reloading the page

  // Get input values
  const title = document.getElementById("postTitle").value;
  const body = document.getElementById("postBody").value;

  // Make a POST request using fetch()
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, body, userId: 1 }),
  })
    .then((res) => {
      if (!res.ok) throw new Error("POST request failed.");
      return res.json();
    })
    .then((data) => {
      // Show confirmation message
      output.innerHTML = `<p style="color: green;">Post submitted! ID: ${data.id}</p>`;
    })
    .catch((err) => {
      // Handle errors
      output.innerHTML = `<p style="color: red;">POST error: ${err.message}</p>`;
    });
});

// Task 4: XMLHttpRequest - PUT request

document.getElementById("putForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent form from reloading

  // Collect input values in form
  const id = document.getElementById("postId").value;
  const userId = document.getElementById("putUserId").value;
  const title = document.getElementById("putTitle").value;
  const body = document.getElementById("putBody").value;

  // ID Range Validation (1-10 for UserID and 1-100 for PostID)
  if (id < 1 || id > 100) {
    output.innerHTML = `<p style="color:red;">Post ID must be between 1 and 100.</p>`;
    return;
  }
  if (userId < 1 || userId > 10) {
    output.innerHTML = `<p style="color:red;">User ID must be between 1 and 10.</p>`;
    return;
  }

  const xhr = new XMLHttpRequest();
  xhr.open("PUT", `https://jsonplaceholder.typicode.com/posts/${id}`);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      const data = JSON.parse(xhr.responseText);
      output.innerHTML = `<p style="color: green;">Post Updated (ID: ${data.id}, User ID: ${data.userId}):<br><strong>${data.title}</strong><br>${data.body}</p>`;
    } else {
      output.innerHTML = `<p style="color: red;">PUT error: ${xhr.status}</p>`;
    }
  };

  xhr.onerror = () => {
    output.innerHTML = `<p style="color: red;">PUT request failed.</p>`;
  };

  // Send full object with user-defined userId
  xhr.send(
    JSON.stringify({
      id: Number(id),
      title,
      body,
      userId: Number(userId),
    })
  );
});
