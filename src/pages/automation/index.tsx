import type {ReactNode} from 'react';
import DomainPage from '@site/src/components/DomainPage';
import {domainPages} from '@site/src/data/domainPages';

export default function Automation(): ReactNode {
  return <DomainPage config={domainPages.automation} />;
}
