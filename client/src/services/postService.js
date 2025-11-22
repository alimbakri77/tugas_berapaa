import api from "./api";

// CREATE POST
const createPost = async (postData) => {
    const response = await api.post("/posts", postData);
    return response.data;
};

// GET ALL POSTS
const getPosts = async () => {
    const response = await api.get("/posts");
    return response.data;
};

// GET POST BY ID
const getPostById = async (id) => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
};

// UPDATE POST
const updatePost = async (id, postData) => {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
};

// DELETE POST
const deletePost = async (id) => {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
};

const postService = {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost
};

export default postService;
