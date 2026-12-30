import type {ReactNode} from 'react';
import DomainPage from '@site/src/components/DomainPage';
import {domainPages} from '@site/src/data/domainPages';

export default function AiTestingStrategy(): ReactNode {
  return <DomainPage config={domainPages['ai-testing-strategy']} />;
}
