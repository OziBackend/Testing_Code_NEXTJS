export default function handler(req, res) {
    const students = [
      { id: 1, name: "Ali Khan", grade: "A", subject: "Math" },
      { id: 2, name: "Sara Malik", grade: "B", subject: "Science" },
      { id: 3, name: "Hassan Raza", grade: "A", subject: "English" },
    ];
  
    const { id } = req.query;
  
    if (id) {
      const student = students.find((s) => s.id === parseInt(id));
      return res.status(200).json(student || {});
    }
  
    res.status(200).json(students);
  }
  