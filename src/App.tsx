/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CoreModulesSection } from './components/CoreModulesSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IndustriesAndAdvantageSection } from './components/IndustriesAndAdvantageSection';
import { InteractiveWorkflowsSection } from './components/InteractiveWorkflowsSection';
import { WorkflowTabId } from './data/aimsData';

export default function App() {
  const [activeWorkflowTab, setActiveWorkflowTab] = useState<WorkflowTabId>('restaurant');
  const [preselectedTopic, setPreselectedTopic] = useState<string>('');

  const scrollToContact = (topic?: string) => {
    if (topic) {
      setPreselectedTopic(topic);
    }
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#171412]">
      <Header onRequestDemo={() => scrollToContact()} />
      <main>
        <HeroSection
          onSelectWorkflow={(tab) => setActiveWorkflowTab(tab)}
          onDiscussAims={() => scrollToContact('AiMS Platform Overview')}
        />
        <CoreModulesSection
          onSelectModuleTopic={(moduleTitle) => scrollToContact(moduleTitle)}
        />
        <InteractiveWorkflowsSection
          activeTab={activeWorkflowTab}
          onTabChange={setActiveWorkflowTab}
          onDiscussWorkflow={(topic) => scrollToContact(topic)}
        />
        <IndustriesAndAdvantageSection
          onSelectIndustryWorkflow={(tab) => setActiveWorkflowTab(tab)}
          onDiscussAims={() => scrollToContact('Connected Operations')}
        />
        <FaqAndContactSection preselectedTopic={preselectedTopic} />
      </main>
      <Footer />
    </div>
  );
}
