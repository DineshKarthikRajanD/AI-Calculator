import React, { useState } from "react";
import { explainExpression } from "./lib/ai";

const App = () => {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");
  const [aiMsg, setAiMsg] = useState("Type an expression and press =");
  const [aiSteps, setAiSteps] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClick = (value) => {
    setExpr((prev) => prev + value);
  };

  const handleReset = () => {
    setExpr("");
    setResult("");
    setAiMsg("Type an expression and press =");
  };

  const handleBackspace = () => {
    setExpr((prev) => prev.slice(0, -1));
  };

  const handleEquals = () => {
    try {
      const value = eval(expr);
      setResult(value.toString());
      setAiMsg("Now press Ask AI to see steps!");
    } catch (err) {
      setResult("Error:", err);
    }
  };

  const handleAskAI = async () => {
    setLoading(true);
    const text = await explainExpression(expr, result);
    const steps = text.split("\n").filter((line) => line.trim() !== "");
    setAiSteps(steps);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-700 to-indigo-900">
      <div className="max-w-6xl px-6 py-10 mx-auto">
        <div className="flex mb-8 items-center justify-between">
          <h1 className="text-white text-lg font-semibold">AI Calculator</h1>
          <span className="text-white/50 text-sm">by Dinesh Karthik</span>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-xl">
            <div className="mb-4">
              <div className="text-white/60 text-xs uppercase">Expression</div>
              <div className="text-white text-lg min-h-[40px]">
                {expr || "0"}
              </div>
              <div className="h-px bg-white/10 my-3"></div>
              <div className="text-white/60 text-xs uppercase">Result</div>
              <div className="text-white text-lg min-h-[40px]">
                {result || "0"}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-3">
              <button className="btn danger" onClick={handleReset}>
                C
              </button>
              <button className="btn" onClick={handleBackspace}>
                B
              </button>
              <button className="btn" onClick={() => handleClick("%")}>
                %
              </button>
              <button className="btn" onClick={() => handleClick("/")}>
                ÷
              </button>

              <button className="btn" onClick={() => handleClick("7")}>
                7
              </button>
              <button className="btn" onClick={() => handleClick("8")}>
                8
              </button>
              <button className="btn" onClick={() => handleClick("9")}>
                9
              </button>
              <button className="btn" onClick={() => handleClick("*")}>
                x
              </button>

              <button className="btn" onClick={() => handleClick("4")}>
                4
              </button>
              <button className="btn" onClick={() => handleClick("5")}>
                5
              </button>
              <button className="btn" onClick={() => handleClick("6")}>
                6
              </button>
              <button className="btn" onClick={() => handleClick("-")}>
                -
              </button>

              <button className="btn" onClick={() => handleClick("1")}>
                1
              </button>
              <button className="btn" onClick={() => handleClick("2")}>
                2
              </button>
              <button className="btn" onClick={() => handleClick("3")}>
                3
              </button>
              <button className="btn" onClick={() => handleClick("+")}>
                +
              </button>

              <button
                className="btn col-span-2"
                onClick={() => handleClick("0")}
              >
                0
              </button>
              <button className="btn" onClick={() => handleClick(".")}>
                .
              </button>
              <button className="btn" onClick={handleEquals}>
                =
              </button>
            </div>
          </div>

          <div className="bg-white/10 p-6 rounded-3xl shadow-xl relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white font-semibold">AI Explain</h2>
              <button
                className="btn ai"
                disabled={loading}
                onClick={handleAskAI}
              >
                {loading ? "Thinking..." : "Ask AI"}
              </button>
            </div>

            <ul className="text-white/90 text-sm min-h-[180px] list-disc pl-5">
              {aiSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>

            <div className="text-white/40 text-center w-full text-sm absolute bottom-5 left-1/2 -translate-x-1/2">
              Privacy: We only send the final expression and result when you
              click "Ask AI"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
