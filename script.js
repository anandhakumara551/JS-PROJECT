
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let currentFilter = "all";
let editingId = null;

// Save notes in LocalStorage
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Add or update note
function addNote() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();
    const category = document.getElementById("category").value;

    if (title === "" || content === "") {
        alert("Please enter title and note content!");
        return;
    }

    if (editingId !== null) {
        const note = notes.find(n => n.id === editingId);

        if (note) {
            note.title = title;
            note.content = content;
            note.category = category;
        }

        editingId = null;
    } else {
        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            category: category,
            pinned: false,
            date: new Date().toLocaleString()
        };

        notes.unshift(newNote);
    }

    saveNotes();
    clearForm();
    displayNotes();
}

// Clear form
function clearForm() {
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    document.getElementById("category").value = "Personal";
}

// Display notes
function displayNotes() {
    const notesList = document.getElementById("notesList");
    const search = document.getElementById("search").value.toLowerCase();

    notesList.innerHTML = "";

    let filteredNotes = notes.filter(note => {
        const matchesSearch =
            note.title.toLowerCase().includes(search) ||
            note.content.toLowerCase().includes(search);

        const matchesCategory =
            currentFilter === "all" ||
            (currentFilter === "pinned" && note.pinned) ||
            note.category === currentFilter;

        return matchesSearch && matchesCategory;
    });

    // Pinned notes appear first
    filteredNotes.sort((a, b) => b.pinned - a.pinned);

    if (filteredNotes.length === 0) {
        notesList.innerHTML = "<p>No notes found.</p>";
        return;
    }

    filteredNotes.forEach(note => {
        const card = document.createElement("div");
        card.className = "note-card";

        const heading = document.createElement("h3");
        heading.textContent = (note.pinned ? "📌 " : "") + note.title;

        const category = document.createElement("small");
        category.textContent = "Category: " + note.category;

        const paragraph = document.createElement("p");
        paragraph.textContent = note.content;

        const date = document.createElement("small");
        date.textContent = "Created: " + note.date;

        const pinButton = document.createElement("button");
        pinButton.className = "pin";
        pinButton.textContent = note.pinned ? "Unpin" : "Pin";
        pinButton.onclick = () => togglePin(note.id);

        const editButton = document.createElement("button");
        editButton.className = "edit";
        editButton.textContent = "Edit";
        editButton.onclick = () => editNote(note.id);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteNote(note.id);

        card.append(
            heading,
            category,
            paragraph,
            date,
            document.createElement("br"),
            pinButton,
            editButton,
            deleteButton
        );

        notesList.appendChild(card);
    });
}

// Edit note
function editNote(id) {
    const note = notes.find(n => n.id === id);

    if (!note) return;

    document.getElementById("title").value = note.title;
    document.getElementById("content").value = note.content;
    document.getElementById("category").value = note.category;

    editingId = id;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete note
function deleteNote(id) {
    if (confirm("Are you sure you want to delete this note?")) {
        notes = notes.filter(note => note.id !== id);

        saveNotes();
        displayNotes();
    }
}

// Pin and unpin note
function togglePin(id) {
    const note = notes.find(n => n.id === id);

    if (note) {
        note.pinned = !note.pinned;
        saveNotes();
        displayNotes();
    }
}

// Filter notes
function setFilter(filter) {
    currentFilter = filter;
    displayNotes();
}

// Initial display
displayNotes();
