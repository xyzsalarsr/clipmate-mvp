import { Nav, Footer } from "@/components/Nav";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="legal">
        <div className="wrap wrap-narrow">
          <p className="eyebrow">Legal</p>
          <h1>{title}</h1>
          <p className="legal-updated">Last updated: {updated}</p>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
