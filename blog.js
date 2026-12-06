function getSlugFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("slug");
}

function loadPostList() {
  fetch("posts.json")
    .then(res => res.json())
    .then(posts => {
      const list = document.getElementById("post-list");
      posts.forEach(post => {
        const li = document.createElement("li");
        li.innerHTML = `<a href="post.html?slug=${post.slug}">${post.title}</a> — ${post.date}`;
        list.appendChild(li);
      });
    });
}

function loadPost() {
  const slug = getSlugFromURL();
  fetch("posts.json")
    .then(res => res.json())
    .then(posts => {
      const post = posts.find(p => p.slug === slug);
      if (!post) {
        document.getElementById("post-title").textContent = "Post not found";
        return;
      }
      document.getElementById("post-title").textContent = post.title;
      document.getElementById("post-date").textContent = post.date;
      document.getElementById("post-content").textContent = post.content;
    });
}
