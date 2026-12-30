import type {ReactNode} from 'react';
import {Redirect} from '@docusaurus/router';

export default function RedirectAiTestingStrategy(): ReactNode {
  return <Redirect to="/ai-assurance/ai-testing-strategy" />;
}
