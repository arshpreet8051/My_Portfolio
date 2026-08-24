import { NextResponse } from "next/server";
import {
  personalInfo,
  experience,
  projects,
  skills,
  education,
  achievements,
  publications
} from "@/lib/data";

export async function GET() {
  const resume = {
    meta: {
      generatedAt: new Date().toISOString(),
      author: personalInfo.name,
      portfolio: "https://arshpreet.dev",
      officialPdfGoogleDrive: personalInfo.resumeUrl,
      version: "2.1.0"
    },
    basics: {
      name: personalInfo.name,
      label: personalInfo.title,
      company: personalInfo.company,
      location: personalInfo.location,
      email: personalInfo.email,
      phone: personalInfo.phone,
      linkedin: personalInfo.linkedin,
      github: personalInfo.github,
      status: personalInfo.status,
      summary: personalInfo.heroSubtitle
    },
    experience: experience.map((exp) => ({
      position: exp.role,
      company: exp.org,
      period: exp.time,
      highlights: exp.bullets
    })),
    projects: projects.map((p) => ({
      name: p.title,
      description: p.description,
      technologies: p.tags,
      keyMetric: p.metric,
      links: {
        live: p.liveUrl || null,
        github: p.githubUrl || null
      }
    })),
    publications,
    skills,
    education: education.map((edu) => ({
      institution: edu.school,
      degree: edu.meta,
      honors: edu.detail
    })),
    achievements
  };

  return NextResponse.json(resume, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400"
    }
  });
}
