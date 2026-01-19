// ========== MINI SOCIAL MEDIA APP ========== //
// Concepts used:
// 1. DOM Manipulation
// 2. Event Listeners
// 3. Local Storage for data persistence
// 4. Dynamic HTML rendering
// 5. Basic state management using arrays

// Select important elements
const postInput = document.getElementById('postInput');
const postBtn = document.getElementById('postBtn');
const feed = document.getElementById('feed');

// Initialize posts array
let posts = JSON.parse(localStorage.getItem('posts')) || [];

// Function to render all posts to the DOM
function renderPosts() {
  feed.innerHTML = ''; // clear before rendering
  posts.forEach((post, index) => {
    const postEl = document.createElement('div');
    postEl.classList.add('post');

    // Template for each post
    postEl.innerHTML = `
      <p>${post.text}</p>
      <div class="post-actions">
        <button class="like-btn">❤️ ${post.likes}</button>
        <button class="delete-btn">🗑 Delete</button>
      </div>
    `;

    // Like button event
    postEl.querySelector('.like-btn').addEventListener('click', () => {
      posts[index].likes++;
      saveAndRender();
    });

    // Delete button event
    postEl.querySelector('.delete-btn').addEventListener('click', () => {
      posts.splice(index, 1);
      saveAndRender();
    });

    feed.appendChild(postEl);
  });
}

// Function to add a new post
function addPost() {
  const text = postInput.value.trim();
  if (text === '') return alert('Please write something!');
  
  const newPost = {
    text,
    likes: 0,
    createdAt: new Date().toISOString()
  };

  posts.unshift(newPost); // Add new post to the top
  postInput.value = ''; // Clear textarea
  saveAndRender();
}

// Save posts to localStorage
function saveAndRender() {
  localStorage.setItem('posts', JSON.stringify(posts));
  renderPosts();
}

// Event listener for posting
postBtn.addEventListener('click', addPost);

// Initial render
renderPosts();
