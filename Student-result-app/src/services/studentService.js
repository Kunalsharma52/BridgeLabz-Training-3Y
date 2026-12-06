// All communication with JSON Server lives here.
const API_URL = "http://localhost:3001/students";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }
  // DELETE returns an empty object, so this is safe for every method
  return response.json();
}

const jsonHeaders = { "Content-Type": "application/json" };

// READ
export function getStudents() {
  return request(API_URL);
}

// CREATE
export function addStudent(student) {
  return request(API_URL, {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify(student),
  });
}

// UPDATE
export function updateStudent(id, student) {
  return request(API_URL + "/" + id, {
    method: "PUT",
    headers: jsonHeaders,
    body: JSON.stringify(student),
  });
}

// DELETE
export function deleteStudent(id) {
  return request(API_URL + "/" + id, { method: "DELETE" });
}
