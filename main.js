
const defaultResources = [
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

function loadResources() {
    const savedResources = localStorage.getItem("resources");

    if (savedResources === null) {
        return defaultResources;
    }

    try {
        const parsedResources = JSON.parse(savedResources);

        if (!Array.isArray(parsedResources)) {
            return defaultResources;
        }

        return parsedResources;
    } catch {
        return defaultResources;
    }
}

let resources = loadResources();

function saveResources() {
    const resourcesJSON = JSON.stringify(resources);

    localStorage.setItem("resources", resourcesJSON);
}


function loadNotes() {
    const savedNotes = localStorage.getItem("notes");

    if (savedNotes === null) {
        return [];
    }

    try {
        const parsedNotes = JSON.parse(savedNotes);

        if (!Array.isArray(parsedNotes)) {
            return [];
        }

        const validNotes = parsedNotes.filter(note =>
            note &&
            typeof note.id === "string" &&
            typeof note.text === "string" &&
            note.text.trim() !== ""
        );

        const uniqueNotes = validNotes.filter((note, index, array) =>
            array.findIndex(item => item.id === note.id) === index
        );

        return uniqueNotes;
    } catch {
        return [];
    }
}


let notes = loadNotes();
function saveNotes() {
    const notesJSON = JSON.stringify(notes);

    localStorage.setItem("notes", notesJSON);
}

function createNote(text) {
    const id = typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `note-${Date.now()}-${Math.random()}`;

    const newNote = {
        id: id,
        text: text
    };

    notes.push(newNote);
    saveNotes();
}

function updateNote(id, newText) {
    const note = notes.find(item => item.id === id);

    if (!note) {
        return;
    }

    note.text = newText;
    saveNotes();
}

function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    saveNotes();
}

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
const resourceListElement = document.querySelector("#resource-list");
const allResourcesTab = document.querySelector("#all-resources-tab");
const favoritesTab = document.querySelector("#favorites-tab");
const allResourcesSection = document.querySelector("#all-resources-section");
const favoritesSection = document.querySelector("#favorites-section");
const resourceForm = document.querySelector("#resource-form");
const resourceTitle = document.querySelector("#resource-title");
const resourceCategory = document.querySelector("#resource-category");
const resourceUrl = document.querySelector("#resource-url");
const formError = document.querySelector("#form-error");
const clearStorageButton = document.querySelector("#clear-storage");
const resourcesCount = document.querySelector("#resources-count");
const noteForm = document.querySelector("#note-form");
const noteInput = document.querySelector("#note-input");
const noteError = document.querySelector("#note-error");
const notesList = document.querySelector("#notes-list");


const savedCategory = sessionStorage.getItem("homeworkSelectedCategory");

if (savedCategory) {
    categorySelect.value = savedCategory;
}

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

    const favoriteButton = document.createElement("button");
    const favoriteText = document.createElement("span");
favoriteText.textContent = resource.favorite
    ? "Убрать из избранного"
    : "В избранное";

favoriteButton.append(favoriteText);
    favoriteButton.dataset.action = "favorite";
    favoriteButton.dataset.id = resource.id;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Удалить";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = resource.id;

    article.append(
        title,
        category,
        duration,
        price,
        link,
        favoriteButton,
        deleteButton
    );

    return article;
}


function renderResources(items, container) {
    const resourceList = container.querySelector("#resource-list");
    const favoritesList = container.querySelector("#favorites-list");
    const emptyMessage = container.querySelector("#empty-message");

    resourceList.textContent = "";
    favoritesList.textContent = "";

    const favorites = resources.filter(resource => resource.favorite);

    if (items.length === 0) {
        emptyMessage.textContent = "Ничего не найдено";
    } else {
        emptyMessage.textContent = "";

        items.forEach(resource => {
            const card = createResourceCard(resource);
            resourceList.append(card);
        });
    }

    favorites.forEach(resource => {
        const card = createResourceCard(resource);
        favoritesList.append(card);
    });
    resourcesCount.textContent = `Найдено ресурсов: ${items.length}`;
}

function renderNotes() {
    notesList.textContent = "";

    if (notes.length === 0) {
        notesList.textContent = "Заметок пока нет";
        return;
    }

    notes.forEach(note => {
        const article = document.createElement("article");

        const text = document.createElement("p");
        text.textContent = note.text;

        const editButton = document.createElement("button");
        editButton.textContent = "Редактировать";
        editButton.dataset.action = "edit";
        editButton.dataset.id = note.id;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Удалить";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.id = note.id;

        article.append(text, editButton, deleteButton);
        notesList.append(article);
    });
}


notesList.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button || !event.currentTarget.contains(button)) {
        return;
    }

    const noteId = button.dataset.id;
    const action = button.dataset.action;

    const note = notes.find(item => item.id === noteId);

    if (!note) {
        return;
    }

    if (action === "delete") {
        deleteNote(noteId);
    }

    if (action === "edit") {
        const newText = prompt("Измените текст заметки:", note.text);

        if (newText === null) {
            return;
        }

        if (!newText.trim()) {
            noteError.textContent = "Текст заметки не может быть пустым";
            return;
        }

        updateNote(noteId, newText.trim());
    }

    noteError.textContent = "";
    renderNotes();
});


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

results.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button || !event.currentTarget.contains(button)) {
        return;
    }

    const resourceId = button.dataset.id;
const action = button.dataset.action;

if (!resourceId || !["favorite", "delete"].includes(action)) {
    return;
}
    const resource = resources.find(item => item.id === resourceId);

    if (!resource) {
        return;
    }

    if (action === "favorite") {
        resource.favorite = !resource.favorite;
    }

    if (action === "delete") {
        const index = resources.findIndex(item => item.id === resourceId);
        resources.splice(index, 1);
    }
    saveResources();
    updateResources();
});

searchInput.addEventListener("input", updateResources);
categorySelect.addEventListener("change", function () {
    sessionStorage.setItem("homeworkSelectedCategory", categorySelect.value);

    updateResources();
});

sortButton.addEventListener("click", function () {
    isSorted = !isSorted;
    updateResources();
});
allResourcesTab.addEventListener("click", function () {
    allResourcesSection.hidden = false;
    favoritesSection.hidden = true;
});

favoritesTab.addEventListener("click", function () {
    allResourcesSection.hidden = true;
    favoritesSection.hidden = false;
});
clearStorageButton.addEventListener("click", function () {
    localStorage.removeItem("resources");

    resources = [...defaultResources];

    updateResources();
});

resourceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = resourceTitle.value.trim();
    const category = resourceCategory.value;
    const url = resourceUrl.value.trim();

    if (!title) {
        formError.textContent = "Введите название ресурса";
        return;
    }

    try {
        new URL(url);
    } catch {
        formError.textContent = "Введите корректную ссылку";
        return;
    }

    const isDuplicate = resources.some(resource =>
        resource.title.toLowerCase() === title.toLowerCase() &&
        resource.url === url
    );

    if (isDuplicate) {
        formError.textContent = "Такой ресурс уже добавлен";
        return;
    }

    const newResource = {
        id: Date.now().toString(),
        title: title,
        category: category,
        url: url,
        free: true,
        duration: 30
    };

    resources.push(newResource);
    saveResources();
    resourceForm.reset();
    formError.textContent = "";

    updateResources();
});


noteForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = noteInput.value.trim();

    if (!text) {
        noteError.textContent = "Введите текст заметки";
        return;
    }

    createNote(text);

    noteForm.reset();
    noteError.textContent = "";

    renderNotes();
});

updateResources();
renderNotes();
