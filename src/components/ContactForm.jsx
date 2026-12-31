import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

function ContactForm({ addContact, editContact, contact }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [image, setImage] = useState("");

  const [show, setShow] = useState(false);

  const handleClose = () => {
    setShow(false);
  };

  // Open form and pre-fill fields when editing
  const handleShow = () => {
    setFullName(contact ? contact.fullName : "");
    setEmail(contact ? contact.email : "");
    setPhoneNumber(contact ? contact.phoneNumber : "");
    setImage(contact ? contact.image : "");

    setShow(true);
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fullName.trim() || !email.trim()) {
      return;
    }

    const contactData = {
      id: contact ? contact.id : Date.now().toString(),
      fullName: fullName.trim(),
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      image: image.trim(),
    };

    if (contact) {
      editContact(contactData);
    } else {
      addContact(contactData);
    }

    handleClose();
  };

  return (
    <>
      {contact ? (
        <Button variant="warning" onClick={handleShow}>
          Edit
        </Button>
      ) : (
        <Button variant="primary" onClick={handleShow}>
          + Add Contact
        </Button>
      )}

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{contact ? "Edit Contact" : "New Contact"}</Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Full Name *</Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email *</Form.Label>

              <Form.Control
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>

              <Form.Control
                type="tel"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>

              <Form.Control
                type="url"
                placeholder="Enter image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>

            <Button
              type="submit"
              variant="primary"
              disabled={!fullName.trim() || !email.trim()}
            >
              {contact ? "Save Changes" : "Add Contact"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}

export default ContactForm;
