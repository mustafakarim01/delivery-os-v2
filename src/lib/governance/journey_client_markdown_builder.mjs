function section_labels(locale) {
  if (locale === 'da') {
    return {
      who: 'Hvem er involveret',
      why: 'Hvorfor sker dette',
      design_rationale: 'Hvorfor dette design giver mening',
      steps: 'Hvad sker der trin for trin',
      alternatives: 'Hvis noget går galt',
      success: 'Sådan ser succes ud',
      out_of_scope: 'Uden for scope',
      visual_flow: 'Visuelt flow',
    };
  }
  return {
    who: 'Who is involved',
    why: 'Why this happens',
    design_rationale: 'Why this design makes sense',
    steps: 'What happens step by step',
    alternatives: 'What if something goes wrong',
    success: 'What success looks like',
    out_of_scope: 'Out of scope',
    visual_flow: 'Visual flow',
  };
}

function default_actor_role(locale) {
  return locale === 'da' ? 'deltager i denne rejse' : 'participates in this journey';
}

function role_label_from_registry(role_registry_doc, role_id, locale) {
  if (!role_id || !role_registry_doc?.roles) return null;
  const role = role_registry_doc.roles.find((entry) => entry.role_id === role_id);
  if (!role) return null;
  return locale === 'da' ? (role.label_da || role.label_en) : (role.label_en || role.label_da);
}

function format_actors(actors, locale, copy, role_registry_doc) {
  const copy_actors = Array.isArray(copy?.actors) ? copy.actors : [];
  const actor_count = Math.max((actors || []).length, copy_actors.length);
  const lines = [];
  for (let index = 0; index < actor_count; index += 1) {
    const actor = (actors || [])[index] || {};
    const copy_actor = copy_actors[index] || {};
    const label = copy_actor?.label
      || role_label_from_registry(role_registry_doc, actor.role_id, locale)
      || String(actor.label || 'Actor');
    const role = String(copy_actor?.role || default_actor_role(locale));
    lines.push(`- **${label}** — ${role}`);
  }
  return lines;
}

function format_steps(steps, override_steps, locale) {
  if (override_steps?.length) {
    return override_steps.map((text, index) => `${index + 1}. ${text}`);
  }
  const lines = (steps || []).map((step, index) => `${index + 1}. ${String(step.client_label || '')}`);
  if (!lines.length) {
    return locale === 'da' ? ['- Ingen trin dokumenteret.'] : ['- No steps documented.'];
  }
  return lines;
}

function format_alternatives(steps, override_alternatives, locale) {
  if (override_alternatives?.length) {
    return override_alternatives.map((line) => (line.startsWith('- ') ? line : `- ${line}`));
  }
  const lines = [];
  for (const step of steps || []) {
    for (const alternative of step.alternatives || []) {
      const condition = String(alternative.condition || 'Condition');
      const label = String(alternative.client_label || '');
      lines.push(`- **${condition}** — ${label}`);
    }
  }
  if (!lines.length) {
    return locale === 'da'
      ? ['- Ingen yderligere fejlscenarier dokumenteret.']
      : ['- No additional failure branches documented.'];
  }
  return lines;
}

function format_bullets(items, locale) {
  if (!items?.length) {
    return locale === 'da' ? ['- Intet at rapportere.'] : ['- Nothing to report.'];
  }
  return items.map((item) => `- ${item}`);
}

function filter_production_out_of_scope(items) {
  return (items || []).filter((item) => {
    if (typeof item !== 'string') return false;
    const lower = item.toLowerCase();
    return !lower.includes('prototype') && !lower.includes('stub') && !lower.includes('deferred for prototype');
  });
}

function build_mermaid(steps, override_steps) {
  const labels = override_steps?.length
    ? override_steps
    : (steps || []).map((step) => String(step.client_label || 'Step'));
  if (!labels.length) {
    return 'flowchart TD\n    Start([Start]) --> Done([Done])';
  }
  const lines = ['flowchart TD'];
  for (let index = 0; index < labels.length; index += 1) {
    const node = `S${index + 1}`;
    const escaped = labels[index].replace(/"/g, '\\"');
    lines.push(`    ${node}["${escaped}"]`);
  }
  lines.push('    Start([Start]) --> S1');
  for (let index = 0; index < labels.length - 1; index += 1) {
    lines.push(`    S${index + 1} --> S${index + 2}`);
  }
  lines.push(`    S${labels.length} --> Done([Done])`);
  return lines.join('\n');
}

/**
 * @param {object} journey
 * @param {'en' | 'da'} locale
 * @param {Record<string, object>} da_locales
 * @param {{ role_registry_doc?: object }} options
 */
export function build_journey_client_markdown(journey, locale, da_locales = {}, options = {}) {
  const journey_id = String(journey.id || '');
  const copy = locale === 'da'
    ? (da_locales[journey_id] || {})
    : (da_locales[journey_id]?.[locale] || {});
  const labels = section_labels(locale);
  const title = locale === 'da'
    ? String(copy.title_da || journey.title || 'Journey')
    : String(copy.title_en || journey.title || 'Journey');
  const actors = format_actors(journey.actors, locale, copy, options.role_registry_doc);
  const job = String(copy.job_to_be_done || journey.job_to_be_done || '');
  const steps = format_steps(journey.steps, copy.steps, locale);
  const alternatives = format_alternatives(journey.steps, copy.alternatives, locale);
  const success = format_bullets(copy.success_criteria || journey.success_criteria, locale);
  const out_of_scope = format_bullets(
    filter_production_out_of_scope(copy.out_of_scope || journey.out_of_scope),
    locale,
  );
  const mermaid = build_mermaid(journey.steps, copy.steps);

  const sections = [
    `# ${title}`,
    '',
    `## ${labels.who}`,
    '',
    ...actors,
    '',
    `## ${labels.why}`,
    '',
    job.trim(),
    '',
  ];
  sections.push(
    `## ${labels.steps}`,
    '',
    ...steps,
    '',
    `## ${labels.alternatives}`,
    '',
    ...alternatives,
    '',
    `## ${labels.success}`,
    '',
    ...success,
    '',
    `## ${labels.out_of_scope}`,
    '',
    ...out_of_scope,
    '',
    `## ${labels.visual_flow}`,
    '',
    '```mermaid',
    mermaid,
    '```',
    '',
  );

  return sections.join('\n');
}

export function build_journey_client_en(journey, da_locales = {}, options = {}) {
  return build_journey_client_markdown(journey, 'en', da_locales, options);
}

export function build_journey_client_da(journey, da_locales = {}, options = {}) {
  return build_journey_client_markdown(journey, 'da', da_locales, options);
}
