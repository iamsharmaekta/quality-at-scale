import type {ReactNode} from 'react';
import DomainPage from '@site/src/components/DomainPage';
import {domainPages} from '@site/src/data/domainPages';

export default function QualityGovernanceRisk(): ReactNode {
  return <DomainPage config={domainPages['quality-governance-risk']} />;
}
