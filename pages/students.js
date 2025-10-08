import Link from "next/link";

export async function getServerSideProps() {
  const res = await fetch("http://localhost:3000/api/students");
  const students = await res.json();

  return { props: { students } };
}

export default function Students({ students }) {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>All Students</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((s) => (
          <li key={s.id}>
            <Link href={`/students/${s.id}`}>{s.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
