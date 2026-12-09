
const resources = [
    {
        id: "html-basics",
        title: "Структура HTML-документа",
        category: "HTML",
        url: "https://example.com/html",
        free: true,
        duration: 30
    },
    {
        id: "semantic-html",
        title: "Семантика и формы",
        category: "HTML",
        url: "https://example.com/forms",
        free: true,
        duration: 45
    },
    {
        id: "css-grid",
        title: "CSS Grid и адаптивность",
        category: "CSS",
        url: "https://example.com/grid",
        free: false,
        duration: 50
    },
    {
        id: "js-arrays",
        title: "Массивы JavaScript",
        category: "JavaScript",
        url: "https://example.com/arrays",
        free: true,
        duration: 40
    },
    {
        id: "js-async",
        title: "Асинхронный JavaScript",
        category: "JavaScript",
        url: "https://example.com/async",
        free: false,
        duration: 60
    },
    {
        id: "react-ui",
        title: "React-компоненты",
        category: "React",
        url: "https://example.com/react",
        free: true,
        duration: 55
    }
];

function searchResources(resources, searchText) {
    return resources.filter(resource =>
        resource.title.toLowerCase().includes(searchText.toLowerCase())
    );
}

function filterByCategory(resources, category) {
    if (category === "all") {
        return resources;
    }

    return resources.filter(resource =>
        resource.category === category
    );
}

function sortByTitle(resources) {
    return [...resources].sort((a, b) =>
        a.title.localeCompare(b.title, "ru")
    );
}

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const sortButton = document.querySelector("#sort");
const results = document.querySelector("#results");

let isSorted = false;

function formatResource(resource) {
    const price = resource.free ? "Бесплатно" : "Платно";

    return `
        <article>
            <h3>${resource.title}</h3>
            <p>Категория: ${resource.category}</p>
            <p>Длительность: ${resource.duration} минут</p>
            <p>${price}</p>
            <a href="${resource.url}" target="_blank" rel="noopener noreferrer">
                Подробнее
            </a>
        </article>
    `;
}

function updateResources() {
    let filteredResources = searchResources(
        resources,
        searchInput.value
    );

    filteredResources = filterByCategory(
        filteredResources,
        categorySelect.value
    );

    if (isSorted) {
        filteredResources = sortByTitle(filteredResources);
    }

    results.innerHTML = filteredResources
        .map(formatResource)
        .join("");

    if (filteredResources.length === 0) {
        results.textContent = "Ничего не найдено";
    }
}

searchInput.addEventListener("input", updateResources);
categorySelect.addEventListener("change", updateResources);

sortButton.addEventListener("click", function () {
    isSorted = !isSorted;
    updateResources();
});

updateResources();
