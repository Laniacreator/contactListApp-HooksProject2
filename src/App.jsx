import { useEffect, useState } from "react";
import "./App.css";

import ContactList from "./components/ContactList.jsx";
import ContactForm from "./components/ContactForm.jsx";
import SearchBar from "./components/SearchBar.jsx";

import { contactList } from "./data/contactsData.js";

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load contacts from localStorage
  useEffect(() => {
    const storedContacts = localStorage.getItem("contacts");

    if (storedContacts) {
      try {
        const parsedContacts = JSON.parse(storedContacts);

        setContacts(
          Array.isArray(parsedContacts) ? parsedContacts : contactList,
        );
      } catch {
        setContacts(contactList);
      }
    } else {
      setContacts(contactList);
    }

    setIsLoaded(true);
  }, []);

  // Save contacts whenever the list changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("contacts", JSON.stringify(contacts));
    }
  }, [contacts, isLoaded]);

  // Add contact
  const addContact = (newContact) => {
    setContacts((currentContacts) => [newContact, ...currentContacts]);
  };

  // Delete contact
  const deleteContact = (idToDelete) => {
    setContacts((currentContacts) =>
      currentContacts.filter((contact) => contact.id !== idToDelete),
    );
  };

  // Edit contact
  const editContact = (contactToEdit) => {
    setContacts((currentContacts) =>
      currentContacts.map((contact) =>
        contact.id === contactToEdit.id ? contactToEdit : contact,
      ),
    );
  };

  // Search and sort contacts
  const filteredContacts = contacts
    .filter((contact) =>
      contact.fullName.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => {
      const result = a.fullName.localeCompare(b.fullName, undefined, {
        sensitivity: "base",
      });

      return sortOrder === "asc" ? result : -result;
    });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>My Contacts</h1>
        <p>Manage all your contacts in one place.</p>
      </header>

      <ContactForm addContact={addContact} />

      <SearchBar
        search={search}
        setSearch={setSearch}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      <ContactList
        contacts={filteredContacts}
        deleteContact={deleteContact}
        editContact={editContact}
      />
    </div>
  );
}

export default App;
