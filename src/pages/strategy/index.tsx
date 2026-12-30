import type {ReactNode} from 'react';
import {Redirect} from '@docusaurus/router';

export default function RedirectStrategy(): ReactNode {
  return <Redirect to="/engineering-excellence" />;
}
