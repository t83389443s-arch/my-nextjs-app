import { NextResponse } from 'next/server';

export async function GET() {
  const myProjects = [
    {
      id: 1,
      title: "Full-Stack Cloud Task Manager",
      tech: "React + Firebase Auth & Firestore",
      status: "Live on Vercel"
    },
    {
      id: 2,
      title: "Engineering IoT Sensor Dashboard",
      tech: "React + Real-time Cloud Telemetry",
      status: "Live on Vercel"
    },
    {
      id: 3,
      title: "Next.js Full-Stack Portfolio & API",
      tech: "Next.js + Tailwind CSS",
      status: "Live on Vercel"
    }
  ];

  return NextResponse.json(myProjects);
}
