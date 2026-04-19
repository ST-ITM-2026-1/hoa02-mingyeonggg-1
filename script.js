const toggleBtn = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    toggleBtn.textContent = '☀️ Light';
}

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        toggleBtn.textContent = '☀️ Light';
        localStorage.setItem('theme', 'dark');
    } else {
        toggleBtn.textContent = '🌑 Dark';
        localStorage.setItem('theme', 'light');
    }
});

async function fetchGithubProfile() {
    try {
        const response = await fetch('https://api.github.com/users/mingyeonggg');
        const data = await response.json();

        document.getElementById('github-avatar').src = data.avatar_url;
        document.getElementById('github-name').textContent = data.name;
        document.getElementById('github-bio').textContent = data.bio;
        document.getElementById('github-repos').textContent = data.public_repos;
        document.getElementById('github-followers').textContent = data.followers;
        document.getElementById('github-following').textContent = data.following;
    } catch (error) {
        document.getElementById('profile-info').innerHTML = '<p>Failed to load profile.</p>';
    }
}

async function fetchGithubRepos() {
    try {
        const response = await fetch('https://api.github.com/users/mingyeonggg/repos');
        const repos = await response.json();

        const repoList = document.getElementById('repo-list');
        repos.forEach(repo => {
            repoList.innerHTML += `
                <div class="repo-card">
                    <h4><a href="${repo.html_url}" target="_blank">${repo.name}</a></h4>
                    <p>${repo.description || 'No description'}</p>
                    <p>${repo.language || 'Unknown'}</p>
                    <p>Stars: ${repo.stargazers_count} / Forks: ${repo.forks_count}</p>
                </div>
            `;
        });
    } catch (error) {
        document.getElementById('repo-list').innerHTML = '<p>Failed to load repositories.</p>';
    }
}

if (document.getElementById('github-profile')) {
    fetchGithubProfile();
    fetchGithubRepos();
}

const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        const projects = document.querySelectorAll('#projects section');

        projects.forEach(project => {
            if (filter === 'all' || project.dataset.category === filter) {
                project.style.display = 'flex';
            } else {
                project.style.display = 'none';
            }
        });
    });
});