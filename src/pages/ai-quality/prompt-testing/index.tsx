import type {ReactNode} from 'react';
import {Redirect} from '@docusaurus/router';

export default function RedirectPromptTesting(): ReactNode {
  return <Redirect to="/ai-assurance/prompt-testing" />;
}
