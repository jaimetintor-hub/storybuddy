// localStorage utilities for StoryBuddy

const STORAGE_KEY = 'storybuddy_projects';

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const getProjects = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading projects:', error);
    return [];
  }
};

export const saveProjects = (projects) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    return true;
  } catch (error) {
    console.error('Error saving projects:', error);
    return false;
  }
};

export const getProject = (id) => {
  const projects = getProjects();
  return projects.find(p => p.id === id) || null;
};

export const saveProject = (project) => {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === project.id);

  const updatedProject = {
    ...project,
    modified: new Date().toISOString().split('T')[0]
  };

  if (index >= 0) {
    projects[index] = updatedProject;
  } else {
    projects.push(updatedProject);
  }

  return saveProjects(projects);
};

export const deleteProject = (id) => {
  const projects = getProjects();
  const filtered = projects.filter(p => p.id !== id);
  return saveProjects(filtered);
};

export const createNewProject = (title, format, subformat) => {
  return {
    id: generateId(),
    title,
    format,
    subformat,
    created: new Date().toISOString().split('T')[0],
    modified: new Date().toISOString().split('T')[0],
    spark: '',
    kernel: {
      protagonist: '',
      desire: '',
      obstacle: '',
      stakes: '',
      incitingIncident: '',
      centralQuestion: ''
    },
    world: {
      setting: '',
      feel: '',
      rules: '',
      texture: ''
    },
    influences: {
      writers: [],
      showsFilms: [],
      playsMusicals: [],
      characters: [],
      actors: [],
      other: []
    },
    characters: {
      protagonist: null,
      antagonist: null,
      triangle: null,
      supporting: []
    },
    theme: {
      question: '',
      beliefTested: '',
      learnedTooLate: '',
      antagonistTruth: ''
    },
    structure: {},
    sequences: [],
    scenes: [],
    revisions: [],
    loglines: {
      commercial: [],
      emotional: [],
      thematic: [],
      festival: []
    }
  };
};

export const exportProject = (project, format = 'json') => {
  if (format === 'json') {
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  } else if (format === 'markdown') {
    const md = generateMarkdown(project);
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.title.replace(/\s+/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }
};

export const copyForAI = async (project) => {
  const text = generateAIPrompt(project);
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy:', error);
    return false;
  }
};

export const generateAIPrompt = (project) => {
  const formatLabels = {
    theatre: 'Theatre',
    television: 'Television',
    screenplay: 'Screenplay (Film)'
  };

  let text = `# Story Bible: "${project.title}"\n\n`;
  text += `**Format:** ${formatLabels[project.format] || project.format} — ${project.subformat}\n\n`;
  text += `---\n\n`;

  // The Spark
  if (project.spark) {
    text += `## THE SPARK\n\n`;
    text += `${project.spark}\n\n`;
  }

  // The Kernel
  const k = project.kernel;
  if (k.protagonist || k.desire || k.obstacle) {
    text += `## THE KERNEL (Dramatic Core)\n\n`;
    if (k.protagonist) text += `**Protagonist:** ${k.protagonist}\n\n`;
    if (k.desire) text += `**What they want:** ${k.desire}\n\n`;
    if (k.obstacle) text += `**What's in the way:** ${k.obstacle}\n\n`;
    if (k.stakes) text += `**If they fail:** ${k.stakes}\n\n`;
    if (k.incitingIncident) text += `**Inciting incident:** ${k.incitingIncident}\n\n`;
    if (k.centralQuestion) text += `**Central question:** ${k.centralQuestion}\n\n`;
  }

  // World & Tone
  const w = project.world;
  if (w.setting || w.feel || w.rules || w.texture) {
    text += `## WORLD & TONE\n\n`;
    if (w.setting) text += `**Setting:** ${w.setting}\n\n`;
    if (w.feel) text += `**Feel:** ${w.feel}\n\n`;
    if (w.rules) text += `**Rules of this world:** ${w.rules}\n\n`;
    if (w.texture) text += `**Texture:** ${w.texture}\n\n`;
  }

  // Influences
  const inf = project.influences;
  const hasInfluences = Object.values(inf).some(arr => arr.length > 0);
  if (hasInfluences) {
    text += `## INFLUENCES\n\n`;
    if (inf.writers?.length) text += `**Writers:** ${inf.writers.join(', ')}\n\n`;
    if (inf.showsFilms?.length) text += `**Shows/Films:** ${inf.showsFilms.join(', ')}\n\n`;
    if (inf.playsMusicals?.length) text += `**Plays/Musicals:** ${inf.playsMusicals.join(', ')}\n\n`;
    if (inf.characters?.length) text += `**Character inspirations:** ${inf.characters.join(', ')}\n\n`;
    if (inf.actors?.length) text += `**Casting ideas:** ${inf.actors.join(', ')}\n\n`;
    if (inf.other?.length) text += `**Other influences:** ${inf.other.join(', ')}\n\n`;
  }

  // Characters
  const chars = project.characters;
  if (chars.protagonist || chars.antagonist || chars.triangle || chars.supporting?.length) {
    text += `## CHARACTERS\n\n`;

    if (chars.protagonist?.name) {
      const p = chars.protagonist;
      text += `### Protagonist: ${p.name}\n\n`;
      if (p.age) text += `**Age:** ${p.age}\n`;
      if (p.role) text += `**Role:** ${p.role}\n`;
      text += `\n`;
      if (p.remindsOf) text += `**Reminds me of:** ${p.remindsOf}\n\n`;
      if (p.thinkTheyAre) text += `**Who they think they are:** ${p.thinkTheyAre}\n\n`;
      if (p.worldThinksTheyAre) text += `**Who the world thinks they are:** ${p.worldThinksTheyAre}\n\n`;
      if (p.fearBecoming) text += `**Who they fear becoming:** ${p.fearBecoming}\n\n`;
      if (p.want) text += `**Want (external):** ${p.want}\n\n`;
      if (p.need) text += `**Need (internal):** ${p.need}\n\n`;
      if (p.contradiction) text += `**Contradiction:** ${p.contradiction}\n\n`;
      if (p.casting) text += `**Casting imagination:** ${p.casting}\n\n`;
    }

    if (chars.antagonist?.name) {
      const a = chars.antagonist;
      text += `### Antagonist: ${a.name}\n\n`;
      if (a.relationship) text += `**Relationship to protagonist:** ${a.relationship}\n\n`;
      if (a.want) text += `**What they want:** ${a.want}\n\n`;
      if (a.justification) text += `**Their justification:** ${a.justification}\n\n`;
      if (a.darkMirror) text += `**Dark mirror of protagonist:** ${a.darkMirror}\n\n`;
    }

    if (chars.triangle?.name) {
      const t = chars.triangle;
      text += `### The Triangle: ${t.name}\n\n`;
      if (t.relationshipToProtag) text += `**Relationship to protagonist:** ${t.relationshipToProtag}\n\n`;
      if (t.relationshipToAntag) text += `**Relationship to antagonist:** ${t.relationshipToAntag}\n\n`;
      if (t.want) text += `**What they want:** ${t.want}\n\n`;
    }

    if (chars.supporting?.length) {
      text += `### Supporting Characters\n\n`;
      chars.supporting.forEach(s => {
        if (s.name) {
          text += `**${s.name}**`;
          if (s.role) text += ` — ${s.role}`;
          text += `\n`;
          if (s.want) text += `- Want: ${s.want}\n`;
          if (s.pressure) text += `- Pressure on protagonist: ${s.pressure}\n`;
          text += `\n`;
        }
      });
    }
  }

  // Theme
  const th = project.theme;
  if (th.question || th.beliefTested || th.learnedTooLate || th.antagonistTruth) {
    text += `## THEME\n\n`;
    if (th.question) text += `**Central question:** ${th.question}\n\n`;
    if (th.beliefTested) text += `**Belief being tested:** ${th.beliefTested}\n\n`;
    if (th.learnedTooLate) text += `**What protagonist learns too late:** ${th.learnedTooLate}\n\n`;
    if (th.antagonistTruth) text += `**Antagonist's partial truth:** ${th.antagonistTruth}\n\n`;
  }

  // Structure
  const struct = project.structure;
  if (Object.keys(struct).length > 0) {
    text += `## STRUCTURE\n\n`;

    // TV Structure
    if (struct.teaserHook) text += `**Teaser Hook:** ${struct.teaserHook}\n\n`;
    if (struct.teaserQuestion) text += `**Teaser Question:** ${struct.teaserQuestion}\n\n`;
    if (struct.aStoryConflict) text += `**A-Story Conflict:** ${struct.aStoryConflict}\n\n`;
    if (struct.aStoryRepeatable) text += `**Series Engine:** ${struct.aStoryRepeatable}\n\n`;
    if (struct.bStoryRelationship) text += `**B-Story Relationship:** ${struct.bStoryRelationship}\n\n`;
    if (struct.bStoryComment) text += `**B-Story Comment:** ${struct.bStoryComment}\n\n`;
    if (struct.statusQuo) text += `**Status Quo (before pilot):** ${struct.statusQuo}\n\n`;
    if (struct.permanentChange) text += `**Permanent Change:** ${struct.permanentChange}\n\n`;
    if (struct.whyNow) text += `**Why Now:** ${struct.whyNow}\n\n`;

    // Act breaks
    for (let i = 1; i <= 5; i++) {
      if (struct[`act${i}Out`]) text += `**Act ${i} Out:** ${struct[`act${i}Out`]}\n\n`;
    }

    // Theatre/Film structure
    if (struct.act1World) text += `**Act 1 - World:** ${struct.act1World}\n\n`;
    if (struct.act1Inciting) text += `**Act 1 - Inciting Incident:** ${struct.act1Inciting}\n\n`;
    if (struct.act1Climax) text += `**Act 1 - Climax:** ${struct.act1Climax}\n\n`;
    if (struct.midpoint) text += `**Midpoint:** ${struct.midpoint}\n\n`;
    if (struct.allIsLost) text += `**All Is Lost:** ${struct.allIsLost}\n\n`;
  }

  // Sequences
  if (project.sequences?.length) {
    text += `## SEQUENCES\n\n`;
    project.sequences.forEach((seq, i) => {
      text += `**Sequence ${i + 1}:** ${seq.name || 'Untitled'}\n`;
      if (seq.purpose) text += `- Purpose: ${seq.purpose}\n`;
      if (seq.structurePosition) text += `- Position: ${seq.structurePosition}\n`;
      text += `\n`;
    });
  }

  // Scenes
  if (project.scenes?.length) {
    text += `## SCENES\n\n`;
    project.scenes.forEach((scene, i) => {
      text += `### Scene ${i + 1}: ${scene.summary || 'Untitled'}\n\n`;
      if (scene.location) text += `**Location:** ${scene.location}\n`;
      if (scene.characters?.length) text += `**Characters:** ${scene.characters.join(', ')}\n`;
      if (scene.purposes?.length) text += `**Purpose:** ${scene.purposes.join(', ')}\n`;
      text += `**Status:** ${scene.status || 'not-started'}\n\n`;

      if (scene.protagonistWant) text += `**Protagonist wants:** ${scene.protagonistWant}\n\n`;
      if (scene.obstacle) text += `**Obstacle:** ${scene.obstacle}\n\n`;
      if (scene.turn) text += `**The turn:** ${scene.turn}\n\n`;

      if (scene.beats?.length) {
        text += `**Beats:**\n`;
        scene.beats.forEach((beat, j) => {
          text += `${j + 1}. ${beat.what || '(no description)'}`;
          if (beat.upperHand) text += ` [${beat.upperHand} has upper hand]`;
          text += `\n`;
        });
        text += `\n`;
      }

      if (scene.pastedScene) {
        text += `**Scene Text:**\n\`\`\`\n${scene.pastedScene}\n\`\`\`\n\n`;
      }
    });
  }

  // Loglines
  const logs = project.loglines;
  const hasLoglines = Object.values(logs).some(arr => arr.some(l => l.text));
  if (hasLoglines) {
    text += `## LOGLINES\n\n`;
    if (logs.commercial?.some(l => l.text)) {
      text += `**Commercial:**\n`;
      logs.commercial.filter(l => l.text).forEach(l => text += `- ${l.text}\n`);
      text += `\n`;
    }
    if (logs.emotional?.some(l => l.text)) {
      text += `**Emotional:**\n`;
      logs.emotional.filter(l => l.text).forEach(l => text += `- ${l.text}\n`);
      text += `\n`;
    }
    if (logs.thematic?.some(l => l.text)) {
      text += `**Thematic:**\n`;
      logs.thematic.filter(l => l.text).forEach(l => text += `- ${l.text}\n`);
      text += `\n`;
    }
    if (logs.festival?.some(l => l.text)) {
      text += `**Festival:**\n`;
      logs.festival.filter(l => l.text).forEach(l => text += `- ${l.text}\n`);
      text += `\n`;
    }
  }

  text += `---\n\n`;
  text += `*Exported from StoryBuddy on ${new Date().toLocaleDateString()}*\n`;

  return text;
};

const generateMarkdown = (project) => {
  // Use the same comprehensive format as AI export
  return generateAIPrompt(project);
};
