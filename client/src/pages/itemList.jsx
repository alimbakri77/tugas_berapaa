import React, { useEffect, useState } from "react";
import { Container, Table, Button, Modal, Form, Alert } from "react-bootstrap";
import axios from "axios";

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({ name: "", price: "" });

  // FETCH DATA
  const fetchItems = async () => {
    try {
      const res = await axios.get("http://localhost:5000/items");
      setItems(res.data);
    } catch (err) {
      setError("Gagal memuat data item");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // OPEN MODAL (Tambah / Edit)
  const handleShowAdd = () => {
    setEditId(null);
    setFormData({ name: "", price: "" });
    setShow(true);
  };

  const handleShowEdit = (item) => {
    setEditId(item.id);
    setFormData({ name: item.name, price: item.price });
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setError("");
  };

  // SUBMIT TAMBAH / EDIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/items/${editId}`, formData);
      } else {
        await axios.post("http://localhost:5000/items", formData);
      }

      fetchItems();
      handleClose();
    } catch (err) {
      setError("Gagal menyimpan data");
    }
  };

  // HAPUS
  const handleDelete = async (id) => {
    if (!window.confirm("Hapus item ini?")) return;

    try {
      await axios.delete(`http://localhost:5000/items/${id}`);
      fetchItems();
    } catch (err) {
      alert("Gagal menghapus item");
    }
  };

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Daftar Item</h1>

      <Button variant="primary" onClick={handleShowAdd} className="mb-3">
        + Tambah Item
      </Button>

      {error && <Alert variant="danger">{error}</Alert>}

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Nama Item</th>
            <th>Harga</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>Rp {item.price}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => handleShowEdit(item)}
                    className="me-2"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(item.id)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                Tidak ada item
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* MODAL ADD/EDIT */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit Item" : "Tambah Item"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nama Item</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Masukkan nama item"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Harga</Form.Label>
              <Form.Control
                type="number"
                name="price"
                placeholder="Masukkan harga"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Simpan
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ItemList;
