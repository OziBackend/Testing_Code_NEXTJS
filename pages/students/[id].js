export async function getServerSideProps(context) {
    const { id } = context.params;
    const res = await fetch(`http://localhost:3000/api/students?id=${id}`);
    const student = await res.json();
  
    return { props: { student } };
  }
  
  export default function StudentDetails({ student }) {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>{student.name}</h2>
        <p>Grade: {student.grade}</p>
        <p>Subject: {student.subject}</p>
      </div>
    );
  }
  