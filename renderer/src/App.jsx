import { useEffect, useState } from "react";

function App() {
  const [versions, setVersions] = useState(null);

  useEffect(() => {
    if (window.envInfo) {
      setVersions(window.envInfo);
    }
  }, []);

  return (
    <div className="flex min-h-full items-center justify-center">
      <div className="max-w-md rounded-3xl bg-white p-10 shadow-2xl">
        <h1 className="text-3xl font-semibold text-slate-900">Hello, world!</h1>
        <p className="mt-3 text-slate-600">
          NICEEE1 This Electron app now renders through React + Tailwind and
          works on both Apple Silicon and Intel Macs.
        </p>
        {versions && (
          <div className="mt-6 rounded-2xl bg-slate-100 p-4 text-sm font-mono text-slate-700">
            <p>Node: {versions.node}</p>
            <p>Chrome: {versions.chrome}</p>
            <p>Electron: {versions.electron}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
