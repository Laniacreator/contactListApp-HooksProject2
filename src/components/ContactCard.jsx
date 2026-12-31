import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import ContactForm from "./ContactForm.jsx";

function ContactCard({ contact, deleteContact, editContact }) {
  const handleDelete = () => {
    if (
      window.confirm(`Are you sure you want to delete ${contact.fullName}?`)
    ) {
      deleteContact(contact.id);
    }
  };

  return (
    <Card className="contact-card">
      <Card.Img
        variant="top"
        src={contact.image || "https://i.pravatar.cc/300"}
        alt={contact.fullName}
        onError={(e) => {
          e.currentTarget.src = "https://i.pravatar.cc/300";
        }}
      />

      <Card.Body>
        <Card.Title>{contact.fullName}</Card.Title>

        <Card.Text>
          <strong>Email:</strong> {contact.email}
        </Card.Text>

        <Card.Text>
          <strong>Phone:</strong> {contact.phoneNumber || "Not provided"}
        </Card.Text>

        <div className="contact-actions">
          <ContactForm editContact={editContact} contact={contact} />

          <Button variant="danger" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ContactCard;
