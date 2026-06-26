import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-eventbridge-ai-incident-router';
export const AWS_SERVICE_FOCUS = 'Amazon EventBridge';
export const DOMAIN = 'event-driven-incident-response';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'routing-rules', weight: 30, requiredTags: ["routing","rule"] },
  { name: 'dedupe-window', weight: 25, requiredTags: ["dedupe","window"] },
  { name: 'severity-policy', weight: 25, requiredTags: ["severity","policy"] },
  { name: 'owner-notification', weight: 20, requiredTags: ["owner","notification"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
