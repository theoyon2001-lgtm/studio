import { Loader2 } from "lucide-react"

export default function RootLoading() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-[9999]">
      <div className="relative">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <div className="absolute inset-0 h-12 w-12 rounded-full border-4 border-primary/10" />
      </div>
      <p className="mt-4 font-bold text-primary animate-pulse tracking-widest uppercase text-[10px]">
        Initializing Ticket Kinun...
      </p>
    </div>
  )
}