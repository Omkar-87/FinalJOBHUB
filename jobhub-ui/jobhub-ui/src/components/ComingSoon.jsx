import { useLocation } from 'react-router-dom'

/**
 * Placeholder for sidebar items that had no screen in the Stitch export
 * (Find Jobs, Saved Jobs, Recommendations, Settings).
 * Replace the <Route> element for these paths in App.jsx once you design them.
 */
export default function ComingSoon() {
  const { pathname } = useLocation()
  const name = pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ')
  return (
    <div className="w-full px-margin py-space-xl">
      <div className="flex flex-col items-center justify-center gap-space-md py-24 rounded-xl bg-surface-container-low text-center">
        <span className="material-symbols-outlined text-[40px] text-primary-container">construction</span>
        <h1 className="font-headline-md text-headline-md text-on-surface capitalize">{name}</h1>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
          This screen wasn&apos;t part of the design export yet. Add a Stitch screen for it and drop the
          page in <code className="text-primary">src/pages</code>.
        </p>
      </div>
    </div>
  )
}
