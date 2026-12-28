'use client';

import { USE_MOCK_API } from '@/lib/utils/dataMode';

export default function DataModeNotice() {
  if (USE_MOCK_API) {
    return (
      <div
        role="status"
        className="border-b border-amber-300 bg-amber-50 px-4 py-2 text-center text-sm font-medium text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100"
      >
        Demo mode: sample data only — not current or official emergency information.
      </div>
    );
  }

  return (
    <div
      role="status"
      className="border-b border-green-300 bg-green-50 px-4 py-2 text-center text-sm font-medium text-green-950 dark:border-green-700 dark:bg-green-950 dark:text-green-100"
    >
      Live API mode — data is requested from the configured API, not sample data.
    </div>
  );
}
