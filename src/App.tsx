/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ApplyRationCard } from './pages/ApplyRationCard';
import { ApplicationStatus } from './pages/ApplicationStatus';
import { FPSList } from './pages/FPSList';
import { BeneficiaryList } from './pages/BeneficiaryList';
import { Announcements } from './pages/Announcements';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<ApplyRationCard />} />
          <Route path="/status" element={<ApplicationStatus />} />
          <Route path="/fps" element={<FPSList />} />
          <Route path="/beneficiaries" element={<BeneficiaryList />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}
