import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "@/contexts/LanguageContext";
import teamCarlos from "@/assets/team-carlos.png";
import teamLaura from "@/assets/team-laura.png";
import teamAna from "@/assets/team-ana.png";
import teamMiguel from "@/assets/team-miguel.png";

const team = [
  { name: "Dr. Carlos Martínez", roleKey: "team.m1.role", detailKey: "team.m1.detail", img: teamCarlos },
  { name: "Dra. Laura Gómez", roleKey: "team.m2.role", detailKey: "team.m2.detail", img: teamLaura },
  { name: "Dra. Ana Ruiz", roleKey: "team.m3.role", detailKey: "team.m3.detail", img: teamAna },
  { name: "Miguel Ángel Torres", roleKey: "team.m4.role", detailKey: "team.m4.detail", img: teamMiguel },
];

const TeamSection = () => {
  const { t } = useLanguage();
  return (
    <section id="equipo" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest uppercase text-gold mb-3">{t("team.label")}</p>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">{t("team.title")}</h2>
          <p className="text-muted-foreground">{t("team.subtitle")}</p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <AnimatedSection key={m.name} delay={i * 0.1}>
              <div className="text-center bg-card rounded-2xl border border-border p-8 hover:shadow-lg transition-all duration-300">
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-5 border-2 border-peach">
                  <img src={m.img} alt={m.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg">{m.name}</h3>
                <p className="text-sm text-gold mt-1">{t(m.roleKey)}</p>
                <p className="text-xs text-muted-foreground mt-2">{t(m.detailKey)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
