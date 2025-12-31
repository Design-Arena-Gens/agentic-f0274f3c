"use client";

import { useState } from "react";
import { FileCheck, Info, CheckCircle2 } from "lucide-react";

export default function VisaConsultant() {
  const [selectedVisa, setSelectedVisa] = useState<string>("ssw");

  const visaInfo = {
    ssw: {
      title: "SSW (Specified Skilled Worker) Visa",
      description:
        "Japan er most popular work visa for skilled workers. Direct job placement with high salary!",
      eligibility: [
        "✅ Age: 18-40 years",
        "✅ Education: SSC + HSC pass (minimum GPA 3.0+)",
        "✅ Japanese Level: JLPT N4 minimum (N3 recommended)",
        "✅ Health: Medical fitness certificate",
        "✅ No criminal record",
        "✅ Sector experience (optional but preferred)",
      ],
      sectors: [
        "🏭 Manufacturing",
        "🏗️ Construction",
        "🍱 Food Processing",
        "🏥 Nursing Care",
        "🚢 Shipbuilding",
        "🏨 Accommodation",
        "🍽️ Food Service",
        "🧹 Building Cleaning",
        "🚜 Agriculture",
      ],
      salary: "¥250,000 - 400,000/month (BDT 2-3.5 lakh)",
      duration: "1-5 years (renewable, path to PR)",
      benefits: [
        "💰 High monthly salary",
        "🏠 Company-provided accommodation",
        "🏥 Health insurance coverage",
        "✈️ Annual leave + return ticket",
        "📈 Career growth opportunities",
        "🇯🇵 Path to Permanent Residency",
      ],
      process: [
        "1️⃣ Enroll in STANDEX Japanese Course (6 months)",
        "2️⃣ Pass JLPT N4/N3 exam",
        "3️⃣ Prepare required documents (passport, certificates, medical)",
        "4️⃣ Job matching through STANDEX",
        "5️⃣ Submit COE (Certificate of Eligibility) application",
        "6️⃣ Receive COE (2-3 months processing)",
        "7️⃣ Apply for visa at Japanese Embassy",
        "8️⃣ Fly to Japan! 🎌",
      ],
      timeline: "Total: 8-12 months",
      cost: "Approx BDT 3.5-5 lakh (including course + processing)",
    },
    student: {
      title: "Student Visa (Study + Part-time Work)",
      description:
        "Japan e world-class education + part-time income! Best for long-term career.",
      eligibility: [
        "✅ Age: 18-30 years (flexible)",
        "✅ Education: HSC pass (GPA 3.5+ recommended)",
        "✅ Japanese Level: JLPT N5/N4 minimum",
        "✅ Financial proof: 15-20 lakh taka bank statement",
        "✅ Admission to Japanese language school/university",
        "✅ Clear study purpose statement",
      ],
      benefits: [
        "🎓 Study at recognized institutions",
        "💼 Part-time work: 28 hours/week (¥1000-1300/hour)",
        "💰 Monthly income: ¥100,000-150,000 while studying",
        "🏫 Access to scholarships (MEXT, JASSO)",
        "🌏 Cultural experience",
        "🔄 Transition to work visa after graduation",
        "🏡 Path to Permanent Residency",
      ],
      studyOptions: [
        "📚 Language School (1-2 years)",
        "🎓 Vocational School (2-3 years)",
        "🏛️ University (4 years Bachelor's)",
        "🔬 Graduate School (2 years Master's)",
      ],
      partTimeJobs: [
        "🍜 Restaurant server/kitchen staff",
        "🏪 Convenience store cashier",
        "📦 Warehouse/factory work",
        "🧹 Cleaning services",
        "🏨 Hotel staff",
        "💻 IT/Programming (if skilled)",
      ],
      process: [
        "1️⃣ Enroll in STANDEX Japanese Course (6 months)",
        "2️⃣ Pass JLPT N5/N4",
        "3️⃣ Choose & apply to Japanese school/university",
        "4️⃣ Receive admission letter",
        "5️⃣ Prepare financial documents (bank statement, sponsor)",
        "6️⃣ Submit COE application through school",
        "7️⃣ Receive COE (3-4 months)",
        "8️⃣ Apply for student visa at embassy",
        "9️⃣ Fly to Japan! 🎌",
      ],
      timeline: "Total: 10-15 months",
      cost: "Tuition: ¥600,000-900,000/year | Living: ¥80,000-120,000/month",
    },
  };

  const currentVisa =
    visaInfo[selectedVisa as keyof typeof visaInfo];

  const faqs = [
    {
      q: "SSW vs Student Visa - which is better?",
      a: "SSW: Immediate high income, for those needing quick employment. Student Visa: Better for young people wanting education + long-term opportunities. STANDEX can guide based on your profile!",
    },
    {
      q: "Can I bring my family to Japan?",
      a: "SSW: Difficult initially. After 3-5 years, possible. Student Visa: Dependent visa available if you have sufficient income/savings.",
    },
    {
      q: "Is JLPT mandatory?",
      a: "For SSW: Yes, N4 minimum (N3 better). For Student Visa: N5 minimum for language schools, N2+ for universities. STANDEX provides complete JLPT preparation!",
    },
    {
      q: "How long to get Permanent Residency?",
      a: "Generally 10 years in Japan (can be 5 years for highly skilled workers). Continuous employment + good conduct required.",
    },
    {
      q: "What if visa gets rejected?",
      a: "STANDEX has 92% success rate! If rejected, we help reapply with stronger documentation. Rejection reasons are usually fixable.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <FileCheck className="mr-2 text-primary" />
          Japan Visa Expert Consultant
        </h2>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSelectedVisa("ssw")}
            className={`flex-1 py-4 px-6 rounded-lg font-semibold transition-colors ${
              selectedVisa === "ssw"
                ? "bg-primary text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            💼 SSW Work Visa
          </button>
          <button
            onClick={() => setSelectedVisa("student")}
            className={`flex-1 py-4 px-6 rounded-lg font-semibold transition-colors ${
              selectedVisa === "student"
                ? "bg-primary text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            🎓 Student Visa
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-r from-primary to-red-700 text-white p-6 rounded-lg">
            <h3 className="text-2xl font-bold mb-2">{currentVisa.title}</h3>
            <p className="opacity-90">{currentVisa.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg">
              <h4 className="font-bold text-blue-900 mb-3 flex items-center">
                <CheckCircle2 className="mr-2" size={20} />
                Eligibility Criteria
              </h4>
              <ul className="space-y-2 text-sm text-blue-800">
                {currentVisa.eligibility.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 p-5 rounded-lg">
              <h4 className="font-bold text-green-900 mb-3 flex items-center">
                <Info className="mr-2" size={20} />
                Key Benefits
              </h4>
              <ul className="space-y-2 text-sm text-green-800">
                {currentVisa.benefits.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {selectedVisa === "ssw" && (
            <div className="bg-purple-50 border border-purple-200 p-5 rounded-lg">
              <h4 className="font-bold text-purple-900 mb-3">
                🏭 Available Sectors
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-purple-800">
                {"sectors" in currentVisa && currentVisa.sectors?.map((sector, idx) => (
                  <div key={idx} className="bg-white p-2 rounded">
                    {sector}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm text-purple-900 font-semibold">
                💰 Salary Range: {"salary" in currentVisa && currentVisa.salary}
              </p>
            </div>
          )}

          {selectedVisa === "student" && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-yellow-50 border border-yellow-200 p-5 rounded-lg">
                <h4 className="font-bold text-yellow-900 mb-3">
                  📚 Study Options
                </h4>
                <ul className="space-y-2 text-sm text-yellow-800">
                  {"studyOptions" in currentVisa && currentVisa.studyOptions?.map((option, idx) => (
                    <li key={idx}>{option}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-orange-50 border border-orange-200 p-5 rounded-lg">
                <h4 className="font-bold text-orange-900 mb-3">
                  💼 Part-time Job Options
                </h4>
                <ul className="space-y-2 text-sm text-orange-800">
                  {"partTimeJobs" in currentVisa && currentVisa.partTimeJobs?.map((job, idx) => (
                    <li key={idx}>{job}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="bg-gray-50 border border-gray-300 p-5 rounded-lg">
            <h4 className="font-bold text-gray-900 mb-3">
              📋 Application Process (Step-by-Step)
            </h4>
            <ol className="space-y-2 text-sm text-gray-800">
              {currentVisa.process.map((step, idx) => (
                <li key={idx} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-4 p-3 bg-white rounded border border-gray-200">
              <p className="text-sm font-semibold text-gray-900">
                ⏱️ {currentVisa.timeline}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                💵 Estimated Cost: {currentVisa.cost}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          ❓ Frequently Asked Questions
        </h3>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="bg-gray-50 p-4 rounded-lg border border-gray-200"
            >
              <summary className="font-semibold text-gray-800 cursor-pointer">
                {faq.q}
              </summary>
              <p className="mt-2 text-sm text-gray-700">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-3">
          🎯 Why Choose STANDEX for Visa Processing?
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-semibold mb-2">✅ Our Expertise:</p>
            <ul className="space-y-1 opacity-90">
              <li>• 500+ successful visa applications</li>
              <li>• 92% approval rate</li>
              <li>• Licensed visa consultants</li>
              <li>• Direct connections with Japanese employers</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2">✅ We Provide:</p>
            <ul className="space-y-1 opacity-90">
              <li>• Complete document preparation</li>
              <li>• Embassy interview coaching</li>
              <li>• Job placement assistance (SSW)</li>
              <li>• Pre-departure orientation</li>
            </ul>
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="text-lg font-bold">
            📞 Ready to start your Japan journey? Contact STANDEX today!
          </p>
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded">
        <p className="text-sm text-yellow-800">
          <strong>⚠️ Important:</strong> All visa information is accurate as of
          2024. Requirements may change. STANDEX provides the most up-to-date
          guidance and ensures compliance with Japanese immigration laws.
        </p>
      </div>
    </div>
  );
}
