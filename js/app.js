/**
 * App Module - Main application orchestrator and Page router.
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Storage (seeds mockup data on first run)
  Storage.init();

  // 2. Identify the current page dynamically
  const path = window.location.pathname;
  const page = path.split('/').pop() || 'index.html';
  
  let activePage = 'home';
  let pageTitle = 'Welcome Admin';
  let breadcrumbs = [{ name: 'Home', link: 'index.html' }];

  if (page.includes('dashboard.html')) {
    activePage = 'dashboard';
    pageTitle = 'Dashboard Analytics';
    breadcrumbs.push({ name: 'Dashboard', link: 'dashboard.html' });
  } else if (page.includes('students.html')) {
    activePage = 'students';
    pageTitle = 'Student Directory';
    breadcrumbs.push({ name: 'Students', link: 'students.html' });
  } else if (page.includes('add-student.html')) {
    activePage = 'add-student';
    pageTitle = 'Add New Student';
    breadcrumbs.push({ name: 'Students', link: 'students.html' }, { name: 'Add Student', link: 'add-student.html' });
  } else if (page.includes('edit-student.html')) {
    activePage = 'students'; // keep students sidebar selected
    pageTitle = 'Modify Student Profile';
    breadcrumbs.push({ name: 'Students', link: 'students.html' }, { name: 'Edit Student', link: 'edit-student.html' });
  } else {
    activePage = 'home';
    pageTitle = 'Home Portal';
  }

  // 3. Initialize Shared Layout components
  UI.init({
    activePage,
    pageTitle,
    breadcrumbs
  });

  // 4. Page Specific Routing Logic
  if (page.includes('add-student.html')) {
    initAddStudentPage();
  } else if (page.includes('edit-student.html')) {
    initEditStudentPage();
  } else if (page.includes('index.html') || page === '') {
    initHomePage();
  }
});

/**
 * Controller for Homepage (index.html)
 */
function initHomePage() {
  const students = Storage.getAllStudents();
  
  // Update counter widgets on Homepage
  document.getElementById('home-total-students').textContent = students.length;
  
  // Calculate distinct counts
  const depts = new Set(students.map(s => s.department));
  const courses = new Set(students.map(s => s.course));
  document.getElementById('home-total-depts').textContent = depts.size;
  document.getElementById('home-total-courses').textContent = courses.size;

  // Render recent 3 additions feed
  const feed = document.getElementById('home-recent-feed');
  if (!feed) return;

  const recent = [...students]
    .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
    .slice(0, 3);

  feed.innerHTML = '';
  if (recent.length === 0) {
    feed.innerHTML = `<p style="color:var(--text-muted); text-align:center; padding: 20px;">No registered student records.</p>`;
    return;
  }

  recent.forEach(s => {
    const avatar = s.photoUrl || 'images/avatar.png';
    const div = document.createElement('div');
    div.className = 'recent-feed-item';
    div.innerHTML = `
      <img src="${avatar}" alt="${s.name}" class="feed-avatar" onerror="this.src='images/avatar.png'">
      <div class="feed-details">
        <span class="feed-name">${s.name}</span>
        <span class="feed-meta">${s.course} (${s.id})</span>
      </div>
      <span class="feed-time">${formatRelativeTime(s.addedDate)}</span>
    `;
    feed.appendChild(div);
  });
}

/**
 * Controller for Creating Students (add-student.html)
 */
function initAddStudentPage() {
  const form = document.getElementById('add-student-form');
  if (!form) return;

  // 1. Generate unique Student ID for preview/convenience
  const txtId = document.getElementById('input-id');
  if (txtId) {
    const currentYear = new Date().getFullYear();
    const students = Storage.getAllStudents();
    const sequenceNum = students.length + 101;
    txtId.value = `STU${currentYear}${sequenceNum}`;
  }

  // 2. Setup live form validation
  Validation.setupLiveValidation(form, false, null);

  // 3. Handle Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Run entire verification
    const isValid = Validation.validateForm(form, false, null);
    if (!isValid) {
      UI.showToast("Please correct the highlighted validation errors.", "error");
      return;
    }

    // Capture Form Object
    const formData = new FormData(form);
    const newStudent = {
      id: formData.get('id').trim(),
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      phone: formData.get('phone').trim(),
      course: formData.get('course').trim(),
      department: formData.get('department'),
      year: formData.get('year'),
      gender: formData.get('gender'),
      dob: formData.get('dob'),
      address: formData.get('address').trim(),
      photoUrl: formData.get('photoUrl').trim()
    };

    UI.showSpinner();
    setTimeout(() => {
      try {
        Storage.saveStudent(newStudent);
        UI.hideSpinner();
        UI.showToast("Student profile successfully registered!", "success");
        form.reset();
        setTimeout(() => {
          window.location.href = 'students.html';
        }, 1200);
      } catch (err) {
        UI.hideSpinner();
        UI.showToast(err.message, "error");
      }
    }, 800);
  });
}

/**
 * Controller for Editing Students (edit-student.html)
 */
function initEditStudentPage() {
  const form = document.getElementById('edit-student-form');
  if (!form) return;

  // 1. Retrieve query ID parameter
  const urlParams = new URLSearchParams(window.location.search);
  const studentId = urlParams.get('id');

  if (!studentId) {
    UI.showToast("No Student ID provided.", "error");
    setTimeout(() => window.location.href = 'students.html', 1000);
    return;
  }

  // 2. Fetch student details
  const student = Storage.getStudentById(studentId);
  if (!student) {
    UI.showToast(`Student profile with ID ${studentId} not found.`, "error");
    setTimeout(() => window.location.href = 'students.html', 1500);
    return;
  }

  // 3. Prepopulate form inputs
  document.getElementById('input-id').value = student.id;
  document.getElementById('input-name').value = student.name;
  document.getElementById('input-email').value = student.email;
  document.getElementById('input-phone').value = student.phone;
  document.getElementById('input-course').value = student.course;
  document.getElementById('select-dept').value = student.department;
  document.getElementById('select-year').value = student.year;
  document.getElementById('select-gender').value = student.gender;
  document.getElementById('input-dob').value = student.dob;
  document.getElementById('input-address').value = student.address;
  document.getElementById('input-photo').value = student.photoUrl;

  const originalEmail = student.email;

  // 4. Setup Validation
  Validation.setupLiveValidation(form, true, originalEmail);

  // 5. Save Modifications
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isValid = Validation.validateForm(form, true, originalEmail);
    if (!isValid) {
      UI.showToast("Please correct the highlighted validation errors.", "error");
      return;
    }

    const formData = new FormData(form);
    const updatedStudent = {
      id: studentId, // maintain ID
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      phone: formData.get('phone').trim(),
      course: formData.get('course').trim(),
      department: formData.get('department'),
      year: formData.get('year'),
      gender: formData.get('gender'),
      dob: formData.get('dob'),
      address: formData.get('address').trim(),
      photoUrl: formData.get('photoUrl').trim()
    };

    UI.showSpinner();
    setTimeout(() => {
      try {
        Storage.updateStudent(updatedStudent);
        UI.hideSpinner();
        UI.showToast(`Successfully updated ${updatedStudent.name}'s profile!`, "success");
        setTimeout(() => {
          window.location.href = 'students.html';
        }, 1200);
      } catch (err) {
        UI.hideSpinner();
        UI.showToast(err.message, "error");
      }
    }, 800);
  });
}

/**
 * Format timestamp to friendly time lapse text
 */
function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 60) return 'Just now';
  
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay === 1) return 'Yesterday';
  return `${diffDay} days ago`;
}
