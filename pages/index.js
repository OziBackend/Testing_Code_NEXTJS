import Link from "next/link";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Welcome to Teacher Dashboard</h1>
      <p>Manage your students and view their details easily.</p>
      <Link href="/students">Go to Students →</Link>
    </div>
  );
}
