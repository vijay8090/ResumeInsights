import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

interface SkillsRadarProps {
  requiredSkills: Array<{ name: string; score: number }>;
  candidateSkills: Array<{ name: string; score: number }>;
}

export function SkillsRadar({ requiredSkills, candidateSkills }: SkillsRadarProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Destroy existing chart
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // Ensure both arrays have the same skills in the same order
    const skillNames = requiredSkills.map(skill => skill.name);
    const requiredData = requiredSkills.map(skill => skill.score);
    const candidateData = skillNames.map(name => {
      const candidateSkill = candidateSkills.find(skill => skill.name === name);
      return candidateSkill ? candidateSkill.score : 0;
    });

    chartInstance.current = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: skillNames,
        datasets: [
          {
            label: 'Required',
            data: requiredData,
            borderColor: 'rgb(229, 231, 235)',
            backgroundColor: 'rgba(229, 231, 235, 0.2)',
            borderWidth: 2,
          },
          {
            label: 'Candidate',
            data: candidateData,
            borderColor: 'hsl(203.8863, 88.2845%, 53.1373%)',
            backgroundColor: 'hsla(203.8863, 88.2845%, 53.1373%, 0.2)',
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 20,
            },
          },
        },
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [requiredSkills, candidateSkills]);

  return (
    <div className="relative h-64">
      <canvas ref={chartRef} />
    </div>
  );
}
