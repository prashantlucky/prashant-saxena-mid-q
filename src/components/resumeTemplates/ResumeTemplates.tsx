import React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Globe,
  Calendar,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Code2,
  Layers,
  GraduationCap
} from 'lucide-react';
import { ResumeData, ResumeTemplateId } from '../../types';

interface TemplateProps {
  resume: ResumeData;
  accentColor?: string; // e.g. '#0f172a', '#1e3a8a', '#047857', '#b45309', '#be123c'
  fontFamily?: 'sans' | 'serif' | 'mono';
  fontSize?: 'compact' | 'standard' | 'spacious';
}

/**
 * 1. Modern Tech Template (Silicon Valley / Developer Pro)
 */
export const ModernTechTemplate: React.FC<TemplateProps> = ({
  resume,
  accentColor = '#1e3a8a',
  fontFamily = 'sans',
  fontSize = 'standard',
}) => {
  const p = resume.personalInfo;
  const fontClass =
    fontFamily === 'serif'
      ? 'font-serif'
      : fontFamily === 'mono'
      ? 'font-mono'
      : 'font-sans';

  const textSize =
    fontSize === 'compact'
      ? 'text-[11px] leading-relaxed'
      : fontSize === 'spacious'
      ? 'text-[13px] leading-relaxed'
      : 'text-xs leading-relaxed';

  return (
    <div
      className={`bg-white text-slate-900 ${fontClass} ${textSize} p-8 shadow-sm print:p-0 print:shadow-none min-h-[1050px] flex flex-col justify-between`}
      style={{ minHeight: '297mm' }}
    >
      <div className="space-y-6">
        {/* Header */}
        <div
          className="p-6 rounded-2xl text-white space-y-3"
          style={{ backgroundColor: accentColor }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                {p.fullName || 'Your Full Name'}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-amber-300 tracking-wide mt-0.5">
                {p.title || 'Professional Title'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full font-bold">
                Verified Candidate Profile
              </span>
            </div>
          </div>

          {/* Contact Details Bar */}
          <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-[11px] text-slate-100 pt-2 border-t border-white/20">
            {p.email && (
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-amber-300" /> {p.email}
              </span>
            )}
            {p.phone && (
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-amber-300" /> {p.phone}
              </span>
            )}
            {p.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-300" /> {p.location}
              </span>
            )}
            {p.linkedin && (
              <span className="flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-amber-300" /> {p.linkedin.replace(/^https?:\/\//, '')}
              </span>
            )}
            {p.github && (
              <span className="flex items-center gap-1">
                <Github className="w-3.5 h-3.5 text-amber-300" /> {p.github.replace(/^https?:\/\//, '')}
              </span>
            )}
            {p.website && (
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-amber-300" /> {p.website.replace(/^https?:\/\//, '')}
              </span>
            )}
          </div>
        </div>

        {/* Executive Summary */}
        {p.summary && (
          <div className="space-y-1.5">
            <h2
              className="text-xs font-black uppercase tracking-wider flex items-center gap-2 pb-1 border-b"
              style={{ color: accentColor, borderColor: `${accentColor}33` }}
            >
              <Briefcase className="w-4 h-4" /> Professional Summary
            </h2>
            <p className="text-slate-700 font-normal leading-relaxed">{p.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {resume.experiences.length > 0 && (
          <div className="space-y-3">
            <h2
              className="text-xs font-black uppercase tracking-wider flex items-center gap-2 pb-1 border-b"
              style={{ color: accentColor, borderColor: `${accentColor}33` }}
            >
              <Briefcase className="w-4 h-4" /> Work Experience
            </h2>

            <div className="space-y-3.5">
              {resume.experiences.map((exp) => (
                <div key={exp.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <div className="font-bold text-slate-900 text-[13px]">
                      {exp.role} <span className="font-medium text-slate-600">at {exp.company}</span>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-500">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate} • {exp.location}
                    </div>
                  </div>

                  <ul className="list-disc list-outside pl-4 space-y-1 text-slate-700">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Technical & Core Skills */}
        {resume.skills.length > 0 && (
          <div className="space-y-2">
            <h2
              className="text-xs font-black uppercase tracking-wider flex items-center gap-2 pb-1 border-b"
              style={{ color: accentColor, borderColor: `${accentColor}33` }}
            >
              <Code2 className="w-4 h-4" /> Skills & Technical Proficiencies
            </h2>

            <div className="space-y-1.5">
              {resume.skills.map((cat, idx) => (
                <div key={idx} className="flex flex-wrap items-baseline gap-1.5">
                  <span className="font-bold text-slate-800 text-[11px] min-w-[130px]">
                    {cat.category}:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {cat.skills.map((s, sIdx) => (
                      <span
                        key={sIdx}
                        className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md text-[10px] font-semibold border border-slate-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resume.education.length > 0 && (
          <div className="space-y-2.5">
            <h2
              className="text-xs font-black uppercase tracking-wider flex items-center gap-2 pb-1 border-b"
              style={{ color: accentColor, borderColor: `${accentColor}33` }}
            >
              <GraduationCap className="w-4 h-4" /> Education & Academic Credentials
            </h2>

            <div className="space-y-2">
              {resume.education.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between items-start gap-1">
                  <div>
                    <div className="font-bold text-slate-900">{edu.degree}</div>
                    <div className="text-slate-600 text-[11px]">
                      {edu.institution}, {edu.location}
                    </div>
                    {edu.details && (
                      <div className="text-slate-500 text-[10px] italic">{edu.details}</div>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-slate-700 text-[11px]">
                      {edu.startYear} – {edu.endYear}
                    </span>
                    {edu.scoreOrGpa && (
                      <div className="text-[10px] font-bold text-emerald-700">
                        {edu.scoreOrGpa}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {resume.projects.length > 0 && (
          <div className="space-y-2.5">
            <h2
              className="text-xs font-black uppercase tracking-wider flex items-center gap-2 pb-1 border-b"
              style={{ color: accentColor, borderColor: `${accentColor}33` }}
            >
              <Layers className="w-4 h-4" /> Key Projects
            </h2>

            <div className="space-y-2">
              {resume.projects.map((proj) => (
                <div key={proj.id} className="space-y-0.5">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>{proj.title} {proj.subtitle && <span className="font-normal text-slate-500">— {proj.subtitle}</span>}</span>
                    {proj.date && <span className="text-[10px] text-slate-500 font-normal">{proj.date}</span>}
                  </div>
                  <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-700">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Achievements in 2-Col */}
        {(resume.certifications.length > 0 || resume.achievements.length > 0) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            {resume.certifications.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[11px] font-black uppercase tracking-wider text-slate-800 border-b pb-1">
                  Certifications
                </h3>
                <ul className="space-y-1 text-slate-700">
                  {resume.certifications.map((c) => (
                    <li key={c.id} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>{c.title}</strong> — {c.issuer} ({c.year})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {resume.achievements.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[11px] font-black uppercase tracking-wider text-slate-800 border-b pb-1">
                  Key Achievements
                </h3>
                <ul className="space-y-1 text-slate-700">
                  {resume.achievements.map((a, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="pt-6 border-t border-slate-200 text-[10px] text-slate-400 flex items-center justify-between">
        <span>Curriculum Vitae • {p.fullName}</span>
        <span>Generated via Careermid Resume Studio</span>
      </div>
    </div>
  );
};

/**
 * 2. Harvard / Stanford ATS Classic (100% Machine-Readable & High-Contrast)
 */
export const AtsClassicTemplate: React.FC<TemplateProps> = ({
  resume,
  fontFamily = 'serif',
  fontSize = 'standard',
}) => {
  const p = resume.personalInfo;
  const fontClass =
    fontFamily === 'sans'
      ? 'font-sans'
      : fontFamily === 'mono'
      ? 'font-mono'
      : 'font-serif';

  const textSize =
    fontSize === 'compact'
      ? 'text-[11px] leading-normal'
      : fontSize === 'spacious'
      ? 'text-[13px] leading-relaxed'
      : 'text-xs leading-relaxed';

  return (
    <div
      className={`bg-white text-black ${fontClass} ${textSize} p-8 shadow-sm print:p-0 print:shadow-none min-h-[1050px] flex flex-col justify-between`}
      style={{ minHeight: '297mm' }}
    >
      <div className="space-y-4">
        {/* Centered Classic Header */}
        <div className="text-center space-y-1 pb-3 border-b-2 border-black">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase">
            {p.fullName || 'Candidate Name'}
          </h1>
          <div className="text-xs font-semibold text-slate-800 tracking-wider">
            {p.title || 'Professional Title'}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-800 pt-1">
            {p.location && <span>{p.location}</span>}
            {p.phone && <span>• {p.phone}</span>}
            {p.email && <span>• {p.email}</span>}
            {p.linkedin && <span>• {p.linkedin.replace(/^https?:\/\//, '')}</span>}
            {p.github && <span>• {p.github.replace(/^https?:\/\//, '')}</span>}
          </div>
        </div>

        {/* Summary */}
        {p.summary && (
          <div className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
              Professional Summary
            </h2>
            <p className="text-slate-900 leading-relaxed text-justify">{p.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {resume.experiences.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
              Work Experience
            </h2>

            <div className="space-y-3">
              {resume.experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span>
                      {exp.company} <span className="font-normal italic">— {exp.role}</span>
                    </span>
                    <span className="text-[11px]">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate} | {exp.location}
                    </span>
                  </div>

                  <ul className="list-disc list-outside pl-5 space-y-0.5 text-slate-900">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resume.education.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
              Education
            </h2>

            <div className="space-y-2">
              {resume.education.map((edu) => (
                <div key={edu.id} className="space-y-0.5">
                  <div className="flex justify-between items-baseline font-bold">
                    <span>{edu.institution}, {edu.location}</span>
                    <span className="text-[11px] font-normal">{edu.startYear} – {edu.endYear}</span>
                  </div>
                  <div className="flex justify-between items-baseline text-slate-800 text-[11px]">
                    <span className="italic">{edu.degree}</span>
                    {edu.scoreOrGpa && <span className="font-semibold">{edu.scoreOrGpa}</span>}
                  </div>
                  {edu.details && (
                    <div className="text-[10px] text-slate-700">{edu.details}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {resume.skills.length > 0 && (
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
              Skills & Competencies
            </h2>

            <div className="space-y-1">
              {resume.skills.map((cat, i) => (
                <div key={i} className="text-slate-900">
                  <strong>{cat.category}:</strong> {cat.skills.join(', ')}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {resume.projects.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
              Projects
            </h2>

            <div className="space-y-2">
              {resume.projects.map((proj) => (
                <div key={proj.id} className="space-y-0.5">
                  <div className="flex justify-between items-baseline font-bold">
                    <span>{proj.title} {proj.subtitle && <span className="font-normal italic">({proj.subtitle})</span>}</span>
                    {proj.date && <span className="text-[11px] font-normal">{proj.date}</span>}
                  </div>
                  <ul className="list-disc list-outside pl-5 space-y-0.5 text-slate-900">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Awards */}
        {(resume.certifications.length > 0 || resume.achievements.length > 0) && (
          <div className="space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black pb-0.5">
              Certifications & Honors
            </h2>

            <ul className="list-disc list-outside pl-5 space-y-0.5 text-slate-900">
              {resume.certifications.map((c) => (
                <li key={c.id}>
                  <strong>{c.title}</strong> — {c.issuer} ({c.year})
                </li>
              ))}
              {resume.achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pt-4 text-center text-[10px] text-slate-500">
        References and verification documents available upon request.
      </div>
    </div>
  );
};

/**
 * 3. Executive Corporate Template (Two-Column Sidebar Layout)
 */
export const ExecutiveCorporateTemplate: React.FC<TemplateProps> = ({
  resume,
  accentColor = '#0f172a',
  fontFamily = 'sans',
  fontSize = 'standard',
}) => {
  const p = resume.personalInfo;
  const fontClass =
    fontFamily === 'serif'
      ? 'font-serif'
      : fontFamily === 'mono'
      ? 'font-mono'
      : 'font-sans';

  return (
    <div
      className={`bg-white text-slate-900 ${fontClass} shadow-sm print:p-0 print:shadow-none min-h-[1050px] grid grid-cols-12`}
      style={{ minHeight: '297mm' }}
    >
      {/* Left Sidebar (4 Cols) */}
      <div
        className="col-span-4 p-6 text-white space-y-5 flex flex-col justify-between"
        style={{ backgroundColor: accentColor }}
      >
        <div className="space-y-5">
          {/* Avatar / Initials Stamp */}
          <div className="space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-2xl font-black text-amber-300 shadow-inner">
              {p.fullName ? p.fullName.charAt(0).toUpperCase() : 'C'}
            </div>
            <h1 className="text-xl font-black leading-tight text-white">
              {p.fullName || 'Candidate Name'}
            </h1>
            <p className="text-xs text-amber-300 font-bold tracking-wide">
              {p.title || 'Professional Title'}
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-2 pt-2 border-t border-white/20 text-[11px]">
            <div className="text-[10px] font-black uppercase tracking-wider text-slate-300">
              Contact Info
            </div>
            {p.email && (
              <div className="flex items-center gap-1.5 break-all">
                <Mail className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{p.email}</span>
              </div>
            )}
            {p.phone && (
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{p.phone}</span>
              </div>
            )}
            {p.location && (
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{p.location}</span>
              </div>
            )}
            {p.linkedin && (
              <div className="flex items-center gap-1.5 break-all">
                <Linkedin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{p.linkedin.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
          </div>

          {/* Skills Breakdown */}
          {resume.skills.length > 0 && (
            <div className="space-y-2.5 pt-2 border-t border-white/20 text-[11px]">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-300">
                Core Competencies
              </div>
              <div className="space-y-2">
                {resume.skills.map((cat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="text-[10px] font-bold text-amber-200">{cat.category}</div>
                    <div className="flex flex-wrap gap-1">
                      {cat.skills.map((s, si) => (
                        <span
                          key={si}
                          className="bg-white/10 text-white text-[10px] px-2 py-0.5 rounded border border-white/10"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education in Sidebar */}
          {resume.education.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/20 text-[11px]">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-300">
                Education
              </div>
              {resume.education.map((edu) => (
                <div key={edu.id} className="space-y-0.5">
                  <div className="font-bold text-white text-xs">{edu.degree}</div>
                  <div className="text-slate-300 text-[10px]">{edu.institution}</div>
                  <div className="text-amber-300 text-[10px]">{edu.startYear} – {edu.endYear} | {edu.scoreOrGpa}</div>
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {resume.languages.length > 0 && (
            <div className="space-y-1 pt-2 border-t border-white/20 text-[11px]">
              <div className="text-[10px] font-black uppercase tracking-wider text-slate-300">
                Languages
              </div>
              <div className="text-slate-200">{resume.languages.join(', ')}</div>
            </div>
          )}
        </div>

        <div className="text-[9px] text-slate-400 pt-4">
          Confidential Executive CV
        </div>
      </div>

      {/* Right Content Area (8 Cols) */}
      <div className="col-span-8 p-7 space-y-5 text-xs">
        {/* Executive Summary */}
        {p.summary && (
          <div className="space-y-1.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1">
              Executive Profile
            </h2>
            <p className="text-slate-700 leading-relaxed">{p.summary}</p>
          </div>
        )}

        {/* Work Experience */}
        {resume.experiences.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1">
              Professional Experience
            </h2>

            <div className="space-y-3.5">
              {resume.experiences.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex justify-between items-baseline">
                    <span className="font-black text-slate-900 text-sm">{exp.role}</span>
                    <span className="text-[11px] font-bold text-slate-500">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-[11px] font-bold text-blue-900">{exp.company} • {exp.location}</div>
                  <ul className="list-disc list-outside pl-4 space-y-1 text-slate-700">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key Projects */}
        {resume.projects.length > 0 && (
          <div className="space-y-2.5">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1">
              Key Strategic Projects
            </h2>

            <div className="space-y-2">
              {resume.projects.map((proj) => (
                <div key={proj.id} className="space-y-0.5">
                  <div className="font-bold text-slate-900">{proj.title}</div>
                  <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-700">
                    {proj.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications & Honors */}
        {(resume.certifications.length > 0 || resume.achievements.length > 0) && (
          <div className="space-y-2">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b-2 border-slate-900 pb-1">
              Certifications & Major Honors
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-1 text-slate-700">
              {resume.certifications.map((c) => (
                <li key={c.id}>
                  <strong>{c.title}</strong> — {c.issuer} ({c.year})
                </li>
              ))}
              {resume.achievements.map((a, i) => (
                <li key={i}>{a}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 4. Minimalist Nordic Template
 */
export const MinimalistNordicTemplate: React.FC<TemplateProps> = ({
  resume,
  accentColor = '#334155',
  fontFamily = 'sans',
}) => {
  const p = resume.personalInfo;
  return (
    <div
      className={`bg-white text-slate-800 p-8 shadow-sm min-h-[1050px] space-y-6 text-xs`}
      style={{ minHeight: '297mm' }}
    >
      {/* Subtle Header */}
      <div className="space-y-2 pb-4 border-b border-slate-200">
        <h1 className="text-3xl font-extralight tracking-tight text-slate-900">
          {p.fullName || 'Candidate Name'}
        </h1>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">
          {p.title || 'Professional Title'}
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500 pt-1">
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
          {p.linkedin && <span>{p.linkedin}</span>}
        </div>
      </div>

      {p.summary && (
        <div className="space-y-1">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">About</h3>
          <p className="text-slate-600 leading-relaxed">{p.summary}</p>
        </div>
      )}

      {/* Experience */}
      {resume.experiences.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Experience</h3>
          <div className="space-y-3">
            {resume.experiences.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline font-medium text-slate-900">
                  <span>{exp.role}, {exp.company}</span>
                  <span className="text-[11px] text-slate-400">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <ul className="list-disc list-outside pl-4 space-y-0.5 text-slate-600">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education & Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
        {resume.education.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Education</h3>
            {resume.education.map((edu) => (
              <div key={edu.id}>
                <div className="font-medium text-slate-900">{edu.degree}</div>
                <div className="text-[11px] text-slate-500">{edu.institution} • {edu.endYear}</div>
                {edu.scoreOrGpa && <div className="text-[10px] text-slate-600">{edu.scoreOrGpa}</div>}
              </div>
            ))}
          </div>
        )}

        {resume.skills.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Skills</h3>
            {resume.skills.map((cat, i) => (
              <div key={i} className="text-slate-700 text-[11px]">
                <strong className="text-slate-900">{cat.category}:</strong> {cat.skills.join(', ')}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 5. Govt & Academic Standard (Tabulated Qualifications & Official Structure)
 */
export const GovtAcademicTemplate: React.FC<TemplateProps> = ({
  resume,
  fontFamily = 'serif',
}) => {
  const p = resume.personalInfo;

  return (
    <div
      className={`bg-white text-slate-950 ${fontFamily === 'sans' ? 'font-sans' : 'font-serif'} text-xs p-8 shadow-sm min-h-[1050px] space-y-4`}
      style={{ minHeight: '297mm' }}
    >
      <div className="text-center border-b-2 border-slate-900 pb-2 space-y-1">
        <h1 className="text-2xl font-bold uppercase tracking-wide">{p.fullName || 'Candidate Full Name'}</h1>
        <div className="text-xs font-semibold text-slate-700">{p.title || 'Govt / PSU Job Aspirant'}</div>
        <div className="text-[11px] text-slate-600">
          Permanent Address: {p.location || 'India'} | Mobile: {p.phone} | Email: {p.email}
        </div>
      </div>

      {p.summary && (
        <div className="space-y-1">
          <h2 className="text-[11px] font-bold uppercase bg-slate-100 p-1 border-l-4 border-slate-900">
            1. CAREER OBJECTIVE & SUMMARY
          </h2>
          <p className="text-slate-800 text-justify leading-relaxed px-1">{p.summary}</p>
        </div>
      )}

      {/* Tabulated Academic Qualifications (Crucial for Indian Govt Job Portals) */}
      {resume.education.length > 0 && (
        <div className="space-y-1">
          <h2 className="text-[11px] font-bold uppercase bg-slate-100 p-1 border-l-4 border-slate-900">
            2. ACADEMIC & PROFESSIONAL QUALIFICATIONS
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-[11px] border border-slate-400 text-left border-collapse">
              <thead className="bg-slate-200 font-bold border-b border-slate-400">
                <tr>
                  <th className="p-1.5 border border-slate-400">Examination / Degree</th>
                  <th className="p-1.5 border border-slate-400">Board / University</th>
                  <th className="p-1.5 border border-slate-400">Passing Year</th>
                  <th className="p-1.5 border border-slate-400">Division / % / CGPA</th>
                </tr>
              </thead>
              <tbody>
                {resume.education.map((edu) => (
                  <tr key={edu.id} className="border-b border-slate-300">
                    <td className="p-1.5 border border-slate-300 font-medium">{edu.degree}</td>
                    <td className="p-1.5 border border-slate-300">{edu.institution}</td>
                    <td className="p-1.5 border border-slate-300 text-center">{edu.endYear}</td>
                    <td className="p-1.5 border border-slate-300 font-semibold text-center">{edu.scoreOrGpa || 'Pass'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Experience & Employment Record */}
      {resume.experiences.length > 0 && (
        <div className="space-y-1.5">
          <h2 className="text-[11px] font-bold uppercase bg-slate-100 p-1 border-l-4 border-slate-900">
            3. WORK EXPERIENCE & POSTING RECORD
          </h2>

          <div className="space-y-2">
            {resume.experiences.map((exp) => (
              <div key={exp.id} className="border border-slate-200 p-2 rounded">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>Designation: {exp.role}</span>
                  <span>Period: {exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <div className="text-[11px] text-slate-700">Organization: {exp.company}, {exp.location}</div>
                <ul className="list-disc list-outside pl-4 pt-1 space-y-0.5 text-slate-800">
                  {exp.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Skills & Certifications */}
      {resume.skills.length > 0 && (
        <div className="space-y-1">
          <h2 className="text-[11px] font-bold uppercase bg-slate-100 p-1 border-l-4 border-slate-900">
            4. TECHNICAL & COMPUTER PROFICIENCIES
          </h2>
          <div className="p-1 space-y-1">
            {resume.skills.map((cat, i) => (
              <div key={i}>
                <strong>{cat.category}:</strong> {cat.skills.join(', ')}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications & Declarations */}
      <div className="space-y-1">
        <h2 className="text-[11px] font-bold uppercase bg-slate-100 p-1 border-l-4 border-slate-900">
          5. CERTIFICATIONS & HONORS
        </h2>
        <ul className="list-disc list-outside pl-5 space-y-0.5 text-slate-800">
          {resume.certifications.map((c) => (
            <li key={c.id}>
              {c.title} — {c.issuer} ({c.year})
            </li>
          ))}
          {resume.achievements.map((a, i) => (
            <li key={i}>{a}</li>
          ))}
        </ul>
      </div>

      <div className="pt-6 text-slate-800 text-[11px] space-y-2">
        <p className="italic">
          <strong>Declaration:</strong> I hereby solemnly declare that all the information furnished above is true, complete and correct to the best of my knowledge and belief.
        </p>
        <div className="flex justify-between items-end pt-4">
          <div>Date: {new Date().toLocaleDateString('en-IN')}</div>
          <div className="text-right font-bold">Signature of Candidate</div>
        </div>
      </div>
    </div>
  );
};

/**
 * 6. Compact One-Page Template (High-Density for Modern Hiring)
 */
export const CompactOnePageTemplate: React.FC<TemplateProps> = ({
  resume,
  accentColor = '#0f172a',
}) => {
  const p = resume.personalInfo;

  return (
    <div
      className="bg-white text-slate-900 font-sans text-[11px] p-6 shadow-sm min-h-[1050px] space-y-3 leading-tight"
      style={{ minHeight: '297mm' }}
    >
      {/* Top Banner */}
      <div className="flex justify-between items-center pb-2 border-b-2 border-slate-900">
        <div>
          <h1 className="text-xl font-black">{p.fullName || 'Candidate Name'}</h1>
          <div className="text-xs font-bold text-blue-900">{p.title || 'Professional Title'}</div>
        </div>
        <div className="text-right text-[10px] text-slate-600 space-y-0.5">
          <div>{p.email} | {p.phone}</div>
          <div>{p.location} | {p.linkedin}</div>
        </div>
      </div>

      {p.summary && (
        <p className="text-slate-700 text-justify">{p.summary}</p>
      )}

      {/* Experience */}
      {resume.experiences.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-1 py-0.5 border-l-2 border-slate-900">
            Work Experience
          </div>
          {resume.experiences.map((exp) => (
            <div key={exp.id} className="space-y-0.5">
              <div className="flex justify-between font-bold">
                <span>{exp.role} — <span className="font-normal text-slate-600">{exp.company}</span></span>
                <span className="text-[10px] text-slate-500">{exp.startDate}–{exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <ul className="list-disc list-outside pl-4 text-slate-700">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* 2-Column Skills & Education */}
      <div className="grid grid-cols-2 gap-3 pt-1">
        {resume.skills.length > 0 && (
          <div className="space-y-1">
            <div className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-1 py-0.5 border-l-2 border-slate-900">
              Skills
            </div>
            {resume.skills.map((c, i) => (
              <div key={i}>
                <strong>{c.category}:</strong> {c.skills.join(', ')}
              </div>
            ))}
          </div>
        )}

        {resume.education.length > 0 && (
          <div className="space-y-1">
            <div className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-1 py-0.5 border-l-2 border-slate-900">
              Education
            </div>
            {resume.education.map((e) => (
              <div key={e.id}>
                <strong>{e.degree}</strong> ({e.endYear})
                <div className="text-[10px] text-slate-600">{e.institution} • {e.scoreOrGpa}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Projects */}
      {resume.projects.length > 0 && (
        <div className="space-y-1">
          <div className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-1 py-0.5 border-l-2 border-slate-900">
            Selected Projects
          </div>
          {resume.projects.map((pr) => (
            <div key={pr.id}>
              <strong>{pr.title}:</strong> {pr.bullets.join(' ')}
            </div>
          ))}
        </div>
      )}

      {/* Certifications & Honors */}
      {resume.certifications.length > 0 && (
        <div className="space-y-0.5">
          <div className="text-[10px] font-black uppercase tracking-wider bg-slate-100 px-1 py-0.5 border-l-2 border-slate-900">
            Certifications & Honors
          </div>
          <div className="text-slate-700">
            {resume.certifications.map((c) => `${c.title} (${c.issuer})`).join(' • ')}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Master Resume Template Switcher Component
 */
export const ResumeTemplateRenderer: React.FC<{
  templateId: ResumeTemplateId;
  resume: ResumeData;
  accentColor?: string;
  fontFamily?: 'sans' | 'serif' | 'mono';
  fontSize?: 'compact' | 'standard' | 'spacious';
}> = ({
  templateId,
  resume,
  accentColor = '#0f172a',
  fontFamily = 'sans',
  fontSize = 'standard',
}) => {
  switch (templateId) {
    case 'modern-tech':
      return (
        <ModernTechTemplate
          resume={resume}
          accentColor={accentColor}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
    case 'ats-classic':
      return (
        <AtsClassicTemplate
          resume={resume}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
    case 'executive-corporate':
      return (
        <ExecutiveCorporateTemplate
          resume={resume}
          accentColor={accentColor}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
    case 'minimalist-nordic':
      return (
        <MinimalistNordicTemplate
          resume={resume}
          accentColor={accentColor}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
    case 'govt-academic':
      return (
        <GovtAcademicTemplate
          resume={resume}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
    case 'compact-onepage':
      return (
        <CompactOnePageTemplate
          resume={resume}
          accentColor={accentColor}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
    default:
      return (
        <ModernTechTemplate
          resume={resume}
          accentColor={accentColor}
          fontFamily={fontFamily}
          fontSize={fontSize}
        />
      );
  }
};
