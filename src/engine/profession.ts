import { Agent, Profession } from '../types';

export function updateAgentProfession(agent: Agent, currentYear: number, addHistoryEvent: (event: any) => void): void {
  // Determine dominant skill
  const skills = agent.skills;
  const entries = Object.entries(skills) as [string, number][];
  entries.sort((a, b) => b[1] - a[1]);
  const [topSkill, topValue] = entries[0];

  if (topValue < 30) return; // not expert enough yet

  let cat: Profession['category'] = 'gathering';
  let title = 'Cueilleur';

  if (topSkill === 'foraging') {
    cat = 'gathering';
    title = agent.age > 40 ? 'Maître Cueilleur' : 'Cueilleur Expert';
  } else if (topSkill === 'woodcutting') {
    cat = 'building';
    title = 'Bûcheron';
  } else if (topSkill === 'mining') {
    cat = 'crafting';
    title = 'Mineur';
  } else if (topSkill === 'building') {
    cat = 'building';
    title = 'Bâtisseur';
  } else if (topSkill === 'combat') {
    cat = 'combat';
    title = agent.skills.combat > 60 ? 'Guerrier Vétéran' : 'Gardien';
  } else if (topSkill === 'crafting') {
    cat = 'crafting';
    title = 'Artisan Qualifié';
  } else if (topSkill === 'magic') {
    cat = 'magic';
    title = 'Chercheur Arcanique';
  } else if (topSkill === 'leadership') {
    cat = 'leader';
    title = 'Chef influent';
  }

  const currentLevel = Math.min(10, Math.floor(topValue / 10));

  if (!agent.profession || agent.profession.title !== title || agent.profession.level < currentLevel) {
    const isNew = !agent.profession;
    agent.profession = {
      id: `prof_${topSkill}`,
      title,
      category: cat,
      level: currentLevel,
      experience: topValue,
      recognizedSinceYear: agent.profession ? agent.profession.recognizedSinceYear : currentYear
    };

    if (isNew) {
      addHistoryEvent({
        id: `prof_emerge_${Math.random().toString(36).substring(2, 9)}`,
        year: currentYear,
        day: 1,
        hour: 12,
        type: 'discovery',
        title: `Spécialisation : ${agent.name} devient ${title}`,
        description: `Par la pratique répétée et l'expérience, ${agent.name} s'est spécialisé(e) comme ${title}.`,
        location: { x: agent.x, y: agent.y },
        agentIds: [agent.id]
      });
    }
  }
}
