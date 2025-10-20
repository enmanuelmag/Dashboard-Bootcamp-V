import type { CandidateType } from '@/types/candidate';

type CandidateProps = {
  data: CandidateType;
};

const Candidate = (props: CandidateProps) => {
  const { name, age, experience, status, skills, working } = props.data;

  return (
    <article>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Experience: {experience} years</p>

      {working && <p className="text-green-500">Currently working</p>}
      {!working && <p className="text-red-500">Not currently working</p>}

      <p>Status: {status}</p>
      <h3>Skills:</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </article>
  );
};

export default Candidate;
