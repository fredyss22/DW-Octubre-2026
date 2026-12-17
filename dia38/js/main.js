const navButton = document.querySelectorAll('nav button');
const contentDiv = document.querySelector('.pagina');

navButton.forEach(link => {

    link.addEventListener('click', function (event) {

        let currentPage = this.getAttribute('data-page');
        loadPage(currentPage);
    });
});

function loadPage(page) {
    contentDiv.classList.remove('fade-in');
    contentDiv.innerHTML = '';

    fetch(page)
        .then(response => {
            if (!response.ok) {

                throw new Error("No se encuentra" + page);
            }
            return response.text();
        })
        .then(data => {

            contentDiv.innerHTML = data;
            contentDiv.classList.add('fade-in');
        })

        .catch(error => console.error('Error loading page:', error));
}
