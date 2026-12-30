import type {ReactNode} from 'react';
import {Redirect} from '@docusaurus/router';

export default function RedirectLlmEvaluation(): ReactNode {
  return <Redirect to="/ai-assurance/llm-evaluation" />;
}
