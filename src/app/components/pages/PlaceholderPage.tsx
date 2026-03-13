import { useLocation } from 'react-router';
import { Construction } from 'lucide-react';

export function PlaceholderPage() {
  const location = useLocation();
  const pageName = location.pathname.split('/').pop()?.replace(/-/g, ' ') || 'Page';

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
          <Construction className="w-9 h-9 text-slate-400" />
        </div>
        <h2 className="text-slate-900 capitalize mb-2">{pageName}</h2>
        <p className="text-sm text-slate-500 max-w-sm leading-relaxed">This module is under development. Navigate to the <strong className="text-slate-700">Performance</strong> section to see the full demo.</p>
      </div>
    </div>
  );
}
