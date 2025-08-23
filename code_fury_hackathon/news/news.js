const API_KEY = "17005818c1ea48ca9c57cedd88d1a27d";
const newsList = document.getElementById("newsList");

async function fetchCyberNews() {
  try {
    const res = await fetch(`https://newsapi.org/v2/everything?q=cybersecurity+fraud&language=en&sortBy=publishedAt&apiKey=${API_KEY}`);
    const data = await res.json();
    newsList.innerHTML = "";
    if(data.articles.length === 0){
      newsList.innerHTML = "<li>No news found.</li>";
      return;
    }

    data.articles.slice(0, 5).forEach(article => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="${article.url}" target="_blank">${article.title}</a>`;
      newsList.appendChild(li);
    });
  } catch (err) {
    newsList.innerHTML = "<li>Failed to load news. Try again later.</li>";
    console.error(err);
  }
}

// Fetch news on page load
fetchCyberNews();

