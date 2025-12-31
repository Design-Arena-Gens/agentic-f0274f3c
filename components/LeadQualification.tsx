"use client";

import { useState } from "react";
import { UserCheck, MessageSquare, CheckCircle, XCircle } from "lucide-react";

interface Lead {
  name: string;
  phone: string;
  sscGpa: string;
  hscGpa: string;
  interest: string;
  qualified: boolean | null;
  recommendation: string;
}

export default function LeadQualification() {
  const [step, setStep] = useState<number>(1);
  const [lead, setLead] = useState<Lead>({
    name: "",
    phone: "",
    sscGpa: "",
    hscGpa: "",
    interest: "",
    qualified: null,
    recommendation: "",
  });

  const [conversationFlow, setConversationFlow] = useState<string[]>([]);

  const updateLead = (field: string, value: string) => {
    setLead({ ...lead, [field]: value });
  };

  const qualifyLead = () => {
    const ssc = parseFloat(lead.sscGpa);
    const hsc = parseFloat(lead.hscGpa);

    let qualified = false;
    let recommendation = "";

    if (ssc >= 4.0 && hsc >= 4.5) {
      qualified = true;
      recommendation = `🎉 Excellent profile! ${lead.name} is HIGHLY QUALIFIED!

✅ Recommended Path: JLPT N4/N3 → SSW Visa → High-paying job
✅ Estimated Timeline: 6-8 months to Japan
✅ Expected Salary: ¥280,000-400,000/month (BDT 2.5-3.5 lakh)

IMMEDIATE NEXT STEPS:
1. Enroll in STANDEX Japanese Course (6 months)
2. Begin JLPT preparation
3. Start SSW visa documentation
4. Apply for job placement support

Contact them TODAY to secure admission! 📞`;
    } else if (ssc >= 3.5 && hsc >= 4.0) {
      qualified = true;
      recommendation = `✅ Good profile! ${lead.name} is QUALIFIED!

✅ Recommended Path: JLPT N5/N4 → Student Visa → Part-time work + Study
✅ Estimated Timeline: 8-12 months to Japan
✅ Expected Income: ¥100,000-150,000/month while studying

NEXT STEPS:
1. Enroll in STANDEX Japanese Course (6 months)
2. Target JLPT N5 first, then N4
3. Explore student visa + university options
4. Plan for part-time work opportunities

This path offers education + income! 📚`;
    } else if (ssc >= 3.0 && hsc >= 3.5) {
      qualified = true;
      recommendation = `⚠️ ${lead.name} can proceed with EXTENDED preparation!

✅ Recommended Path: Intensive Japanese → JLPT N5 → Student Visa
✅ Estimated Timeline: 12-15 months to Japan
✅ Focus: Language mastery first

NEXT STEPS:
1. Start with foundational Japanese course (3 months)
2. Intensive JLPT N5 preparation
3. Build strong language portfolio
4. Then apply for student visa

Patience + hard work = Success! 💪`;
    } else {
      qualified = false;
      recommendation = `❌ Currently NOT QUALIFIED for Japan programs.

Requirements:
• Minimum SSC: 3.0 GPA
• Minimum HSC: 3.5 GPA

ALTERNATIVE RECOMMENDATIONS:
1. Consider skill training programs in Bangladesh first
2. Build professional experience (1-2 years)
3. Explore other countries with lower requirements (Malaysia, Dubai)
4. Re-apply to STANDEX after gaining experience

We appreciate ${lead.name}'s interest! 🙏`;
    }

    setLead({ ...lead, qualified, recommendation });
    setStep(5);
  };

  const generateConversation = () => {
    const flow = [
      `🤖 STANDEX Bot: Assalamu Alaikum ${lead.name}! STANDEX e apnake welcome! 🇯🇵`,
      `🤖: Japan e career niye interested? Ami apnake help korbo! Kichu questions answer korben?`,
      `👤 ${lead.name}: Yes, ami interested!`,
      `🤖: Perfect! Apnar SSC te koto GPA chilo?`,
      `👤: ${lead.sscGpa}`,
      `🤖: Great! HSC te?`,
      `👤: ${lead.hscGpa}`,
      `🤖: Wonderful! Japan e ki niye interested - Student Visa, Work Visa, or Both?`,
      `👤: ${lead.interest}`,
      `🤖: Excellent choice! Let me check your eligibility... ⏳`,
    ];

    if (lead.qualified) {
      flow.push(
        `🤖: 🎉 GOOD NEWS! Apni qualified!`,
        `🤖: ${lead.recommendation}`,
        `🤖: Shall I connect you with our admission team? They'll guide you step-by-step! 📞`,
        `👤: Yes, please!`,
        `🤖: Perfect! Someone from STANDEX will call you within 24 hours. Stay tuned! 🚀`
      );
    } else {
      flow.push(
        `🤖: ${lead.recommendation}`,
        `🤖: Don't lose hope! We have other options. Can I connect you with a counselor?`,
        `👤: Yes, sure.`,
        `🤖: Our team will reach out soon. Thanks for contacting STANDEX! 🙏`
      );
    }

    setConversationFlow(flow);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <UserCheck className="mr-2 text-primary" />
          Lead Qualification System
        </h2>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={lead.name}
                onChange={(e) => updateLead("name", e.target.value)}
                placeholder="E.g., Rakib Ahmed"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={lead.phone}
                onChange={(e) => updateLead("phone", e.target.value)}
                placeholder="E.g., 01712345678"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!lead.name || !lead.phone}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              Next: Academic Info
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                SSC GPA
              </label>
              <input
                type="number"
                step="0.01"
                value={lead.sscGpa}
                onChange={(e) => updateLead("sscGpa", e.target.value)}
                placeholder="E.g., 4.5"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                HSC GPA
              </label>
              <input
                type="number"
                step="0.01"
                value={lead.hscGpa}
                onChange={(e) => updateLead("hscGpa", e.target.value)}
                placeholder="E.g., 4.8"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!lead.sscGpa || !lead.hscGpa}
                className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                Next: Interest
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Interest in Japan
              </label>
              <select
                value={lead.interest}
                onChange={(e) => updateLead("interest", e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select an option...</option>
                <option value="SSW Work Visa">SSW Work Visa (Direct Job)</option>
                <option value="Student Visa">Student Visa (Study + Part-time)</option>
                <option value="Both">Both Options</option>
                <option value="Just Exploring">Just Exploring</option>
              </select>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={!lead.interest}
                className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                Check Qualification
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center py-8">
            <div className="animate-pulse mb-4">
              <UserCheck size={64} className="mx-auto text-primary" />
            </div>
            <p className="text-xl font-semibold text-gray-800">
              Analyzing profile...
            </p>
            <button
              onClick={qualifyLead}
              className="mt-6 bg-primary text-white py-3 px-8 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Show Results
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div
              className={`p-6 rounded-lg border-2 ${
                lead.qualified
                  ? "bg-green-50 border-green-500"
                  : "bg-red-50 border-red-500"
              }`}
            >
              <div className="flex items-center mb-4">
                {lead.qualified ? (
                  <CheckCircle className="text-green-600 mr-2" size={32} />
                ) : (
                  <XCircle className="text-red-600 mr-2" size={32} />
                )}
                <h3 className="text-2xl font-bold text-gray-800">
                  {lead.qualified ? "QUALIFIED!" : "NOT QUALIFIED"}
                </h3>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800">
                {lead.recommendation}
              </pre>
            </div>

            <button
              onClick={() => {
                generateConversation();
                setStep(6);
              }}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              <MessageSquare className="mr-2" size={20} />
              Generate Conversation Flow
            </button>

            <button
              onClick={() => {
                setStep(1);
                setLead({
                  name: "",
                  phone: "",
                  sscGpa: "",
                  hscGpa: "",
                  interest: "",
                  qualified: null,
                  recommendation: "",
                });
                setConversationFlow([]);
              }}
              className="w-full bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
            >
              Qualify Another Lead
            </button>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
              💬 Conversation Flow (for Messenger/WhatsApp)
            </h3>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-3 max-h-96 overflow-y-auto">
              {conversationFlow.map((message, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg ${
                    message.startsWith("🤖")
                      ? "bg-blue-100 text-blue-900"
                      : "bg-green-100 text-green-900"
                  }`}
                >
                  {message}
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep(5)}
              className="w-full bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
            >
              Back to Results
            </button>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-3">📊 Qualification Criteria</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <p className="font-bold mb-2">🌟 Highly Qualified</p>
            <p>SSC: 4.0+ | HSC: 4.5+</p>
            <p className="text-xs mt-1 opacity-90">
              → Direct SSW visa eligible
            </p>
          </div>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <p className="font-bold mb-2">✅ Qualified</p>
            <p>SSC: 3.5+ | HSC: 4.0+</p>
            <p className="text-xs mt-1 opacity-90">→ Student visa path</p>
          </div>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <p className="font-bold mb-2">⚠️ Extended Path</p>
            <p>SSC: 3.0+ | HSC: 3.5+</p>
            <p className="text-xs mt-1 opacity-90">→ Extra preparation</p>
          </div>
        </div>
      </div>
    </div>
  );
}
