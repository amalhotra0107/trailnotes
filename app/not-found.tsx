import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>Trail not found</h1>
      <p>Sorry, this trail does not exist.</p>
      <Link href="/">Back to trails</Link>
    </div>
  );
}