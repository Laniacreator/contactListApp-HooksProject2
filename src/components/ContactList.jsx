import ContactCard from "./ContactCard.jsx";

function ContactList({ contacts, deleteContact, editContact }) {
  return (
    <div className="contact-list">
      {contacts.length > 0 ? (
        contacts.map((contact) => (
          <ContactCard
            key={contact.id}
            contact={contact}
            deleteContact={deleteContact}
            editContact={editContact}
          />
        ))
      ) : (
        <p className="no-contacts">No contacts found.</p>
      )}
    </div>
  );
}

export default ContactList;
