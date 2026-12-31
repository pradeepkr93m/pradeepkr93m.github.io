import { skills } from "@/lib/content";
import { Reveal } from "../ui/Motion";
import { Section } from "../ui/Section";
import { SkillExplorer } from "./SkillExplorer";

export function Skills() {
  return (
    <Section id="skills" title="Skills, and where I used them" intro="Pick a skill to see the roles and projects behind it.">
      <Reveal>
        <SkillExplorer groups={skills} />
      </Reveal>
    </Section>
  );
}
