import React, { useEffect, useState } from "react";
import { Container, Table, Button, Modal, Form, Alert } from "react-bootstrap";
import axios from "axios";

const Post = () => {
  const [posts, setPosts] = useState([]);
  const [show, setShow] = useState(false);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    content: "",
  });

  // FETCH POSTS
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/posts");
      setPosts(res.data);
    } catch (err) {
      setError("Gagal memuat data post");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // OPEN MODAL ADD
  const handleShowAdd = () => {
    setEditId(null);
    setFormData({ title: "", content: "" });
    setShow(true);
  };

  // OPEN MODAL EDIT
  const handleShowEdit = (post) => {
    setEditId(post.id);
    setFormData({ title: post.title, content: post.content });
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setError("");
  };

  // SUBMIT ADD / EDIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:5000/posts/${editId}`, formData);
      } else {
        await axios.post("http://localhost:5000/posts", formData);
      }

      fetchPosts();
      handleClose();
    } catch (err) {
      setError("Gagal menyimpan post");
    }
  };

  // DELETE POST
  const handleDelete = async (id) => {
    if (!window.confirm("Hapus post ini?")) return;

    try {
      await axios.delete(`http://localhost:5000/posts/${id}`);
      fetchPosts();
    } catch (err) {
      alert("Gagal menghapus post");
    }
  };

  return (
    <Container className="mt-5">
      <h1 className="mb-4">Daftar Post</h1>

      <Button variant="primary" onClick={handleShowAdd} className="mb-3">
        + Tambah Post
      </Button>

      {error && <Alert variant="danger">{error}</Alert>}

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Judul</th>
            <th>Isi</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {posts.length > 0 ? (
            posts.map((post, index) => (
              <tr key={post.id}>
                <td>{index + 1}</td>
                <td>{post.title}</td>
                <td>{post.content}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    onClick={() => handleShowEdit(post)}
                    className="me-2"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(post.id)}
                  >
                    Hapus
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                Tidak ada post
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* MODAL */}
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit Post" : "Tambah Post"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Judul</Form.Label>
              <Form.Control
                type="text"
                name="title"
                placeholder="Masukkan judul"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Isi</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="content"
                placeholder="Masukkan isi post"
                value={formData.content}
                onChange={(e) =>
                  setFormData({ ...formData, content: e.target.value })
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

export default Post;
