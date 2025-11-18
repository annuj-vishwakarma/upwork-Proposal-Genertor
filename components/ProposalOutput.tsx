
import React, { useState, useEffect } from 'react';

interface ProposalOutputProps {
  proposal: string;
  isLoading: boolean;
}

const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.666 3.888A2.25 2.25 0 0 0 13.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 0 1-2.25 2.25h-1.5a2.25 2.25 0 0 1-2.25-2.25v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 0 1-2.25 2.25H6.75A2.25 2.25 0 0 1 4.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 0 1 1.927-.184"
    />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m4.5 12.75 6 6 9-13.5"
    />
  </svg>
);

export const ProposalOutput: React.FC<ProposalOutputProps> = ({ proposal, isLoading }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(proposal);
    setCopied(true);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
          <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
          <p className="mt-4 text-lg">Generating your proposal...</p>
          <p className="text-sm">This may take a moment.</p>
        </div>
      );
    }

    if (!proposal) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-16 h-16 mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
            />
          </svg>
          <h3 className="text-xl font-semibold">Your proposal will appear here</h3>
          <p className="mt-2 max-w-sm">
            Fill in the details on the left and click "Generate Proposal" to see the magic happen.
          </p>
        </div>
      );
    }

    return (
      <div className="relative h-full">
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 p-2 bg-gray-700/50 rounded-md hover:bg-gray-600/50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
          aria-label="Copy to clipboard"
        >
          {copied ? (
            <CheckIcon className="w-5 h-5 text-green-400" />
          ) : (
            <ClipboardIcon className="w-5 h-5 text-gray-400" />
          )}
        </button>
        <pre className="h-full overflow-y-auto whitespace-pre-wrap font-sans bg-gray-900 p-4 rounded-md text-gray-300 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
          {proposal}
        </pre>
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-2xl font-bold text-indigo-400 mb-4 flex-shrink-0">Generated Proposal</h2>
      <div className="flex-grow min-h-0">{renderContent()}</div>
    </div>
  );
};
