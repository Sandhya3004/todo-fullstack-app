const username="user";
const password="431327d3-d70c-493b-9a69-5bbfb9702157";
const BASE_URL = "http://localhost:4040/todos";

async function getAllTodos() {
    try {
        const response = await fetch(BASE_URL, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`GET failed: ${response.status}`);
        }

        const data = await response.json();
        console.log("All Todos:", data);
    } catch (error) {
        console.error("Error in GET:", error.message);
    }
}

async function createTodo() {
    try {
        const response = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "Learn Node + Spring",
                description: "Testing from app.js",
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error(`POST failed: ${response.status}`);
        }

        const data = await response.json();
        console.log("Created Todo:", data);
    } catch (error) {
        console.error("Error in POST:", error.message);
    }
}

async function updateTodo(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "Updated from Node",
                description: "Updated successfully",
                completed: true
            })
        });

        if (!response.ok) {
            throw new Error(`PUT failed: ${response.status}`);
        }

        const data = await response.json();
        console.log("Updated Todo:", data);
    } catch (error) {
        console.error("Error in PUT:", error.message);
    }
}

async function deleteTodo(id) {
    try {
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error(`DELETE failed: ${response.status}`);
        }

        console.log(`Todo with ID ${id} deleted successfully`);
    } catch (error) {
        console.error("Error in DELETE:", error.message);
    }
}


//getAllTodos();
//createTodo();
updateTodo(4);
 //deleteTodo(1);