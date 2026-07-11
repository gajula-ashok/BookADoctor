import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import axios from "axios";
import { message } from "antd";

const AddDocs = () => {
  const [document, setDocument] = useState(null);
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!document) {
      return message.error("Please select a document");
    }

    const formData = new FormData();

    formData.append("document", document);
    formData.append("description", description);

    try {
      const res = await axios.post(
        "http://localhost:8001/api/user/upload-document",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        message.success("Document Uploaded Successfully");
        setDocument(null);
        setDescription("");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Upload Failed");
    }
  };

  return (
    <div className="container mt-5">

      <Card className="shadow">

        <Card.Header className="bg-primary text-white">
          <h4>Upload Medical Document</h4>
        </Card.Header>

        <Card.Body>

          <Form onSubmit={handleSubmit}>

            <Form.Group className="mb-3">

              <Form.Label>
                Document Description
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="Ex: Blood Report"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />

            </Form.Group>

            <Form.Group className="mb-4">

              <Form.Label>
                Select Document
              </Form.Label>

              <Form.Control
                type="file"
                onChange={(e) =>
                  setDocument(e.target.files[0])
                }
              />

            </Form.Group>

            <Button
              variant="primary"
              type="submit"
            >
              Upload Document
            </Button>

          </Form>

        </Card.Body>

      </Card>

    </div>
  );
};

export default AddDocs;