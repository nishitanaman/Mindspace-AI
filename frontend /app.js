const API = "http://localhost:5000";

async function addNote() {
  const text = document.getElementById("noteInput").value;

  await fetch(`${API}/notes`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ text })
  });

  document.getElementById("noteInput").value = "";
  loadNotes();
}

async function loadNotes() {
  const res = await fetch(`${API}/notes`);
  const notes = await res.json();

  const container = document.getElementById("notesContainer");
  container.innerHTML = "";

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      ${note.text}
      <button onclick="deleteNote('${note._id}')">❌</button>
    `;
    container.appendChild(div);
  });
}

async function deleteNote(id) {
  await fetch(`${API}/notes/${id}`, { method: "DELETE" });
  loadNotes();
}

async function searchNotes() {
  const query = document.getElementById("searchInput").value;

  const res = await fetch(`${API}/search?q=${query}`);
  const notes = await res.json();

  const container = document.getElementById("notesContainer");
  container.innerHTML = "";

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerText = note.text;
    container.appendChild(div);
  });
}

loadNotes();