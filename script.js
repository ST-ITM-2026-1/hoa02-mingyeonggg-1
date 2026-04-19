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