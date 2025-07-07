import { Button } from '../../components/button'

export default function TableNoData() {
  return (
    <div className="flex flex-col items-center justify-center h-[40vh] w-full text-center text-zinc-500 bg-zinc-50 border border-dashed border-zinc-200 rounded-md">
      {/* SVG Icon */}
      <svg
        className="w-16 h-16 text-indigo-400 mb-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 13h6m2 3H7m6 4v-4m-6-3h12a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v4a2 2 0 002 2z"
        />
      </svg>

      {/* Title + Message */}
      <h3 className="text-lg font-medium text-zinc-700">No data available</h3>
      <p className="mt-1 text-sm text-zinc-500">Looks like there’s nothing to show here yet.</p>

      {/* Optional action */}
      <Button className="mt-4" variant="secondary" onClick={() => window.location.reload()}>
        Refresh
      </Button>
    </div>
  )
}
