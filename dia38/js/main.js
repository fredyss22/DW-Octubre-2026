const navLinks = document.querySelectorAll('nav a');
const contentDiv = document.querySelector('main');
let currentPage = "home.html"

navLinks.forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        currentPage = this.getAttribute('href');
        loadPage(currentPage);
    });
});

function loadPage(page) {
    contentDiv.classList.add('loading');
    contentDiv.innerHTML = '';
    setTimeout(() => {
        contentDiv.classList.remove('loading');
        fetch(page)
            .then(response => response.text())
            .then(data => {
                contentDiv.innerHTML = data;
                currentPage = page;
            })
            .catch(error => console.error('Error loading page:', error));

    }, 1500);
}

// Load the initial page
contentDiv.classList.add('loading');
setTimeout(() => {
    loadPage(currentPage);
}, 1500);