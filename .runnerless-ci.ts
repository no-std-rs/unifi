// Trusted-main review policy; enrollment and permission requirements: docs/runnerless.md.
import { workflow } from "runnerless/v1";

const program = workflow()
  .titlePolicy()
  .codexReview();

export function configure(): void { program.configure(); }
export function run(): void { program.run(); }
