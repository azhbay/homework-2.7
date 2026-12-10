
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


function createResourceCard(resource) {
    const article = document.createElement("article");

    const title = document.createElement("h3");
    title.textContent = resource.title;

    const category = document.createElement("p");
    category.textContent = `Категория: ${resource.category}`;

    const duration = document.createElement("p");
    duration.textContent = `Длительность: ${resource.duration} минут`;

    const price = document.createElement("p");
    price.textContent = resource.free ? "Бесплатно" : "Платно";

    const link = document.createElement("a");
    link.textContent = "Подробнее";
    link.href = resource.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    article.append(title, category, duration, price, link);

    return article;
}



function renderResources(items, container) {
    const resourceList = container.querySelector("#resource-list");
    const emptyMessage = container.querySelector("#empty-message");

    resourceList.textContent = "";

    if (items.length === 0) {
        emptyMessage.textContent = "Ничего не найдено";
        return;
    }

    emptyMessage.textContent = "";

    items.forEach(resource => {
        const card = createResourceCard(resource);
        resourceList.append(card);
    });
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

    renderResources(filteredResources, results);
}


searchInput.addEventListener("input", updateResources);
categorySelect.addEventListener("change", updateResources);

sortButton.addEventListener("click", function () {
    isSorted = !isSorted;
    updateResources();
});

updateResources();
