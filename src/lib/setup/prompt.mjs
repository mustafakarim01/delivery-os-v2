import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

export async function prompt_text(question, { default_value = null } = {}) {
  const rl = readline.createInterface({ input, output });
  try {
    const suffix = default_value ? ` [${default_value}]` : '';
    const answer = (await rl.question(`${question}${suffix}: `)).trim();
    return answer || default_value || '';
  } finally {
    rl.close();
  }
}

export async function prompt_yes_no(question, { default_value = true } = {}) {
  const default_label = default_value ? 'Y/n' : 'y/N';
  const answer = (await prompt_text(`${question} (${default_label})`)).toLowerCase();
  if (!answer) return default_value;
  return ['y', 'yes', 'true', '1'].includes(answer);
}

export async function resolve_setup_options(ctx) {
  const options = { ...ctx.options };

  if (options.frameio_enabled === null && !options.skip_frameio) {
    if (options.non_interactive) {
      options.frameio_enabled = true;
    } else {
      options.frameio_enabled = await prompt_yes_no('Enable Frame.io for client-facing review phases?', {
        default_value: true,
      });
    }
  }

  if (options.frameio_enabled && !options.skip_frameio) {
    if (options.non_interactive) {
      options.run_frameio_interview = false;
    } else {
      options.run_frameio_interview = true;
    }
  }

  if (options.frameio_enabled === false) {
    options.skip_frameio = true;
  }

  return options;
}
