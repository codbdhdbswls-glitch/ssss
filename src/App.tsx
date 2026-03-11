/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DesktopProvider } from './context/DesktopContext';
import Desktop from './components/Desktop';

export default function App() {
  return (
    <DesktopProvider>
      <Desktop />
    </DesktopProvider>
  );
}
