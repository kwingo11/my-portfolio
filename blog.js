function getSlugFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("slug");
}

function loadPostList() {
  fetch("posts.json")
    .then(res => res.json())
    .then(posts => {
      const list = document.getElementById("post-list");
      posts
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .forEach(post => {
          const card = document.createElement("div");
          card.className = "card";
          card.innerHTML = `
            <a href="post.html?slug=${post.slug}"><h3>${post.title}</h3></a>
            <p>${post.date}</p>
          `;
          list.appendChild(card);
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
