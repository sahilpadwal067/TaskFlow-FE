import axios from "axios"

const API=axios.create({
    baseURL:"https://taskflow-be-zl6t.onrender.com/api/tasks",
});

export default API;
