import { type EmploymentItem } from "@shared/schema";

interface EmploymentTimelineProps {
  employmentHistory: EmploymentItem[];
}

export function EmploymentTimeline({ employmentHistory }: EmploymentTimelineProps) {
  if (!employmentHistory.length) {
    return (
      <div className="text-center py-8 text-gray-500">
        No employment history found in resume
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300"></div>
      
      {/* Timeline items */}
      <div className="space-y-6">
        {employmentHistory.map((job, index) => (
          <div key={index} className="relative flex items-start space-x-6">
            <div className="flex-shrink-0 w-3 h-3 bg-primary rounded-full border-2 border-white shadow-md relative z-10"></div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">{job.title}</h4>
                  <p className="text-sm text-gray-600">{job.company}</p>
                  {job.skills.length > 0 && (
                    <div className="mt-1 flex flex-wrap gap-1">
                      {job.skills.slice(0, 4).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="inline-block text-xs text-gray-500"
                        >
                          {skill}{skillIndex < Math.min(job.skills.length - 1, 3) ? ',' : ''}
                        </span>
                      ))}
                      {job.skills.length > 4 && (
                        <span className="text-xs text-gray-500">
                          +{job.skills.length - 4} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap">
                  {job.startDate} - {job.endDate}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
