import React, { useEffect } from "react";
import "prismjs/themes/prism-tomorrow.css";
import prism from "prismjs";
import { useState } from "react";
import Editor from "react-simple-code-editor";

const App = () => {
  const [code, setCode] = useState('console.log("hello world")');
  useEffect(() => {
    prism.highlightAll();
  }, []);

  return (
    <main className="h-screen w-full flex gap-2 p-3 bg-gray-700 text-white">
      <div className="relative left w-1/2 h-full bg-black rounded p-2">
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
        <div className=" absolute bottom-0 right-2 m-2  active:scale-95 p-2 text-black bg-white rounded">
          <button
            onClick={() => {
              console.log(code);
            }}
            className="cursor-pointer"
          >
            Review Code
          </button>
        </div>
      </div>

      <div className="right w-1/2 h-full p-2 bg-gray-900 rounded"></div>
    </main>
  );
};

export default App;
