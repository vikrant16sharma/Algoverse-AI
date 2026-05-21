import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ProblemCard from "../components/ProblemCard";
import problems from "../data/problems";

function Home() {

  const [searchTerm, setSearchTerm] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

//   const problems = [
//     {
//       id: 1,
//       title: "Two Sum",
//       difficulty: "Easy",
//       topic: "Arrays"
//     },
//     {
//       id: 2,
//       title: "Binary Search",
//       difficulty: "Medium",
//       topic: "Searching"
//     },
//     {
//       id: 3,
//       title: "Trapping Rain Water",
//       difficulty: "Hard",
//       topic: "Stack"
//     }
//   ];

  const filteredProblems = problems.filter((problem) => {

    const matchesSearch =
      problem.title.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDifficulty =
      difficultyFilter === "All" ||
      problem.difficulty === difficultyFilter;

    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="main-layout">

      <Sidebar />

      <div className="problems-section">

        <div className="filters">

          <input
            type="text"
            placeholder="Search problems..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            <option>All</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

        </div>

        <h1>Problems</h1>

        {
          filteredProblems.map((problem) => (
            <ProblemCard
              key={problem.id}
              id={problem.id}
              title={problem.title}
              difficulty={problem.difficulty}
              topic={problem.topic}
            />
          ))
        }

      </div>

    </div>
  );
}

export default Home;