import path from 'node:path';
import { load_project_brief, load_interview_domains } from '../brief/load_project_brief.mjs';
import { DEFAULT_REGISTRY_PATH, list_active_projects, load_workspace_registry } from './registry.mjs';

function build_priority_queue(project_results) {
  return project_results
    .filter((entry) => entry.brief && !entry.error)
    .map((entry) => ({
      name: entry.name,
      path: entry.path,
      golden: Boolean(entry.brief.project?.golden),
      phase_id: entry.brief.phase?.id || null,
      phase_status: entry.brief.phase?.status || 'unknown',
      next_step: entry.brief.next_step?.title || 'unknown',
      blocker_count: entry.brief.blockers?.length || 0,
      specialist_skill: entry.brief.phase?.specialist_skill || 'delivery-router',
    }))
    .sort((left, right) => {
      if (left.golden !== right.golden) return left.golden ? -1 : 1;
      if (left.blocker_count !== right.blocker_count) return right.blocker_count - left.blocker_count;
      return left.name.localeCompare(right.name);
    });
}

function build_phase_counts(project_results) {
  const counts = {};
  for (const entry of project_results) {
    if (!entry.brief?.phase?.id) continue;
    const phase_id = entry.brief.phase.id;
    counts[phase_id] = (counts[phase_id] || 0) + 1;
  }
  return counts;
}

export function compute_workspace_router({
  registry = null,
  interview_domains = null,
  active_only = true,
}) {
  const workspace_registry = registry || load_workspace_registry();
  const domains = interview_domains || load_interview_domains();
  const projects = active_only
    ? list_active_projects(workspace_registry)
    : Object.entries(workspace_registry.projects || {}).map(([name, project]) => ({ name, ...project }));

  const project_results = projects.map((project) => {
    try {
      const brief = load_project_brief({
        project_root: project.path,
        project_name: project.name,
        workspace_registry,
        interview_domains: domains,
      });
      return {
        name: project.name,
        path: project.path,
        brief,
        error: null,
      };
    } catch (error) {
      return {
        name: project.name,
        path: project.path,
        brief: null,
        error: error.message,
      };
    }
  });

  const successful = project_results.filter((entry) => entry.brief);
  const failed = project_results.filter((entry) => entry.error);
  const total_blockers = successful.reduce((sum, entry) => sum + (entry.brief.blockers?.length || 0), 0);

  return {
    version: 1,
    generated_at: new Date().toISOString(),
    workspace: {
      registry_path: DEFAULT_REGISTRY_PATH,
      project_count: projects.length,
      successful_count: successful.length,
      failed_count: failed.length,
      total_blocker_count: total_blockers,
    },
    summary: {
      by_phase: build_phase_counts(project_results),
      priority_queue: build_priority_queue(project_results),
    },
    projects: project_results,
  };
}

export function format_workspace_router_markdown(workspace_router) {
  const lines = [
    '# Delivery OS workspace router',
    '',
    `${workspace_router.workspace.project_count} active project(s) | ${workspace_router.workspace.successful_count} briefed | ${workspace_router.workspace.failed_count} failed | ${workspace_router.workspace.total_blocker_count} total blockers`,
    '',
    '## Priority queue',
  ];

  const queue = workspace_router.summary.priority_queue;
  if (!queue.length) {
    lines.push('- none');
  } else {
    for (const [index, entry] of queue.entries()) {
      const phase_label = entry.phase_id ? `${entry.phase_id} (${entry.phase_status})` : 'no phase';
      lines.push(`${index + 1}. **${entry.name}** — ${phase_label} — ${entry.next_step} — ${entry.blocker_count} blocker(s) — \`${entry.specialist_skill}\``);
    }
  }

  lines.push('', '## All projects', '| Project | Phase | Status | Next step | Blockers | Specialist |', '| --- | --- | --- | --- | ---: | --- |');

  for (const entry of workspace_router.projects) {
    if (entry.error) {
      lines.push(`| ${entry.name} | — | error | ${entry.error} | — | — |`);
      continue;
    }
    const brief = entry.brief;
    const phase_id = brief.phase?.id || '—';
    const phase_status = brief.phase?.status || '—';
    const next_step = brief.next_step?.title || '—';
    const blocker_count = brief.blockers?.length || 0;
    const specialist_skill = brief.phase?.specialist_skill || 'delivery-router';
    lines.push(`| ${entry.name} | ${phase_id} | ${phase_status} | ${next_step} | ${blocker_count} | ${specialist_skill} |`);
  }

  lines.push('', '## Per-project detail');
  for (const entry of workspace_router.projects) {
    lines.push('', `### ${entry.name}`);
    if (entry.error) {
      lines.push(`Error: ${entry.error}`);
      continue;
    }
    const brief = entry.brief;
    lines.push(`- Path: \`${entry.path}\``);
    lines.push(`- Phase: ${brief.phase?.id || 'unknown'} (${brief.phase?.status || 'unknown'})`);
    lines.push(`- Next: ${brief.next_step?.title || 'unknown'}`);
    lines.push(`- Specialist: \`${brief.phase?.specialist_skill || 'delivery-router'}\``);
    if (brief.blockers?.length) {
      lines.push('- Blockers:');
      for (const blocker of brief.blockers) {
        lines.push(`  - ${blocker.message}`);
      }
    } else {
      lines.push('- Blockers: none');
    }
    if (brief.work_plan?.length) {
      lines.push('- Work plan:');
      for (const step of brief.work_plan.slice(0, 5)) {
        lines.push(`  - ${step}`);
      }
      if (brief.work_plan.length > 5) {
        lines.push(`  - …and ${brief.work_plan.length - 5} more`);
      }
    }
  }

  return lines.join('\n');
}
