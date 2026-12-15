let students=[];
let editIndex = -1;
loadStudents();
async function loadStudents() {
    try{
      const response= await fetch("/api/students");
       students= await response.json();
       displayStudents();
    }
    catch(error){
        console.log("Error loading students",error)
    }
}
   async function addStudent(){
    const name=document.getElementById("name").value;
    const age=document.getElementById("age").value;
    const department=document.getElementById("department").value;
        if (name === "" || age === "" || department === "") {
        alert("Please fill all fields");
        return;
    }
    const student = {
        name: name,
        age: age,
        department: department

    };
  try {
        if (editIndex !== -1) {
            const id = students[editIndex]._id;
            const response = await fetch(
                `/api/students/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                }
            );
            const data = await response.json();
            alert(data.message);
            editIndex = -1;
            document.querySelector(
                ".form-box button"
            ).innerText = "Add Student";
        }
                else {
            const response = await fetch(
                "/api/students",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(student)
                }
            );
            const data = await response.json();
            alert(data.message);
        }
        clearForm();
        loadStudents();
    } catch (error) {
        console.log("Error:", error);
    }
}
function displayStudents() {
    const studentList =
        document.getElementById("studentList");
    studentList.innerHTML = "";
    students.forEach((student, index) => {
        const row =
            document.createElement("tr");
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.department}</td>
            <td>
                <button
                    onclick="editStudent(${index})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteStudent('${student._id}')">
                    Delete
                </button>
            </td>
        `;
        studentList.appendChild(row);
    });
}
function editStudent(index) {
    const student = students[index];
    document.getElementById("name").value =
        student.name;
    document.getElementById("age").value =
        student.age;
    document.getElementById("department").value =
        student.department;
    editIndex = index;
    document.querySelector(
        ".form-box button"
    ).innerText = "Update Student";
}
async function deleteStudent(id) {
    try {
        const response = await fetch(
            `/api/students/${id}`,
            {
                method: "DELETE"
            }
        );
        const data = await response.json();
        alert(data.message);
        loadStudents();
    } catch (error) {
        console.log("Error:", error);
    }
}
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("department").value = "";
}
