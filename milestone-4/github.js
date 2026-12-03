// GitHub profile card.
// Fetches public profile data from the GitHub REST API and displays it.
// Shows an error message in the page if the request fails.

const GITHUB_USER = "haleybjohnson123-droid";
const githubCard = document.querySelector("#github-card");

function showProfile(data) {
  githubCard.innerHTML = "";

  const img = document.createElement("img");
  img.src = data.avatar_url;
  img.alt = `GitHub profile picture of ${data.login}`;
  img.width = 80;
  img.height = 80;
  img.className = "github-avatar";

  const info = document.createElement("div");

  const name = document.createElement("p");
  name.className = "github-name";
  name.textContent = data.name || data.login;

  const stats = document.createElement("p");
  stats.textContent = `Public repositories: ${data.public_repos} | Followers: ${data.followers}`;

  const link = document.createElement("a");
  link.href = data.html_url;
  link.textContent = `View ${data.login} on GitHub`;

  info.append(name, stats, link);
  githubCard.append(img, info);
}

function showError() {
  githubCard.innerHTML = "";
  const message = document.createElement("p");
  message.className = "error-message";
  message.textContent = "The GitHub profile could not be loaded right now. ";

  const link = document.createElement("a");
  link.href = `https://github.com/${GITHUB_USER}`;
  link.textContent = "Visit my GitHub profile directly.";

  message.append(link);
  githubCard.append(message);
}

fetch(`https://api.github.com/users/${GITHUB_USER}`)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }
    return response.json();
  })
  .then(showProfile)
  .catch((error) => {
    console.warn(error.message);
    showError();
  });
