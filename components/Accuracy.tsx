import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'

export default function Accuracy({ accuracy }: { accuracy: number }) {
  // function receives accuracy as a number and returns a string
  // if accuracy has no decimals, add ".0" to the end
  // if accuracy has decimals, return accuracy with one decimal
  const getFormattedAccuracy = (accuracy: number): string => {
    if (accuracy % 1 === 0) {
      return `${accuracy}.0`
    } else {
      return `${accuracy.toFixed(1)}`
    }
  }

  // Get gradient color based on accuracy
  const getGradientColor = (accuracy: number): string => {
    if (accuracy >= 60) {
      return 'from-green-500 to-green-600'
    } else if (accuracy > 50) {
      return 'from-lime-500 to-lime-600'
    } else if (accuracy === 50) {
      return 'from-yellow-500 to-yellow-600'
    } else if (accuracy >= 40) {
      return 'from-orange-500 to-orange-600'
    } else {
      return 'from-red-500 to-red-600'
    }
  }

  return (
    <div className="flex flex-col gap-1.5 min-w-[120px]">
      <div className={cn(
        "flex items-center justify-center gap-1",
        "text-sm font-medium"
      )}>
        {accuracy !== undefined && accuracy !== null ? (
          <span className="font-semibold tabular-nums">
            {getFormattedAccuracy(accuracy)}
          </span>
        ) : (
          <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
        )}
        <span className="text-muted-foreground">%</span>
      </div>
      {accuracy !== undefined && accuracy !== null && (
        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-muted border border-border/40">
          <div
            className={cn(
              "h-full rounded-full bg-linear-to-r transition-all duration-500",
              getGradientColor(accuracy)
            )}
            style={{ width: `${accuracy}%` }}
          />
        </div>
      )}
    </div>
  )
}
