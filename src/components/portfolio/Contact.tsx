import { useEffect, useState } from "react";
import { useProfile } from "@/context/ProfileContext";

const WENLICE_EMAIL = "info@wenlice.com";
const WENLICE_WEBSITE = "https://wenlice.com";

const Contact = () => {
  const profile = useProfile();
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [profile.id]);

  const profileImgSrc = !imgError && profile.profileImage ? profile.profileImage : null;

  return (
    <section id="contact" className="section-padding bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-3">
            Work With Us
          </p>
          <h2 className="text-4xl font-bold mb-4">Hire via WenLice</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            {profile.name} is part of the WenLice team. To discuss projects,
            collaborations, or hiring, reach out to us directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Developer showcase card */}
          <div className="card-glass rounded-2xl p-8">
            <div className="flex items-start gap-5 mb-5">
              {profileImgSrc ? (
                <img
                  src={profileImgSrc}
                  alt={profile.name}
                  className="w-20 h-20 rounded-xl object-cover object-top border-2 border-primary/20 flex-shrink-0"
                  onError={() => setImgError(true)}
                  onLoad={(e) => {
                    const img = e.currentTarget;
                    if (img.naturalWidth <= 1 && img.naturalHeight <= 1) setImgError(true);
                  }}
                />
              ) : (
                <div className="w-20 h-20 rounded-xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center text-2xl font-bold text-primary flex-shrink-0">
                  {profile.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold mb-1">{profile.name}</h3>
                <p className="text-primary font-semibold mb-2">{profile.title}</p>
                <p className="text-muted-foreground text-xs">{profile.tagline}</p>
              </div>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed text-justify mb-5">
              {profile.bio}
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base">📍</span>
                <span className="text-muted-foreground">{profile.location}</span>
              </div>
              {profile.availability && (
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base">✅</span>
                  <span className="text-muted-foreground">{profile.availability}</span>
                </div>
              )}
            </div>
          </div>

          {/* WenLice contact card */}
          <div className="card-glass rounded-2xl p-8 flex flex-col gap-6">
            <div>
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">WenLice</p>
              <h3 className="text-2xl font-bold mb-3">
                Interested in working with {profile.name.split(" ")[0]}?
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                All engagements with our developers are managed through WenLice.
                Contact us to discuss your requirements, timeline, and how{" "}
                {profile.name.split(" ")[0]} can contribute to your project.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base flex-shrink-0">💼</span>
                <div>
                  <p className="font-medium text-foreground">Project Engagements</p>
                  <p className="text-muted-foreground text-xs mt-0.5">Full-time, part-time, and contract roles available</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base flex-shrink-0">⚡</span>
                <div>
                  <p className="font-medium text-foreground">Quick Response</p>
                  <p className="text-muted-foreground text-xs mt-0.5">We typically respond within 24 hours</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-base flex-shrink-0">🌐</span>
                <div>
                  <p className="font-medium text-foreground">Remote-Friendly</p>
                  <p className="text-muted-foreground text-xs mt-0.5">Open to global clients and remote collaboration</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={`mailto:${WENLICE_EMAIL}?subject=${encodeURIComponent(`Hiring Inquiry - ${profile.name}`)}&body=${encodeURIComponent(`Hi WenLice team,\n\nI'm interested in working with ${profile.name}. Here are my requirements:\n\n`)}`}
                className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all hover-lift glow-primary text-center text-sm"
              >
                ✉️ Email WenLice
              </a>
              <a
                href={WENLICE_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl card-glass border border-border/60 font-semibold hover:border-primary/40 transition-all hover-lift text-center text-sm"
              >
                🌐 Visit Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
