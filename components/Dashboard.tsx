"use client";

import { BarChart3, Users, FileText, Award } from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      icon: Users,
      label: "Total Leads",
      value: "247",
      change: "+12%",
      color: "bg-blue-500",
    },
    {
      icon: FileText,
      label: "Content Generated",
      value: "89",
      change: "+28%",
      color: "bg-green-500",
    },
    {
      icon: Award,
      label: "Visa Applications",
      value: "34",
      change: "+8%",
      color: "bg-purple-500",
    },
    {
      icon: BarChart3,
      label: "Conversion Rate",
      value: "23.4%",
      change: "+5%",
      color: "bg-orange-500",
    },
  ];

  const recentLeads = [
    { name: "Rakib Ahmed", status: "Qualified", exam: "SSC: 4.5, HSC: 4.8" },
    { name: "Fatima Khatun", status: "In Progress", exam: "SSC: 4.2, HSC: 4.6" },
    { name: "Mahir Hasan", status: "Qualified", exam: "SSC: 4.7, HSC: 5.0" },
    { name: "Nusrat Jahan", status: "New", exam: "SSC: 4.0, HSC: 4.3" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Performance Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                  <span className="text-green-600 text-sm font-semibold">
                    {stat.change}
                  </span>
                </div>
                <h3 className="text-gray-600 text-sm">{stat.label}</h3>
                <p className="text-3xl font-bold text-gray-800 mt-2">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Recent Leads
          </h3>
          <div className="space-y-3">
            {recentLeads.map((lead, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div>
                  <p className="font-semibold text-gray-800">{lead.name}</p>
                  <p className="text-sm text-gray-600">{lead.exam}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    lead.status === "Qualified"
                      ? "bg-green-100 text-green-800"
                      : lead.status === "In Progress"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button className="w-full bg-primary text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors font-semibold">
              Generate Facebook Post
            </button>
            <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Create TikTok Script
            </button>
            <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold">
              Qualify New Lead
            </button>
            <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
              Check Visa Requirements
            </button>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-primary to-red-700 text-white rounded-lg shadow-md p-8">
        <h3 className="text-2xl font-bold mb-2">Ready to Scale?</h3>
        <p className="mb-4 opacity-90">
          STANDEX is your trusted partner for Japanese education and career
          opportunities. Let's transform dreams into reality!
        </p>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <p className="text-sm opacity-75">Average Salary in Japan</p>
            <p className="text-2xl font-bold">¥4-6M/year</p>
          </div>
          <div className="flex-1 min-w-[200px]">
            <p className="text-sm opacity-75">JLPT Pass Rate</p>
            <p className="text-2xl font-bold">87%</p>
          </div>
          <div className="flex-1 min-w-[200px]">
            <p className="text-sm opacity-75">Visa Success Rate</p>
            <p className="text-2xl font-bold">92%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
