"use client";

import { useState } from "react";
import { Sparkles, Copy, RefreshCw } from "lucide-react";

export default function ContentGenerator() {
  const [contentType, setContentType] = useState<string>("facebook");
  const [topic, setTopic] = useState<string>("");
  const [generatedContent, setGeneratedContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const contentTemplates = {
    facebook: [
      {
        topic: "High Salaries in Japan",
        content: `🇯🇵 Japan e kaje kore monthly 3-4 lakh taka income! 💰

Apni ki janen je Japan e skilled worker der monthly salary 25-40 lakh taka (¥3-5 million) porjonto hote pare?

✅ Food Processing - ¥250,000-350,000/month
✅ Construction - ¥280,000-400,000/month
✅ Nursing Care - ¥220,000-320,000/month
✅ Manufacturing - ¥260,000-380,000/month

STANDEX er sathe:
📚 6 months Japanese language course
🎯 JLPT N4/N3 preparation
✈️ SSW visa processing
💼 Job placement support

Eligibility: SSC + HSC pass (minimum GPA 3.0)

Japan e apnar career shuru korun STANDEX er sathe!

📞 Call now: [Contact Number]
📍 Visit: [Office Address]

#STANDEX #JapanJobs #HighSalary #JapaneseCourse #SSWVisa #StudyInJapan #BangladeshToJapan`,
      },
      {
        topic: "JLPT Success Story",
        content: `🎉 Congratulations Mahir Hasan! JLPT N3 Pass! 🎌

6 months agey Mahir chilo ekjon normal student, SSC 4.5 GPA, HSC 4.8 GPA. Kintu swapno chilo boro - Japan e giye career gorar!

STANDEX e admission newar por:
📖 Expert teacher der guidance
✍️ Regular mock tests
🎯 Structured curriculum
💪 Hard work + dedication

Result? JLPT N3 passed with flying colors! 🌟

Ekhon Mahir prepare korche SSW visa er jonno, ar 3 months e shudu Japan e manufacturing company te job shuru korbe - monthly ¥280,000 salary!

Apnar swapno o STANDEX fulfill korte pare!

👉 SSC/HSC pass? Japanese shikhte chan? Japan e high-paying job?

Aj e contact korun!

📞 [Contact Number]

#STANDEX #JLPTSuccess #JapaneseLearning #CareerInJapan #SuccessStory`,
      },
      {
        topic: "Student Visa Benefits",
        content: `🎓 Japan e Student Visa niye study korar 5 ti AMAZING benefits! 🇯🇵

1️⃣ PART-TIME JOB PERMISSION
28 hours/week legally kaj korte parben (¥1000-1300/hour)
Monthly 1-1.5 lakh taka extra income! 💰

2️⃣ WORLD-CLASS EDUCATION
Japan's universities globally recognized
Scholarship opportunities available 🎯

3️⃣ PATH TO PERMANENT RESIDENCY
Study → Work → PR (Permanent Residence)
Long-term Japan e thakte parben! 🏠

4️⃣ SAFE & CLEAN ENVIRONMENT
World's safest country
Advanced healthcare system 🏥

5️⃣ CULTURAL EXPERIENCE
Technology, tradition, ar innovation er perfect blend 🎌

STANDEX helps with:
✅ University selection
✅ Student visa processing
✅ Pre-departure guidance
✅ Japanese language training

Aapnar academic result good (SSC/HSC GPA 3.5+)?

Japan e study er opportunity miss korben na!

📲 WhatsApp: [Number]
🌐 Visit: [Website]

#StudyInJapan #StudentVisa #STANDEX #JapaneseUniversity #InternationalEducation`,
      },
    ],
    tiktok: [
      {
        topic: "Japan Salary Comparison",
        content: `🎬 TikTok Script: "Bangladesh vs Japan Salary Shock!"

[0-3 sec] HOOK
Text overlay: "Bangladesh e 30k salary? Japan e dekho koto! 😱"
Visual: Split screen - BD flag vs Japan flag

[3-8 sec] PROBLEM
Creator: "Bangladesh e graduate hole 20-40k salary, overwork, ar kono security nai!"
Visual: Stressed person at desk

[8-15 sec] SOLUTION
Creator: "But Japan e same work kore monthly 2-4 LAKH TAKA! 💰"
Visual: Money counting, Japanese yen notes
Text overlay: "¥250,000-400,000 = 2-4 Lakh BDT"

[15-22 sec] PROOF
Visual: Salary slip sample
Creator: "SSW visa diye Factory, Construction, Care Worker - legally!"
List appears:
• Food Processing: ¥280k
• Construction: ¥350k
• Nursing: ¥250k

[22-28 sec] ELIGIBILITY
Creator: "SSC + HSC pass? Just 6 months Japanese course!"
Text overlay: "No IELTS! No High GPA Needed!"

[28-32 sec] CTA
Creator: "STANDEX e Japanese course + visa processing!"
Text overlay: "Link in bio! 📞"
Branding: STANDEX logo

[32-35 sec] OUTRO
Creator: "Japan e high salary - apnar right! 🇯🇵✨"

HASHTAGS: #JapanJobs #HighSalary #STANDEX #BangladeshToJapan #SSWVisa #JapaneseCourse`,
      },
      {
        topic: "JLPT Exam Tips",
        content: `🎬 TikTok Script: "JLPT Pass Korar 3 Secret Tips! 🎯"

[0-3 sec] HOOK
Text overlay: "JLPT fail hochhe? Ei 3 tips follow koro! 🔥"
Visual: Frustrated student → Confident student

[3-10 sec] TIP #1
Creator: "Hiragana/Katakana daily 15 min practice!"
Visual: Writing hiragana chart
Text overlay: "Foundation strong = Success! 📝"

[10-17 sec] TIP #2
Creator: "Anime dekhe vocabulary baro! Netflix e Japanese subtitle on koro!"
Visual: Anime clips, notebook with words
Text overlay: "Fun + Learning = Win! 🎌"

[17-24 sec] TIP #3
Creator: "Mock test debe EVERY WEEK!"
Visual: Practice test papers
Text overlay: "Practice = Perfect! 💯"

[24-28 sec] BONUS TIP
Creator: "STANDEX er structured course nao!"
Visual: Classroom, happy students
Text: "Expert teachers + Proven method"

[28-32 sec] RESULTS
Visual: JLPT certificate, success celebration
Creator: "N5 → N4 → N3 → Japan job ready! 🚀"

[32-35 sec] CTA
Text overlay: "STANDEX - Japanese Course Enroll Now!"
Creator: "Link bio te! Call koro aaj e! 📞"

HASHTAGS: #JLPT #JapaneseLearning #STANDEX #StudyTips #LanguageLearning`,
      },
    ],
  };

  const generateContent = () => {
    setLoading(true);
    setTimeout(() => {
      const templates = contentTemplates[contentType as keyof typeof contentTemplates];
      const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
      setGeneratedContent(randomTemplate.content);
      setLoading(false);
    }, 1000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent);
    alert("Content copied to clipboard!");
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
          <Sparkles className="mr-2 text-primary" />
          Content Generator
        </h2>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Content Type
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setContentType("facebook")}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
                  contentType === "facebook"
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                📘 Facebook Post
              </button>
              <button
                onClick={() => setContentType("tiktok")}
                className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-colors ${
                  contentType === "tiktok"
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                🎵 TikTok Script
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Topic (Optional)
            </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="E.g., High salaries, JLPT tips, Student visa..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <button
            onClick={generateContent}
            disabled={loading}
            className="w-full bg-primary text-white py-3 px-6 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="animate-spin mr-2" size={20} />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2" size={20} />
                Generate Content
              </>
            )}
          </button>
        </div>
      </div>

      {generatedContent && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">
              Generated Content
            </h3>
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Copy size={18} />
              Copy
            </button>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800">
              {generatedContent}
            </pre>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">
              📌 Content Strategy Tips:
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ Post Facebook content during 8-10 PM (peak engagement)</li>
              <li>✓ Use high-quality images of Japan, students, or success stories</li>
              <li>✓ Respond to comments within 1 hour to boost algorithm</li>
              <li>✓ TikTok: Post 2-3 times daily for best reach</li>
              <li>✓ Always include clear CTA (Call-to-Action)</li>
            </ul>
          </div>
        </div>
      )}

      <div className="mt-6 bg-gradient-to-r from-primary to-red-700 text-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold mb-2">Content Best Practices</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-semibold mb-2">✅ DO:</p>
            <ul className="space-y-1 opacity-90">
              <li>• Use emotional storytelling</li>
              <li>• Include real salary figures</li>
              <li>• Add success testimonials</li>
              <li>• Mix English & Bengali (Banglish)</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2">❌ DON'T:</p>
            <ul className="space-y-1 opacity-90">
              <li>• Make false promises</li>
              <li>• Ignore comments/messages</li>
              <li>• Post without visuals</li>
              <li>• Use negative language</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
