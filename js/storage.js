/**
 * Storage Module - Manages Local Storage operations for the Student Management System
 */
const Storage = (() => {
  const STORAGE_KEY = 'sms_students_data';

  // Sample data to initialize the system if empty
  const SEED_DATA = [
    {
      id: "STU2026001",
      name: "Arjun Sharma",
      email: "arjun.sharma@university.edu",
      phone: "9876543210",
      course: "Computer Science Engineering",
      department: "Engineering",
      year: "3rd",
      gender: "Male",
      dob: "2005-04-12",
      address: "123 Green Glen Layout, Bangalore, Karnataka",
      photoUrl: "",
      addedDate: "2026-01-15T10:30:00.000Z"
    },
    {
      id: "STU2026002",
      name: "Priya Patel",
      email: "priya.patel@university.edu",
      phone: "8765432109",
      course: "Information Technology",
      department: "Engineering",
      year: "2nd",
      gender: "Female",
      dob: "2006-08-22",
      address: "456 Skyline Towers, Mumbai, Maharashtra",
      photoUrl: "",
      addedDate: "2026-02-10T14:45:00.000Z"
    },
    {
      id: "STU2026003",
      name: "Rohan Verma",
      email: "rohan.verma@university.edu",
      phone: "7654321098",
      course: "Business Administration",
      department: "Management",
      year: "1st",
      gender: "Male",
      dob: "2007-01-05",
      address: "78 Park Street, Kolkata, West Bengal",
      photoUrl: "",
      addedDate: "2026-06-01T09:15:00.000Z"
    },
    {
      id: "STU2026004",
      name: "Ananya Iyer",
      email: "ananya.iyer@university.edu",
      phone: "6543210987",
      course: "Data Science",
      department: "Engineering",
      year: "4th",
      gender: "Female",
      dob: "2004-11-30",
      address: "12 Temple Road, Chennai, Tamil Nadu",
      photoUrl: "",
      addedDate: "2026-01-20T11:00:00.000Z"
    },
    {
      id: "STU2026005",
      name: "Aditya Roy",
      email: "aditya.roy@university.edu",
      phone: "9123456780",
      course: "Economics",
      department: "Social Sciences",
      year: "2nd",
      gender: "Male",
      dob: "2006-05-18",
      address: "89 Ring Road, New Delhi",
      photoUrl: "",
      addedDate: "2026-03-05T16:20:00.000Z"
    },
    {
      id: "STU2026006",
      name: "Meera Nair",
      email: "meera.nair@university.edu",
      phone: "9988776655",
      course: "English Literature",
      department: "Humanities",
      year: "3rd",
      gender: "Female",
      dob: "2005-09-14",
      address: "42 Coconut Grove, Kochi, Kerala",
      photoUrl: "",
      addedDate: "2026-04-18T10:00:00.000Z"
    },
    {
      id: "STU2026007",
      name: "Vikram Malhotra",
      email: "vikram.m@university.edu",
      phone: "8877665544",
      course: "Mechanical Engineering",
      department: "Engineering",
      year: "1st",
      gender: "Male",
      dob: "2007-07-25",
      address: "15 Hill View, Dehradun, Uttarakhand",
      photoUrl: "",
      addedDate: "2026-07-10T13:10:00.000Z"
    },
    {
      id: "STU2026008",
      name: "Sneha Gupta",
      email: "sneha.gupta@university.edu",
      phone: "7766554433",
      course: "Financial Accounting",
      department: "Management",
      year: "4th",
      gender: "Female",
      dob: "2004-03-02",
      address: "67 Sector 15, Noida, Uttar Pradesh",
      photoUrl: "",
      addedDate: "2026-01-08T08:30:00.000Z"
    }
  ];

  // Helper to save complete array back to Local Storage
  const saveToStorage = (students) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  };

  return {
    /**
     * Initializes and returns students list. Seeds if empty.
     */
    init: () => {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        saveToStorage(SEED_DATA);
        return SEED_DATA;
      }
      return JSON.parse(data);
    },

    /**
     * Get all students
     */
    getAllStudents: () => {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    },

    /**
     * Get a student by ID
     */
    getStudentById: (id) => {
      const students = Storage.getAllStudents();
      return students.find(s => s.id === id) || null;
    },

    /**
     * Save a new student
     */
    saveStudent: (student) => {
      const students = Storage.getAllStudents();
      // Ensure unique ID
      if (students.some(s => s.id === student.id)) {
        throw new Error(`Student ID ${student.id} already exists.`);
      }
      // Ensure unique Email
      if (students.some(s => s.email.toLowerCase() === student.email.toLowerCase())) {
        throw new Error(`Email ${student.email} is already registered.`);
      }
      
      student.addedDate = new Date().toISOString();
      students.unshift(student); // Add to the top
      saveToStorage(students);
      return student;
    },

    /**
     * Update an existing student's details
     */
    updateStudent: (updatedStudent) => {
      const students = Storage.getAllStudents();
      const index = students.findIndex(s => s.id === updatedStudent.id);
      
      if (index === -1) {
        throw new Error(`Student with ID ${updatedStudent.id} not found.`);
      }

      // Check for email duplicates in OTHER records
      const emailDuplicate = students.some(
        (s, i) => i !== index && s.email.toLowerCase() === updatedStudent.email.toLowerCase()
      );
      if (emailDuplicate) {
        throw new Error(`Email ${updatedStudent.email} is already registered to another student.`);
      }

      // Keep original addedDate if not provided
      updatedStudent.addedDate = updatedStudent.addedDate || students[index].addedDate;
      students[index] = updatedStudent;
      saveToStorage(students);
      return updatedStudent;
    },

    /**
     * Delete student by ID
     */
    deleteStudent: (id) => {
      let students = Storage.getAllStudents();
      const initialLength = students.length;
      students = students.filter(s => s.id !== id);
      
      if (students.length === initialLength) {
        return false;
      }
      
      saveToStorage(students);
      return true;
    },

    /**
     * Wipes database and reseeds it
     */
    clearAll: () => {
      localStorage.removeItem(STORAGE_KEY);
      return Storage.init();
    },

    /**
     * Export all students as JSON string
     */
    exportJSON: () => {
      const students = Storage.getAllStudents();
      return JSON.stringify(students, null, 2);
    },

    /**
     * Import students from JSON
     */
    importJSON: (jsonData) => {
      try {
        const parsed = JSON.parse(jsonData);
        if (!Array.isArray(parsed)) {
          throw new Error("JSON root element must be an array of students.");
        }

        // Validate structure of imported objects
        const validated = parsed.map(s => {
          if (!s.id || !s.name || !s.email || !s.course || !s.department || !s.year || !s.gender) {
            throw new Error(`Invalid student record details: ${JSON.stringify(s)}`);
          }
          return {
            id: String(s.id),
            name: String(s.name),
            email: String(s.email),
            phone: String(s.phone || ''),
            course: String(s.course),
            department: String(s.department),
            year: String(s.year),
            gender: String(s.gender),
            dob: String(s.dob || ''),
            address: String(s.address || ''),
            photoUrl: String(s.photoUrl || ''),
            addedDate: String(s.addedDate || new Date().toISOString())
          };
        });

        // To avoid duplicate IDs, we will merge, giving preference to imported records
        const studentsMap = {};
        
        // Load existing
        Storage.getAllStudents().forEach(s => {
          studentsMap[s.id] = s;
        });

        // Overwrite or append imported
        validated.forEach(s => {
          studentsMap[s.id] = s;
        });

        const mergedStudents = Object.values(studentsMap);
        // Sort descending by addedDate
        mergedStudents.sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
        
        saveToStorage(mergedStudents);
        return mergedStudents.length;
      } catch (err) {
        throw new Error("Import failed: " + err.message);
      }
    }
  };
})();
