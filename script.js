/* ================================
   LOGIN
================================ */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username =
            document.getElementById("username").value.trim();

        const password =
            document.getElementById("password").value.trim();

        const loginMessage =
            document.getElementById("loginMessage");


        if (username === "admin" && password === "admin123") {

            loginMessage.innerHTML = `
                <div class="alert alert-success">
                    Login successful! Redirecting...
                </div>
            `;

            setTimeout(function () {

                window.location.href = "dashboard.html";

            }, 700);

        } else {

            loginMessage.innerHTML = `
                <div class="alert alert-danger">
                    Invalid username or password.
                </div>
            `;

        }

    });


    const togglePassword =
        document.getElementById("togglePassword");

    togglePassword.addEventListener("click", function () {

        const password =
            document.getElementById("password");

        if (password.type === "password") {

            password.type = "text";

            this.classList.remove("bi-eye");

            this.classList.add("bi-eye-slash");

        } else {

            password.type = "password";

            this.classList.remove("bi-eye-slash");

            this.classList.add("bi-eye");

        }

    });

}


/* ================================
   STUDENT DATA
================================ */

let students = [

    {
        id: "STU001",
        name: "Aarav Sharma",
        email: "aarav@gmail.com",
        course: "Full Stack Development",
        joiningDate: "2026-01-10",
        status: "Active"
    },

    {
        id: "STU002",
        name: "Diya Patel",
        email: "diya@gmail.com",
        course: "UI/UX Design",
        joiningDate: "2026-01-12",
        status: "Completed"
    },

    {
        id: "STU003",
        name: "Rohan Kumar",
        email: "rohan@gmail.com",
        course: "Data Analytics",
        joiningDate: "2026-01-15",
        status: "Pending"
    },

    {
        id: "STU004",
        name: "Ananya Singh",
        email: "ananya@gmail.com",
        course: "Cloud Computing",
        joiningDate: "2026-01-18",
        status: "Active"
    },

    {
        id: "STU005",
        name: "Vikram Rao",
        email: "vikram@gmail.com",
        course: "Full Stack Development",
        joiningDate: "2026-01-20",
        status: "Completed"
    },

    {
        id: "STU006",
        name: "Meera Nair",
        email: "meera@gmail.com",
        course: "UI/UX Design",
        joiningDate: "2026-01-22",
        status: "Active"
    },

    {
        id: "STU007",
        name: "Arjun Mehta",
        email: "arjun@gmail.com",
        course: "Data Analytics",
        joiningDate: "2026-01-25",
        status: "Pending"
    },

    {
        id: "STU008",
        name: "Ishita Das",
        email: "ishita@gmail.com",
        course: "Full Stack Development",
        joiningDate: "2026-01-28",
        status: "Active"
    },

    {
        id: "STU009",
        name: "Karan Shah",
        email: "karan@gmail.com",
        course: "UI/UX Design",
        joiningDate: "2026-02-01",
        status: "Completed"
    },

    {
        id: "STU010",
        name: "Nisha Verma",
        email: "nisha@gmail.com",
        course: "Full Stack Development",
        joiningDate: "2026-02-03",
        status: "Pending"
    }

];


/* ================================
   PAGE INITIALIZATION
================================ */

if (document.getElementById("studentTableBody")) {

    updateDashboard();

    renderStudents();

    renderCourseStatistics();

    renderCourseSummary();

    displayCurrentDate();

}


/* ================================
   NAVIGATION
================================ */

function showSection(sectionId) {

    document.querySelectorAll(".content-section")
        .forEach(section => {

            section.classList.remove("active-section");

        });


    const selectedSection =
        document.getElementById(sectionId);

    if (selectedSection) {

        selectedSection.classList.add("active-section");

    }


    document.querySelectorAll(".sidebar-menu li")
        .forEach(item => {

            item.classList.remove("active");

            if (item.dataset.section === sectionId) {

                item.classList.add("active");

            }

        });

}


document.querySelectorAll(".sidebar-menu li")
    .forEach(item => {

        item.addEventListener("click", function () {

            showSection(this.dataset.section);

        });

    });


/* ================================
   DASHBOARD COUNTS
================================ */

function updateDashboard() {

    const total =
        students.length;

    const active =
        students.filter(student =>
            student.status === "Active"
        ).length;

    const completed =
        students.filter(student =>
            student.status === "Completed"
        ).length;

    const pending =
        students.filter(student =>
            student.status === "Pending"
        ).length;


    document.getElementById("totalStudents").textContent =
        total;

    document.getElementById("activeStudents").textContent =
        active;

    document.getElementById("completedStudents").textContent =
        completed;

    document.getElementById("pendingStudents").textContent =
        pending;


    const badge =
        document.querySelector(".mini-badge");

    if (badge) {

        badge.textContent =
            `${total} Students`;

    }

}


/* ================================
   RENDER STUDENTS
================================ */

function renderStudents(searchText = "") {

    const tableBody =
        document.getElementById("studentTableBody");

    if (!tableBody) return;


    const filteredStudents =
        students.filter(student =>

            student.name
                .toLowerCase()
                .includes(searchText.toLowerCase())

        );


    tableBody.innerHTML = "";


    filteredStudents.forEach(student => {

        const initials =
            student.name
                .split(" ")
                .map(word => word[0])
                .join("")
                .substring(0, 2);


        const statusClass =
            student.status.toLowerCase();


        const row = document.createElement("tr");


        row.innerHTML = `

            <td>
                <strong>${student.id}</strong>
            </td>

            <td>

                <div class="student-name">

                    <div class="student-avatar">
                        ${initials}
                    </div>

                    ${student.name}

                </div>

            </td>

            <td>${student.email}</td>

            <td>${student.course}</td>

            <td>${formatDate(student.joiningDate)}</td>

            <td>

                <span class="status-badge status-${statusClass}">

                    ${student.status}

                </span>

            </td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editStudent('${student.id}')"
                >

                    <i class="bi bi-pencil"></i>

                </button>


                <button
                    class="action-btn delete-btn"
                    onclick="deleteStudent('${student.id}')"
                >

                    <i class="bi bi-trash"></i>

                </button>

            </td>

        `;


        tableBody.appendChild(row);

    });


    const countLabel =
        document.getElementById("studentCountLabel");


    if (countLabel) {

        countLabel.textContent =
            `${filteredStudents.length} students found`;

    }

}


/* ================================
   SEARCH
================================ */

const searchInput =
    document.getElementById("searchInput");


if (searchInput) {

    searchInput.addEventListener("input", function () {

        renderStudents(this.value);

    });

}


/* ================================
   ADD STUDENT
================================ */

const studentForm =
    document.getElementById("studentForm");


if (studentForm) {

    studentForm.addEventListener("submit", function (event) {

        event.preventDefault();


        const name =
            document.getElementById("studentName").value.trim();

        const email =
            document.getElementById("studentEmail").value.trim();

        const phone =
            document.getElementById("studentPhone").value.trim();

        const college =
            document.getElementById("collegeName").value.trim();

        const department =
            document.getElementById("department").value.trim();

        const course =
            document.getElementById("studentCourse").value;

        const joiningDate =
            document.getElementById("joiningDate").value;

        const status =
            document.getElementById("studentStatus").value;


        if (
            !name ||
            !email ||
            !phone ||
            !college ||
            !department ||
            !course ||
            !joiningDate ||
            !status
        ) {

            showToast(
                "Please fill all required fields.",
                "error"
            );

            return;

        }


        const newId =
            "STU" +
            String(students.length + 1)
                .padStart(3, "0");


        const newStudent = {

            id: newId,

            name: name,

            email: email,

            course: course,

            joiningDate: joiningDate,

            status: status

        };


        students.push(newStudent);


        studentForm.reset();


        updateDashboard();

        renderStudents();

        renderCourseStatistics();

        renderCourseSummary();


        showToast(
            "Student added successfully!",
            "success"
        );


        showSection("studentsSection");

    });

}


/* ================================
   DELETE STUDENT
================================ */

function deleteStudent(id) {

    const student =
        students.find(student =>
            student.id === id
        );


    if (!student) return;


    const confirmed =
        confirm(
            `Are you sure you want to delete ${student.name}?`
        );


    if (!confirmed) return;


    students =
        students.filter(student =>
            student.id !== id
        );


    updateDashboard();

    renderStudents();

    renderCourseStatistics();

    renderCourseSummary();


    showToast(
        "Student deleted successfully.",
        "success"
    );

}


/* ================================
   EDIT STUDENT
================================ */

function editStudent(id) {

    const student =
        students.find(student =>
            student.id === id
        );


    if (!student) return;


    document.getElementById("editId").value =
        student.id;


    document.getElementById("editName").value =
        student.name;


    document.getElementById("editEmail").value =
        student.email;


    document.getElementById("editCourse").value =
        student.course;


    document.getElementById("editStatus").value =
        student.status;


    const modal =
        new bootstrap.Modal(
            document.getElementById("editModal")
        );


    modal.show();

}


const saveEditBtn =
    document.getElementById("saveEditBtn");


if (saveEditBtn) {

    saveEditBtn.addEventListener("click", function () {

        const id =
            document.getElementById("editId").value;


        const student =
            students.find(student =>
                student.id === id
            );


        if (!student) return;


        student.name =
            document.getElementById("editName").value;


        student.email =
            document.getElementById("editEmail").value;


        student.course =
            document.getElementById("editCourse").value;


        student.status =
            document.getElementById("editStatus").value;


        updateDashboard();

        renderStudents();

        renderCourseStatistics();

        renderCourseSummary();


        bootstrap.Modal
            .getInstance(
                document.getElementById("editModal")
            )
            .hide();


        showToast(
            "Student updated successfully.",
            "success"
        );

    });

}


/* ================================
   COURSE STATISTICS
================================ */

function renderCourseStatistics() {

    const container =
        document.getElementById("courseStatistics");


    if (!container) return;


    const courses = {};


    students.forEach(student => {

        courses[student.course] =
            (courses[student.course] || 0) + 1;

    });


    const total =
        students.length;


    const courseIcons = {

        "Full Stack Development":
            ["bi-code-slash", "purple", "purple-bg"],

        "UI/UX Design":
            ["bi-phone", "blue", "blue-bg"],

        "Data Analytics":
            ["bi-bar-chart-line", "green", "green-bg"],

        "Cloud Computing":
            ["bi-cloud", "orange", "orange-bg"]

    };


    container.innerHTML = "";


    Object.entries(courses)
        .forEach(([course, count]) => {


            const percentage =
                Math.round(
                    (count / total) * 100
                );


            const iconData =
                courseIcons[course];


            container.innerHTML += `

                <div class="course-row">

                    <div class="course-icon ${iconData[1]}">

                        <i class="bi ${iconData[0]}"></i>

                    </div>


                    <div class="course-info">

                        <div class="course-title">

                            <span>${course}</span>

                            <strong>${count}</strong>

                        </div>


                        <div class="progress">

                            <div
                                class="progress-bar ${iconData[2]}"
                                style="width:${percentage}%"
                            ></div>

                        </div>


                        <small>
                            ${percentage}% of total students
                        </small>

                    </div>

                </div>

            `;

        });

}


/* ================================
   COURSE SUMMARY
================================ */

function renderCourseSummary() {

    const container =
        document.getElementById("courseSummary");


    if (!container) return;


    const total =
        students.length;


    const completed =
        students.filter(student =>
            student.status === "Completed"
        ).length;


    const active =
        students.filter(student =>
            student.status === "Active"
        ).length;


    const pending =
        students.filter(student =>
            student.status === "Pending"
        ).length;


    const completedPercent =
        Math.round(
            (completed / total) * 100
        );


    const activePercent =
        Math.round(
            (active / total) * 100
        );


    const pendingPercent =
        Math.round(
            (pending / total) * 100
        );


    const overallProgress =
        completedPercent + activePercent;


    container.innerHTML = `

        <div class="summary-item">

            <div class="summary-top">

                <span>
                    <i class="bi bi-check-circle-fill"></i>
                    Completed
                </span>

                <strong>${completed} Students</strong>

            </div>


            <div class="summary-progress">

                <div
                    class="summary-bar completed-bar"
                    style="width:${completedPercent}%"
                ></div>

            </div>

        </div>


        <div class="summary-item">

            <div class="summary-top">

                <span>
                    <i class="bi bi-lightning-charge-fill"></i>
                    Active
                </span>

                <strong>${active} Students</strong>

            </div>


            <div class="summary-progress">

                <div
                    class="summary-bar active-bar"
                    style="width:${activePercent}%"
                ></div>

            </div>

        </div>


        <div class="summary-item">

            <div class="summary-top">

                <span>
                    <i class="bi bi-hourglass-split"></i>
                    Pending
                </span>

                <strong>${pending} Students</strong>

            </div>


            <div class="summary-progress">

                <div
                    class="summary-bar pending-bar"
                    style="width:${pendingPercent}%"
                ></div>

            </div>

        </div>


        <div class="summary-footer">

            <div>

                <span class="summary-number">
                    ${overallProgress}%
                </span>

                <small>Overall Progress</small>

            </div>


            <div class="progress-circle">

                <span>${overallProgress}%</span>

            </div>

        </div>

    `;

}


/* ================================
   DATE
================================ */

function displayCurrentDate() {

    const dateElement =
        document.getElementById("currentDate");


    if (!dateElement) return;


    const today =
        new Date();


    dateElement.textContent =
        today.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

}


/* ================================
   FORMAT DATE
================================ */

function formatDate(dateString) {

    const date =
        new Date(dateString);


    return date.toLocaleDateString(
        "en-IN",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}


/* ================================
   PROFILE DROPDOWN
================================ */

const profileBtn =
    document.getElementById("profileBtn");


const profileMenu =
    document.getElementById("profileMenu");


if (profileBtn) {

    profileBtn.addEventListener("click", function (event) {

        event.stopPropagation();

        profileMenu.classList.toggle("show");

    });

}


document.addEventListener("click", function () {

    if (profileMenu) {

        profileMenu.classList.remove("show");

    }

});


/* ================================
   DARK MODE
================================ */

const darkModeBtn =
    document.getElementById("darkModeBtn");


if (darkModeBtn) {

    darkModeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");


        const icon =
            this.querySelector("i");


        if (document.body.classList.contains("dark-mode")) {

            icon.className =
                "bi bi-sun-fill";

            localStorage.setItem(
                "darkMode",
                "enabled"
            );

        } else {

            icon.className =
                "bi bi-moon-stars-fill";

            localStorage.setItem(
                "darkMode",
                "disabled"
            );

        }

    });


    if (
        localStorage.getItem("darkMode")
        === "enabled"
    ) {

        document.body.classList.add("dark-mode");

        darkModeBtn
            .querySelector("i")
            .className =
            "bi bi-sun-fill";

    }

}


/* ================================
   LOGOUT
================================ */

const logoutBtn =
    document.getElementById("logoutBtn");


if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        const confirmed =
            confirm(
                "Are you sure you want to logout?"
            );


        if (confirmed) {

            window.location.href =
                "login.html";

        }

    });

}


/* ================================
   TOAST MESSAGE
================================ */

function showToast(message, type) {

    const container =
        document.getElementById("toastContainer");


    if (!container) return;


    const toast =
        document.createElement("div");


    toast.className =
        `toast-message toast-${type}`;


    toast.innerHTML = `

        <strong>

            ${type === "success"
                ? "✓ Success"
                : "⚠ Error"}

        </strong>

        <br>

        ${message}

    `;


    container.appendChild(toast);


    setTimeout(function () {

        toast.remove();

    }, 3000);

}