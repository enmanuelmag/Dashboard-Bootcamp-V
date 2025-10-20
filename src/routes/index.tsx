import { createFileRoute } from '@tanstack/react-router';
import type { CandidateType } from '@/types/candidate';
import Candidate from '@/components/candidate';

export const Route = createFileRoute('/')({
  component: App,
});

const data: Array<CandidateType> = [
  {
    name: 'John Doe',
    age: 30,
    experience: 5,
    skills: ['JavaScript', 'React', 'Node.js'],
    status: 'Pending',
    working: true,
  },
  {
    name: 'Jane Smith',
    age: 25,
    experience: 3,
    skills: ['Python', 'Django', 'Flask'],
    status: 'Reviewing',
    working: false,
  },
];

function App() {
  return (
    <div className="text-center">
      <section>
        {data.map((candidate, index) => (
          <Candidate key={index} data={candidate} />
        ))}
      </section>
    </div>
  );
}
