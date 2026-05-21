import { useParams } from "react-router-dom";
import { useState, useEffect} from "react";

import Editor from "@monaco-editor/react";
import problems from "../data/problems";

const starterTemplates = {

  javascript:
`function solve() {

}`,

  java:
`public class Main {

    public static void main(String[] args) {

    }
}`,

  python:
`def solve():

    pass`,

  cpp:
`#include <iostream>
using namespace std;

int main() {

    return 0;
}`
};
function ProblemPage() {

  const { id } = useParams();
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(
  starterTemplates[language]
);
const [output, setOutput] = useState("");
useEffect(() => {

  setCode(starterTemplates[language]);

}, [language]);
const runCode = async () => {

  try {

    const response = await fetch(
      "http://localhost:8080/api/code/run",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          code: code,
          language: language,
          testCases: problem.testCases
        })

      }
    );

    const data = await response.json();

    setOutput(data.output);

  }
  catch (error) {

    console.log(error);

    setOutput("Error connecting to backend.");
  }
};
  const problem = problems.find(
    (p) => p.id === Number(id)
  );

  if (!problem) {
    return <h1>Problem Not Found</h1>;
  }

  let difficultyColor = "";

  if (problem.difficulty === "Easy") {
    difficultyColor = "lightgreen";
  }
  else if (problem.difficulty === "Medium") {
    difficultyColor = "orange";
  }
  else {
    difficultyColor = "red";
  }

  return (

    <div className="problem-page">

      <h1>{problem.title}</h1>

      <p style={{ color: difficultyColor }}>
        Difficulty: {problem.difficulty}
      </p>

      <p>
        <strong>Topic:</strong> {problem.topic}
      </p>

      <div className="problem-section">

        <h2>Description</h2>

        <p>{problem.description}</p>

      </div>

      <div className="problem-section">

        <h2>Example</h2>

        <pre>{problem.example}</pre>

      </div>

      <div className="problem-section">

        <h2>Constraints</h2>

        <p>{problem.constraints}</p>

      </div>
      <div className="problem-section">

  <h2>Code Editor</h2>
  <select
  value={language}
  onChange={(e) => setLanguage(e.target.value)}
>

  <option value="javascript">
    JavaScript
  </option>

  <option value="java">
    Java
  </option>

  <option value="python">
    Python
  </option>

  <option value="cpp">
    C++
  </option>

</select>

  <Editor
    height="400px"
    language={language}
    theme="vs-dark"

    value={code}

    onChange={(value) => setCode(value)}
  />

</div>
      <button className="hint-button">
        Get AI Hint
      </button>
      <button
  className="run-button"
  onClick={runCode}
>
  Run Code
</button>
<div className="output-section">

  <h2>Output</h2>

  <pre>{output}</pre>

</div>
    </div>
    
  );
}

export default ProblemPage;