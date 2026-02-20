import Navbar from "@/components/Navbar";
import TeamCard from "@/components/TeamCard";
import type { TeamMember } from "@/components/TeamCard";
import heroImage from "@/assets/hero-team.jpg";
import { Shield, Edit3, PenLine, Users } from "lucide-react";

const teamMembers: TeamMember[] = [
  {
    name: "Sarah Johnson",
    role: "Content Editor",
    badge: "Editor",
    description:
      "Sarah manages and updates all website content including menus, blog posts, and promotions. She ensures all information is accurate, engaging, and aligned with the restaurant's brand voice.",
    imageUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Michael Chen",
    role: "Site Planner / Designer",
    badge: "Author",
    description:
      "Michael designs the website layout and user experience. He ensures the site is visually appealing, easy to navigate, and optimized for customer engagement.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "David Rodriguez",
    role: "Web Developer",
    badge: "Author",
    description:
      "David develops and maintains the website using modern technologies. He ensures fast performance, responsive design, and integration with backend services.",
    imageUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Emma Williams",
    role: "Administrator / Manager",
    badge: "Administrator",
    description:
      "Emma oversees website operations, manages user roles, and ensures smooth collaboration between all team members for optimal restaurant performance.",
    imageUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
];

const roles = [
  {
    icon: Edit3,
    title: "Editor",
    description: "Can create, edit, and publish content — menus, promotions, and blog posts.",
    count: 1,
    color: "text-secondary-foreground",
    bgColor: "bg-secondary",
  },
  {
    icon: PenLine,
    title: "Author",
    description: "Can draft content and submit for review. Manages own posts and designs.",
    count: 2,
    color: "text-accent-foreground",
    bgColor: "bg-accent/15 border border-gold/30",
  },
  {
    icon: Shield,
    title: "Administrator",
    description: "Full access — manages users, roles, settings, and all site operations.",
    count: 1,
    color: "text-primary-foreground",
    bgColor: "bg-primary",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ── Hero Section ── */}
      <section
        id="home"
        className="relative min-h-[88vh] flex items-center justify-center overflow-hidden"
      >
        {/* Background image */}
        <img
          src={heroImage}
          alt="Restaurant kitchen team"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay */}
        <div className="absolute inset-0 hero-overlay" />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto animate-fade-up">
          {/* Ornament */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="w-12 h-px bg-gold/70" />
            <span className="font-body text-xs text-gold uppercase tracking-[0.35em]">
              La Maison Restaurant
            </span>
            <span className="w-12 h-px bg-gold/70" />
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Meet Our{" "}
            <span className="text-gold italic">Team</span>
          </h1>

          <p className="font-body text-lg sm:text-xl text-primary-foreground/80 leading-relaxed max-w-xl mx-auto">
            The talented people behind our restaurant experience — crafting every detail with passion and care.
          </p>

          {/* Scroll indicator */}
          <div className="mt-14 flex flex-col items-center gap-2 opacity-60">
            <span className="font-body text-xs text-primary-foreground/70 uppercase tracking-widest">
              Scroll
            </span>
            <div className="w-px h-10 bg-gold/60 animate-pulse" />
          </div>
        </div>
      </section>

      {/* ── Team Section ── */}
      <section id="team" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16 animate-fade-up">
            <span className="font-body text-xs text-gold uppercase tracking-[0.35em] mb-4 block">
              The People
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our Dedicated Team
            </h2>
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-8 h-px bg-gold/50" />
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="w-8 h-px bg-gold/50" />
            </div>
            <p className="font-body text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Each member brings unique expertise to ensure your dining experience and our digital presence exceed expectations.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <div
                key={member.name}
                className="animate-fade-up"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <TeamCard {...member} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Decorative divider ── */}
      <div className="flex items-center justify-center gap-4 py-2 px-6">
        <span className="flex-1 max-w-xs h-px bg-border" />
        <span className="w-2 h-2 rounded-full bg-gold/60" />
        <span className="flex-1 max-w-xs h-px bg-border" />
      </div>

      {/* ── Roles Section ── */}
      <section className="py-24 px-6 bg-cream/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 animate-fade-up">
            <span className="font-body text-xs text-gold uppercase tracking-[0.35em] mb-4 block">
              Access Control
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              User Role Structure
            </h2>
            <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto">
              Our website uses a structured role system powered by the backend — ensuring secure collaboration and access management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {roles.map((role, idx) => (
              <div
                key={role.title}
                className="animate-fade-up bg-card rounded-2xl p-8 border border-border/60 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <div className={`inline-flex p-3 rounded-xl mb-5 ${role.bgColor}`}>
                  <role.icon className={`w-5 h-5 ${role.color}`} />
                </div>
                <div className="flex items-end justify-between mb-3">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <span className="font-body text-xs text-muted-foreground bg-muted rounded-full px-2 py-0.5">
                    {role.count} {role.count === 1 ? "user" : "users"}
                  </span>
                </div>
                <div className="w-8 h-px bg-gold/40 mb-4" />
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>

          {/* Info callout */}
          <div className="mt-10 rounded-2xl border border-gold/30 bg-gold/5 p-6 flex gap-4 items-start animate-fade-up">
            <Users className="w-5 h-5 text-gold mt-0.5 shrink-0" />
            <div>
              <p className="font-body text-sm font-medium text-foreground mb-1">
                Secure Role Management
              </p>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">
                Roles are stored in a dedicated <code className="text-gold font-mono">user_roles</code> table, separate from user profiles, using Row-Level Security policies. This prevents privilege escalation and keeps the system auditable and secure.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-primary py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-xl font-semibold text-primary-foreground">
              La Maison
            </p>
            <p className="font-body text-xs text-primary-foreground/50 mt-1">
              Fine dining, crafted with passion.
            </p>
          </div>

          <ul className="flex gap-6 flex-wrap justify-center">
            {["Home", "Menu", "About", "Our Team", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="font-body text-xs text-primary-foreground/60 hover:text-gold transition-colors duration-200"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <p className="font-body text-xs text-primary-foreground/40">
            © 2026 La Maison. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
