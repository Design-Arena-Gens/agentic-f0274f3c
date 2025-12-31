"use client";

import { useState } from "react";
import { FileText, Users, FileCheck, TrendingUp } from "lucide-react";
import ContentGenerator from "@/components/ContentGenerator";
import LeadQualification from "@/components/LeadQualification";
import VisaConsultant from "@/components/VisaConsultant";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: TrendingUp },
    { id: "content", label: "Content Generator", icon: FileText },
    { id: "leads", label: "Lead Qualification", icon: Users },
    { id: "visa", label: "Visa Consultant", icon: FileCheck },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-primary text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">STANDEX Business Growth Agent</h1>
          <p className="text-sm mt-1 opacity-90">
            Japan Career & Education Solutions
          </p>
        </div>
      </header>

      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? "text-primary border-b-2 border-primary"
                      : "text-gray-600 hover:text-primary"
                  }`}
                >
                  <Icon size={20} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "content" && <ContentGenerator />}
        {activeTab === "leads" && <LeadQualification />}
        {activeTab === "visa" && <VisaConsultant />}
      </main>

      <footer className="bg-secondary text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            © 2024 STANDEX. Empowering Dreams, Building Futures in Japan.
          </p>
        </div>
      </footer>
    </div>
  );
}
