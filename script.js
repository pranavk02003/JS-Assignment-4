const apiURL = "https://jsonplaceholder.typicode.com/users"; 
const contactsDiv = document.getElementById("contacts");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");

// Fetch and display contacts
async function loadContacts() {
  try {
    const res = await fetch(apiURL);
    if (!res.ok) throw new Error("Failed to fetch contacts");
    const data = await res.json();
    displayContacts(data);
  } catch (error) {
    alert(error.message);
  }
}

// Display contacts on screen
function displayContacts(contacts) {
  contactsDiv.innerHTML = "";
  contacts.forEach(contact => {
    const div = document.createElement("div");
    div.className = "contact";
    div.innerHTML = `
      <span><b>${contact.name}</b> - ${contact.phone}</span>
      <div class="actions">
        <button onclick="updateContact(${contact.id})">Edit</button>
        <button onclick="deleteContact(${contact.id})">Delete</button>
      </div>
    `;
    contactsDiv.appendChild(div);
  });
}

// Add a new contact
addBtn.addEventListener("click", async () => {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(apiURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone })
    });
    const newContact = await res.json();
    alert("Contact added successfully!");
    loadContacts();
  } catch (error) {
    alert("Error adding contact");
  }
});

// Delete contact
async function deleteContact(id) {
  try {
    await fetch(`${apiURL}/${id}`, { method: "DELETE" });
    alert("Contact deleted!");
    loadContacts();
  } catch {
    alert("Failed to delete contact");
  }
}

// Update contact
async function updateContact(id) {
  const newName = prompt("Enter new name:");
  const newPhone = prompt("Enter new phone number:");
  if (!newName || !newPhone) return;

  try {
    await fetch(`${apiURL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newName, phone: newPhone })
    });
    alert("Contact updated!");
    loadContacts();
  } catch {
    alert("Failed to update contact");
  }
}

// Search contact
searchInput.addEventListener("input", async (e) => {
  const term = e.target.value.toLowerCase();
  try {
    const res = await fetch(apiURL);
    const data = await res.json();
    const filtered = data.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.phone.toLowerCase().includes(term)
    );
    displayContacts(filtered);
  } catch {
    alert("Search failed");
  }
});

loadContacts();