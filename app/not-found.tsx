import Link from "next/link";
import { PageHeader, Container, primaryButton } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" intro="That address does not match a page on this site." />
      <Container className="py-6"><Link className={primaryButton} href="/">Go to the home page</Link></Container>
    </>
  );
}
