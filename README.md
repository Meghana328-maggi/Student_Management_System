# EduSphere - Student Management System

A complete, production-quality Student Management System built using standard HTML5, CSS3, and modern Vanilla JavaScript (ES6). This application runs entirely in the user's browser, persisting student records securely inside the browser's Local Storage.

---

## 🚀 Key Features

* **Real-time Analytics Dashboard**: Custom charting drawn using pure HTML5 Canvas (Bar & Pie Charts) reflecting faculty department counts and cohort year distributions.
* **Complete CRUD Workflows**: Add, View, Edit, and Delete student accounts with responsive modal alerts.
* **Instant Dynamic Validation**: Real-time visual validation on inputs (e.g. required flags, email checks, 10-digit phone restrictions, name lengths) displaying instant success (green) or error (red) borders.
* **Dynamic Table Listing**: Features high-fidelity sorting by columns, multi-criteria dropdown filters (Department, Course, Year, Gender), search index lookup, and paginated records.
* **Bulk Import & Export**:
  * Download the complete database as backup files in JSON format.
  * Upload and merge JSON data copies directly.
  * Export search-matching student directories to CSV spreadsheets.
* **High Contrast Dark Mode**: Seamless visual switch using native CSS custom properties.
* **Print Views & ID Card Generator**:
  * Print official student lists directly from the browser.
  * Generate and print stylized student identity cards.
* **Keyboard Shortcuts**: Complete control using Alt keys for fast, mouse-free interactions.

---

## 🛠️ Technology Stack

* **Structure**: Semantic HTML5 tags.
* **Styling**: Vanilla CSS3 layout elements featuring Flexbox, CSS Grid, Media Queries, custom animations, and a polished Glassmorphism theme.
* **Scripting**: Modular Vanilla Javascript (ES6+) for local storage management, form validation, indexing, custom charts rendering, and toast triggers.
* **Assets**: High-definition vector graphics generated using professional generative models.
* **Dependencies**: **Zero** external libraries or frameworks (No React, Tailwind, Bootstrap, Node, or Database engines).

---

## 📂 Project Structure

```text
Student-Management-System/
│
├── index.html            # Portal page with navigation grids & stats widgets
├── dashboard.html        # Interactive analytics panels and Canvas charts
├── students.html         # Sortable, filterable, and paginated student lists
├── add-student.html      # Input sheet with real-time validation for registration
├── edit-student.html     # Prefilled sheets for updating existing records
│
├── css/
│     ├── style.css       # Core layout reset, theme variables, modals, and buttons
│     ├── dashboard.css   # Dashboard layout grid, stats cards, and tables
│     ├── students.css    # Directory layouts, filter inputs, and pagination controls
│     ├── forms.css       # Inputs, focus styles, and validation borders
│     └── responsive.css  # Viewport size adaptations for mobile/tablet screens
│
├── js/
│     ├── storage.js      # CRUD operations on Local Storage & seed presets
│     ├── validation.js   # Live regex validators and visual input feedback
│     ├── ui.js           # Header clock, dark theme, modals, and toast controllers
│     ├── app.js          # Central page router, forms handlers, and page loader
│     ├── dashboard.js    # Animated counters, canvas pie and bar chart renderers
│     ├── students.js     # Table drawing, deletion modal, exports, and printing
│     └── search.js       # Sorting and search matching functions
│
└── images/
      ├── logo.png        # Generated modern education system logo
      ├── banner.jpg      # High-definition welcome hero banner image
      └── avatar.png      # Default student silhouette profile image
```

---

## 🎹 Keyboard Shortcuts

Boost your efficiency with built-in access keys. Hold **`Alt`** followed by:

* **`H`** - Navigate to Home Page
* **`D`** - Navigate to Dashboard Analytics
* **`S`** - Navigate to Students Directory
* **`A`** - Navigate to Add Student Page
* **`L`** - Toggle Dark Mode Theme
* **`F`** - Focus Search Bar (Student Directory page only)

---

## 🎮 How to Run

1. Extract the `Student_Management_System.zip` file.
2. Navigate to the extracted folder.
3. Open `index.html` in any modern web browser (Google Chrome, Firefox, Microsoft Edge, Safari).
4. The system will automatically seed and load 8 mock student records in Local Storage on first boot so you can explore the features immediately.

---

## 🔮 Future Improvements

1. **IndexedDB Integration**: Shift database records to IndexedDB for high-capacity files and profile picture uploads.
2. **Custom Academic Reports**: Generate downloadable student report cards in PDF format.
3. **Advanced Profile Fields**: Support student course history, grade point average (GPA), and faculty records.
