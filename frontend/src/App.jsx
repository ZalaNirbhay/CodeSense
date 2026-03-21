import React, { useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import prism from "prismjs";
import { useState } from "react";
import Editor from "react-simple-code-editor";
import axios from "axios";
import Markdown from "react-markdown";

const App = () => {
  const [code, setCode] = useState('console.log("Just paste your code here and click the button to get feedback!");');

  const [responseData, setResponseData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    prism.highlightAll();
  }, []);

  const getResponse = async () => {
    console.log("button pressed");
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:3000/ai/get-response",
        { prompt: code },
      );

      console.log("api response", response);
      setResponseData(response.data);
    } catch (err) {
      console.error("api call failed", err);
      setResponseData(null);
      setError(err?.response?.data?.message || err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="h-screen w-full flex gap-2 p-3 bg-black text-white">
      <div className="relative left w-1/2 h-full bg-black rounded p-2 border border-gray-700">
        <div className="code h-full">
          <Editor
            value={code}
            onValueChange={(code) => setCode(code)}
            highlight={(code) =>
              prism.highlight(code, prism.languages.javascript, "javascript")
            }
            padding={10}
            className="editor h-full overflow-auto"
            style={{
              fontFamily: "sans-serif",
              fontSize: 16,
              // backgroundColor: "f5f5f5f5",
              // border: "1px solid #ddd",
              borderRadius: "5px",
              height: "100%",
              width: "100%",
            }}
          />
        </div>
        <div className=" absolute bottom-0 right-2 m-2  active:scale-95 p-2 text-black  bg-white rounded">
          <button
            type="button"
            onClick={getResponse}
            disabled={loading}
            className="cursor-pointer"
          >
            {loading ? "Reviewing..." : "Review Code"}
          </button>
        </div>
      </div>

      <div className="right w-1/2 h-full p-2 rounded overflow-auto border border-gray-700">
        {error && <p className="text-red-400 whitespace-pre-wrap">{error}</p>}
        {responseData && (
          <pre className="text-sm whitespace-pre-wrap">
            {typeof responseData === "string"
              ?
               <Markdown
               style={{ whiteSpace: "pre-wrap" }}
               >{responseData}</Markdown>
              : JSON.stringify(responseData, null, 2)}
          </pre>
        )}
      </div>
    </main>
  );
};

export default App;
