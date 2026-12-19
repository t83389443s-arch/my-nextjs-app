"use client";
import { useState, useEffect } from "react";

export default function Home() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      });
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <span className="bg-sky-500/20 text-sky-400 px-3 py-1 rounded-full text-xs font-semibold">
          Next.js Full-Stack App
        </span>
        <h1 className="text-3xl font-bold mt-4 mb-2">
          ሰላም፣ እኔ Tamirat Shebu ነኝ
        </h1>
        <p className="text-slate-400 mb-8">
          ይህ ገጽ መረጃውን ከራሱ ከ Next.js Backend API (<code className="text-sky-400">/api/projects</code>) በቀጥታ ያመጣል፦
        </p>

        {loading ? (
          <p className="text-sky-400">ከ Next.js API በማምጣት ላይ...</p>
        ) : (
          <div className="grid gap-4">
            {projects.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex justify-between items-center"
              >
                <div>
                  <h2 className="text-lg font-bold text-white">{item.title}</h2>
                  <p className="text-sm text-slate-400">{item.tech}</p>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-md text-xs font-semibold">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
