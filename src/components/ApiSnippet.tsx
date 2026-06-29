import React, { useState } from 'react';
import { ThemeType } from '../types';
import { Copy, Check, Code2, Terminal } from 'lucide-react';

interface ApiSnippetProps {
  theme: ThemeType;
}

type Lang = 'curl' | 'javascript' | 'python';

export default function ApiSnippet({ theme }: ApiSnippetProps) {
  const [lang, setLang] = useState<Lang>('curl');
  const [copied, setCopied] = useState(false);

  const snippets: Record<Lang, string> = {
    curl: `curl -X POST "https://api.naijadata.com/v1/vtu/data" \\
  -H "Authorization: Bearer nd_live_83k94f..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "network": "MTN",
    "plan_id": "mtn-sme-1gb",
    "phone_number": "08031234567",
    "bypass_validator": false
  }'`,
    javascript: `// Node.js - Fast data reselling automation
const response = await fetch("https://api.naijadata.com/v1/vtu/data", {
  method: "POST",
  headers: {
    "Authorization": "Bearer nd_live_83k94f...",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    network: "MTN",
    plan_id: "mtn-sme-1gb",
    phone_number: "08031234567",
    bypass_validator: false
  })
});

const receipt = await response.json();
console.log(\`Data delivered! Ref: \${receipt.transaction_id}\`);`,
    python: `# Python - Bulk Reselling Script
import requests

payload = {
    "network": "MTN",
    "plan_id": "mtn-sme-1gb",
    "phone_number": "08031234567",
    "bypass_validator": False
}

headers = {
    "Authorization": "Bearer nd_live_83k94f...",
    "Content-Type": "application/json"
}

r = requests.post("https://api.naijadata.com/v1/vtu/data", json=payload, headers=headers)
print("Response:", r.json())`
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[lang]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getContainerClass = () => {
    switch (theme) {
      case 'neobrutalist':
        return 'bg-black text-white p-5 md:p-6 rounded-none border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-mono';
      case 'vibrant':
        return 'bg-slate-900 text-slate-100 p-5 md:p-6 rounded-2xl shadow-xl border border-slate-800';
      default: // fintech
        return 'bg-slate-950 text-slate-100 p-5 md:p-6 rounded-xl shadow-md border border-slate-800/50';
    }
  };

  const getHeaderClass = () => {
    switch (theme) {
      case 'neobrutalist':
        return 'flex justify-between items-center pb-4 border-b-2 border-slate-800 mb-4 font-mono';
      default:
        return 'flex justify-between items-center pb-4 border-b border-slate-800 mb-4';
    }
  };

  const getTabButtonClass = (target: Lang) => {
    const isSelected = lang === target;
    switch (theme) {
      case 'neobrutalist':
        return `font-mono text-xs font-black py-1 px-3 border-2 border-black uppercase transition-all ${
          isSelected ? 'bg-yellow-300 text-black' : 'bg-slate-800 text-white hover:bg-slate-700'
        }`;
      case 'vibrant':
        return `text-xs font-semibold py-1 px-3 rounded-lg transition-all ${
          isSelected ? 'bg-amber-500 text-white font-bold' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
        }`;
      default: // fintech
        return `text-xs font-medium py-1 px-3 rounded-md transition-all ${
          isSelected ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
        }`;
    }
  };

  return (
    <div className={getContainerClass()}>
      <div className={getHeaderClass()}>
        <div className="flex items-center gap-2">
          {theme === 'neobrutalist' ? <Terminal className="w-5 h-5 text-yellow-300 shrink-0" /> : <Code2 className="w-5 h-5 text-emerald-400 shrink-0" />}
          <span className={`text-xs font-bold uppercase tracking-wider ${theme === 'neobrutalist' ? 'text-white' : 'text-slate-200'}`}>
            Developer API Snippet
          </span>
        </div>

        {/* Copy button */}
        <button
          id="copy-api-snippet"
          onClick={handleCopy}
          className={`p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs`}
          title="Copy snippet"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              <span className="text-[10px] text-green-400 font-bold uppercase">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="text-[10px] uppercase font-semibold">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1 scrollbar-none">
        {(['curl', 'javascript', 'python'] as Lang[]).map((language) => (
          <button
            key={language}
            id={`api-lang-${language}`}
            onClick={() => setLang(language)}
            className={getTabButtonClass(language)}
          >
            {language === 'curl' ? 'cURL' : language === 'javascript' ? 'JavaScript' : 'Python'}
          </button>
        ))}
      </div>

      {/* Code Area */}
      <div className="relative">
        <pre className={`text-xs md:text-sm font-mono overflow-x-auto p-4 rounded-lg leading-relaxed ${
          theme === 'neobrutalist' ? 'bg-slate-950 border-2 border-slate-800 text-amber-200' : 'bg-slate-950/60 text-slate-300'
        }`}>
          <code>{snippets[lang]}</code>
        </pre>
      </div>

      {/* API Endpoint explanation */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-500 gap-2">
        <span>Endpoint: <strong className="text-slate-400 font-mono">POST /v1/vtu/data</strong></span>
        <span>Secure, low-latency, and 100% automated credit logs.</span>
      </div>
    </div>
  );
}
