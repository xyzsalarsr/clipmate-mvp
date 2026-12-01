const FOUNDERS = [
  {
    name: "Salar",
    role: "Founder & CEO",
    bio: "Salar leads Clipmate and draws on his experience as a creator when working on edits.",
    photo: "https://clipmate.landix.design/images/salar_built.jpg",
  },
  {
    name: "Reza",
    role: "Client Experience Lead",
    bio: "Reza coordinates bookings and helps clients throughout their projects.",
    photo: "https://clipmate.landix.design/images/reza.jpg",
  },
];

export function Founders() {
  return (
    <section id="founders" style={{ paddingTop: 0 }}>
      <div className="wrap center">
        <p className="eyebrow">Meet the founders</p>
        <h2>
          Made by creators.
          <br />
          <span className="hl">For creators.</span>
        </h2>
        <p className="lead">
          We made YouTube videos ourselves before Clipmate. We know the hours behind an edit. Every founding order
          goes through one of us.
        </p>
      </div>
      <div className="wrap founders">
        {FOUNDERS.map((f) => (
          <article className="founder" key={f.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={f.photo} alt={`${f.name}, ${f.role} at Clipmate`} width={400} height={400} loading="lazy" />
            <div>
              <h3>{f.name}</h3>
              <span className="role">{f.role}</span>
              <p>{f.bio}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
