import React, { useState } from 'react';
import { Book, Target, Eye, Zap, Award, ChevronRight, Save, Download } from 'lucide-react';

const StrategicBrillianceTool = () => {
  const [activeSection, setActiveSection] = useState('vision');
  const [formData, setFormData] = useState({
    mission: '',
    vision: '',
    values: ['', '', ''],
    goals: ['', '', ''],
    anticipation: {
      opportunities: '',
      risks: '',
      trends: ''
    },
    execution: {
      dailyHabits: '',
      accountability: '',
      systems: ''
    },
    legacy: {
      impact: '',
      contribution: '',
      influence: ''
    }
  });

  const sections = [
    { id: 'vision', name: 'Vision', icon: Target, color: 'blue' },
    { id: 'anticipation', name: 'Anticipation', icon: Eye, color: 'gray' },
    { id: 'execution', name: 'Execution', icon: Zap, color: 'red' },
    { id: 'legacy', name: 'Legacy', icon: Award, color: 'yellow' }
  ];

  const colorMap = {
    blue: 'bg-blue-500 hover:bg-blue-600 border-blue-600',
    gray: 'bg-gray-400 hover:bg-gray-500 border-gray-500',
    red: 'bg-red-500 hover:bg-red-600 border-red-600',
    yellow: 'bg-yellow-500 hover:bg-yellow-600 border-yellow-600'
  };

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateNestedField = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const updateArrayField = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const exportPlan = () => {
    const plan = `MY STRATEGIC BRILLIANCE PLAN
Generated: ${new Date().toLocaleDateString()}

═══════════════════════════════════════════════════════
VISION - DEFINING MY DIRECTION
═══════════════════════════════════════════════════════

My Personal Mission:
${formData.mission || '[Not yet defined]'}

My Personal Vision:
${formData.vision || '[Not yet defined]'}

My Core Values:
${formData.values.filter(v => v).map((v, i) => `${i + 1}. ${v}`).join('\n') || '[Not yet defined]'}

My Key Goals:
${formData.goals.filter(g => g).map((g, i) => `${i + 1}. ${g}`).join('\n') || '[Not yet defined]'}

═══════════════════════════════════════════════════════
ANTICIPATION - DEVELOPING FORESIGHT
═══════════════════════════════════════════════════════

Opportunities I'm Preparing For:
${formData.anticipation.opportunities || '[Not yet defined]'}

Risks I'm Managing:
${formData.anticipation.risks || '[Not yet defined]'}

Trends I'm Monitoring:
${formData.anticipation.trends || '[Not yet defined]'}

═══════════════════════════════════════════════════════
EXECUTION - TRANSLATING INTENTION TO RESULTS
═══════════════════════════════════════════════════════

My Daily Habits & Systems:
${formData.execution.dailyHabits || '[Not yet defined]'}

My Accountability Mechanisms:
${formData.execution.accountability || '[Not yet defined]'}

My Supporting Systems:
${formData.execution.systems || '[Not yet defined]'}

═══════════════════════════════════════════════════════
LEGACY - BUILDING ENDURING IMPACT
═══════════════════════════════════════════════════════

The Impact I Want to Create:
${formData.legacy.impact || '[Not yet defined]'}

My Contribution to Others:
${formData.legacy.contribution || '[Not yet defined]'}

How I'm Building Influence:
${formData.legacy.influence || '[Not yet defined]'}
`;

    const blob = new Blob([plan], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'my-strategic-brilliance-plan.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderVisionSection = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <h3 className="font-semibold text-blue-900 mb-2">About Vision</h3>
        <p className="text-blue-800 text-sm">
          Vision provides the foundation for strategic living. Define your purpose, aspirations, values, and measurable goals.
        </p>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Personal Mission
          <span className="block text-sm font-normal text-gray-600 mt-1">
            Why do you exist? What unique value are you here to create?
          </span>
        </label>
        <textarea
          value={formData.mission}
          onChange={(e) => updateField('mission', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows="3"
          placeholder="Example: To awaken curiosity and develop critical thinking in young minds"
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Personal Vision
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What future state do you aspire to create? What do you want to become?
          </span>
        </label>
        <textarea
          value={formData.vision}
          onChange={(e) => updateField('vision', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows="4"
          placeholder="Example: To become a recognized expert in sustainable architecture whose designs demonstrate that environmental responsibility and aesthetic excellence are complementary"
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Core Values (3-7 values)
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What principles guide your decisions? What's non-negotiable?
          </span>
        </label>
        {formData.values.map((value, index) => (
          <input
            key={index}
            value={value}
            onChange={(e) => updateArrayField('values', index, e.target.value)}
            className="w-full p-3 mb-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder={`Value ${index + 1}: e.g., Excellence, Growth, Integrity`}
          />
        ))}
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Key Goals (SMART)
          <span className="block text-sm font-normal text-gray-600 mt-1">
            Specific, Measurable, Achievable, Relevant, Time-bound
          </span>
        </label>
        {formData.goals.map((goal, index) => (
          <textarea
            key={index}
            value={goal}
            onChange={(e) => updateArrayField('goals', index, e.target.value)}
            className="w-full p-3 mb-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="2"
            placeholder={`Goal ${index + 1}: e.g., Connect with 24 senior leaders in my industry (two per month)`}
          />
        ))}
      </div>
    </div>
  );

  const renderAnticipationSection = () => (
    <div className="space-y-6">
      <div className="bg-gray-100 border-l-4 border-gray-500 p-4 rounded">
        <h3 className="font-semibold text-gray-900 mb-2">About Anticipation</h3>
        <p className="text-gray-800 text-sm">
          Develop foresight through scenario planning, risk management, and trend awareness to prepare for multiple possible futures.
        </p>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          Opportunities I'm Preparing For
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What emerging opportunities do you see? How are you positioning yourself?
          </span>
        </label>
        <textarea
          value={formData.anticipation.opportunities}
          onChange={(e) => updateNestedField('anticipation', 'opportunities', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          rows="4"
          placeholder="List emerging opportunities in your industry, career, or life..."
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          Risks I'm Managing
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What potential challenges or disruptions should you prepare for?
          </span>
        </label>
        <textarea
          value={formData.anticipation.risks}
          onChange={(e) => updateNestedField('anticipation', 'risks', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          rows="4"
          placeholder="Identify potential risks: industry changes, health, financial, relationships..."
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          Trends I'm Monitoring
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What industry, technological, or social trends are you tracking?
          </span>
        </label>
        <textarea
          value={formData.anticipation.trends}
          onChange={(e) => updateNestedField('anticipation', 'trends', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          rows="4"
          placeholder="Key trends affecting your field, career, or life goals..."
        />
      </div>
    </div>
  );

  const renderExecutionSection = () => (
    <div className="space-y-6">
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
        <h3 className="font-semibold text-red-900 mb-2">About Execution</h3>
        <p className="text-red-800 text-sm">
          Translate strategy into results through disciplined daily systems, accountability, and alignment between values and actions.
        </p>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Daily Habits & Systems
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What daily routines and habits move you toward your goals?
          </span>
        </label>
        <textarea
          value={formData.execution.dailyHabits}
          onChange={(e) => updateNestedField('execution', 'dailyHabits', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          rows="5"
          placeholder="Morning routines, work habits, learning practices, health routines..."
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Accountability Mechanisms
          <span className="block text-sm font-normal text-gray-600 mt-1">
            How do you ensure you follow through on commitments?
          </span>
        </label>
        <textarea
          value={formData.execution.accountability}
          onChange={(e) => updateNestedField('execution', 'accountability', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          rows="4"
          placeholder="Accountability partners, tracking systems, review processes, consequences..."
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Supporting Systems
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What environmental and structural support enables your success?
          </span>
        </label>
        <textarea
          value={formData.execution.systems}
          onChange={(e) => updateNestedField('execution', 'systems', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
          rows="4"
          placeholder="Tools, environment setup, support network, time blocks, financial systems..."
        />
      </div>
    </div>
  );

  const renderLegacySection = () => (
    <div className="space-y-6">
      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
        <h3 className="font-semibold text-yellow-900 mb-2">About Legacy</h3>
        <p className="text-yellow-800 text-sm">
          Ensure lasting impact by defining your contribution, building credibility and influence, and creating value that extends beyond your immediate presence.
        </p>
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          The Impact I Want to Create
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What lasting difference do you want to make in the world?
          </span>
        </label>
        <textarea
          value={formData.legacy.impact}
          onChange={(e) => updateNestedField('legacy', 'impact', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          rows="4"
          placeholder="The change you want to see, problems you want to solve, lives you want to touch..."
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          My Contribution to Others
          <span className="block text-sm font-normal text-gray-600 mt-1">
            How do you create value that extends beyond your immediate presence?
          </span>
        </label>
        <textarea
          value={formData.legacy.contribution}
          onChange={(e) => updateNestedField('legacy', 'contribution', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          rows="4"
          placeholder="Mentoring, knowledge sharing, systems you build, organizations you strengthen..."
        />
      </div>

      <div>
        <label className="block font-semibold text-gray-700 mb-2">
          How I'm Building Influence
          <span className="block text-sm font-normal text-gray-600 mt-1">
            What credibility and relationships amplify your impact?
          </span>
        </label>
        <textarea
          value={formData.legacy.influence}
          onChange={(e) => updateNestedField('legacy', 'influence', e.target.value)}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          rows="4"
          placeholder="Reputation building, network development, thought leadership, expertise..."
        />
      </div>
    </div>
  );

  const currentSection = sections.find(s => s.id === activeSection);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <Book className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">BEYOND</h1>
          </div>
          <p className="text-gray-600">Strategic Brilliance Personal Planning Tool</p>
          <p className="text-sm text-gray-500 mt-2">
            Define your direction, develop foresight, deliver results, and create lasting impact
          </p>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isActive
                    ? `${colorMap[section.color]} text-white shadow-lg transform scale-105`
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm font-semibold">{section.name}</div>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            {React.createElement(currentSection.icon, { className: "w-7 h-7" })}
            <h2 className="text-2xl font-bold text-gray-900">{currentSection.name}</h2>
          </div>

          {activeSection === 'vision' && renderVisionSection()}
          {activeSection === 'anticipation' && renderAnticipationSection()}
          {activeSection === 'execution' && renderExecutionSection()}
          {activeSection === 'legacy' && renderLegacySection()}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={exportPlan}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-lg font-semibold"
          >
            <Download className="w-5 h-5" />
            Export My Strategic Plan
          </button>
        </div>

        {/* Footer Tip */}
        <div className="mt-6 text-center text-sm text-gray-600 bg-white rounded-lg p-4 shadow">
          <strong>Tip:</strong> Complete all four sections to create your comprehensive strategic brilliance plan. Return regularly to review and update as you grow.
        </div>
      </div>
    </div>
  );
};

export default StrategicBrillianceTool;