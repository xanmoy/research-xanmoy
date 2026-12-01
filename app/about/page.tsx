"use client";
import type React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import Education from "@/components/education";
import Exprience from "@/components/exprience";
import { VolunteeringExperience } from "@/components/experience-list";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen ">
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-card border border-gray-800 rounded-lg overflow-hidden">
                <div className="aspect-square overflow-hidden bg-gray-800">
                  <img
                    src="/profile.webp"
                    alt="Tanmoy Ganguly"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h1 className="text-2xl font-bold text-white mb-2">
                    Tanmoy Ganguly
                  </h1>
                  <p className="text-indigo-500 mb-4">
                    Data Engineer
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {[
                      "Python", "SQL", "ETL", "ClickHouse", "Cloud Data Platforms",
                    ].map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="bg-gray-800 text-indigo-400 border-indigo-800"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="space-y-3">
                    <SocialLink
                      href="mailto:xanmoy.sh@gmail.com"
                      icon={<Mail className="h-5 w-5" />}
                      label="xanmoy.sh@gmail.com"
                    />
                    <SocialLink
                      href="https://github.com/xanmoy"
                      icon={<Github className="h-5 w-5" />}
                      label="github.com/xanmoy"
                    />
                    <SocialLink
                      href="https://twitter.com/xanmoy"
                      icon={<Twitter className="h-5 w-5" />}
                      label="@xanmoy"
                    />
                    <SocialLink
                      href="https://linkedin.com/in/xanmoy"
                      icon={<Linkedin className="h-5 w-5" />}
                      label="linkedin.com/in/xanmoy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-12">
            <section>
              <motion.h1
                className="text-5xl md:text-5xl lg:text-7xl font-bold mb-4 leading-tight tracking-tight"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ fontFamily: 'Brandon Grotesque, sans-serif' }}
              >
                About Me
              </motion.h1>
              <div className="prose prose-invert max-w-none">
                <p>I am a data engineering professional with experience in ETL development, data integration, workflow automation and analytical databases. At CLIRNET, I develop Python and SQL-based data workflows, reusable data validation frameworks and automated extraction services.</p>
                <p>Previously at PwC Acceleration Center India, I supported enterprise financial data transformation, reconciliation and audit analytics for PwC Canada engagement teams.</p>
                <p>My interests include reliable data infrastructure, distributed processing, lakehouse architectures and AI-ready data pipelines. I also built MediNova AI, a retrieval-augmented generation project using LangChain and FAISS.</p>
              </div>
            </section>

           {/* Education  Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-white">Education</h2>
              <div className="space-y-">
                <Education />
              </div>
            </section>
          
            {/* Experience Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-white">Experience</h2>
              <div className="space-y-4">
                <Exprience />
              </div>
            </section>
            <section><h2 className="text-3xl font-bold mb-6 text-white">Volunteering &amp; Community</h2><VolunteeringExperience /></section>

            <section>
              <h2 className="text-3xl font-bold mb-6 text-white">
                Skills & Expertise
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SkillCategory title="Data Engineering" skills={["ETL/ELT", "Data Integration", "Data Modeling", "Batch Processing", "Data Quality", "Python", "SQL", "Apache Airflow", "Airbyte", "Alteryx", "KNIME"]} />
                <SkillCategory title="Databases & Cloud" skills={["ClickHouse", "MySQL", "PostgreSQL", "SQL Server", "AWS"]} />
                <SkillCategory title="Development & Analytics" skills={["Pandas", "NumPy", "FastAPI", "pytest", "OpenPyXL", "Docker", "Git", "Power BI", "REST APIs", "Parquet", "JSON", "CSV"]} />
                <SkillCategory title="Currently Learning" skills={["Apache Spark", "Apache Kafka", "Databricks", "Microsoft Fabric"]} />
              </div>
            </section>
            <section>
              <h2 className="text-3xl font-bold mb-6 text-white">Certifications</h2>
              <SkillCategory title="Professional Credentials" skills={["Alteryx Designer Core Certification", "Becoming an SAP Data Architect", "Databricks Fundamentals Accreditation", "AWS Databricks Platform Architect"]} />
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center text-gray-400 hover:text-indigo-500 transition-colors"
    >
      <span className="mr-2">{icon}</span>
      <span>{label}</span>
    </a>
  );
}

function EducationCard({
  degree,
  institution,
  years,
  description,
}: {
  degree: string;
  institution: string;
  years: string;
  description: string;
}) {
  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white">{degree}</h3>
          <span className="text-sm text-indigo-500">{years}</span>
        </div>
        <p className="text-lg text-gray-300 mb-2">{institution}</p>
        <p className="text-gray-400">{description}</p>
      </CardContent>
    </Card>
  );
}

function ExperienceCard({
  title,
  company,
  years,
  description,
}: {
  title: string;
  company: string;
  years: string;
  description: string;
}) {
  return (
    <Card className="bg-gray-900 border-gray-800">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <span className="text-sm text-indigo-500">{years}</span>
        </div>
        <p className="text-lg text-gray-300 mb-2">{company}</p>
        <p className="text-gray-400">{description}</p>
      </CardContent>
    </Card>
  );
}

function SkillCategory({ title, skills }: { title: string; skills: string[] }) {
  return (
    <div className="bg-card border border-gray-800 rounded-lg p-6">
      <h3 className="text-xl font-bold mb-4 text-white">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Badge
            key={skill}
            variant="outline"
            className="bg-gray-800 text-indigo-400 border-indigo-800"
          >
            {skill}
          </Badge>
        ))}
      </div>
    </div>
  );
}
