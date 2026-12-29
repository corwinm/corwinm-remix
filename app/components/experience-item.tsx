interface ExperienceItemProps {
  title: string;
  company: string;
  duration: string;
  location: string;
  description: string[];
  projects?: string[];
}

export function ExperienceItem({
  title,
  company,
  duration,
  location,
  description,
  projects,
}: ExperienceItemProps) {
  return (
    <div className="resume-job">
      <div className="job-heading print:flex print:justify-between print:items-start print:mb-1">
        <div>
          <h3 className="print:text-base font-semibold">{title}</h3>
          <p className="print:text-black font-medium print:text-sm">
            {company} • {location}
          </p>
        </div>
        <p className="print:text-gray-500 print:text-sm print:italic">
          {duration}
        </p>
      </div>

      {description.length > 0 && (
        <ul className="print:text-xs print:ml-5 print:space-y-0.5 print:text-gray-700 print:mb-1">
          {description.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}

      {projects && (
        <div className="mt-1">
          <h4 className="font-semibold print:text-gray-800 mb-1 print:text-sm">
            Key Projects:
          </h4>
          <ul className="print:list-disc print:ml-5 print:space-y-0.5 print:text-black print:text-xs">
            {projects.map((project, idx) => (
              <li key={idx}>{project}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
