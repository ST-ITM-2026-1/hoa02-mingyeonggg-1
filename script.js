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
