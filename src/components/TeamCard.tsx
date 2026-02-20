interface TeamMember {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  badge: "Editor" | "Author" | "Administrator";
}

const badgeStyles: Record<string, string> = {
  Editor: "bg-secondary text-secondary-foreground",
  Author: "bg-accent/15 text-accent-foreground border border-gold/40",
  Administrator: "bg-primary text-primary-foreground",
};

const TeamCard = ({ name, role, description, imageUrl, badge }: TeamMember) => {
  return (
    <div className="group flex flex-col items-center text-center bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 border border-border/60">
      {/* Avatar */}
      <div className="relative mb-6">
        <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-beige group-hover:ring-gold/40 transition-all duration-300">
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        {/* Gold dot accent */}
        <span className="absolute bottom-1 right-1 w-4 h-4 bg-gold rounded-full border-2 border-card shadow-sm" />
      </div>

      {/* Role badge */}
      <span
        className={`font-body text-xs font-medium px-3 py-1 rounded-full mb-3 ${badgeStyles[badge]}`}
      >
        {badge}
      </span>

      {/* Name */}
      <h3 className="font-display text-xl font-semibold text-foreground mb-1">
        {name}
      </h3>

      {/* Role title */}
      <p className="font-body text-sm font-medium text-gold mb-4 uppercase tracking-widest">
        {role}
      </p>

      {/* Divider */}
      <div className="w-10 h-px bg-gold/40 mb-4" />

      {/* Description */}
      <p className="font-body text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default TeamCard;
export type { TeamMember };
