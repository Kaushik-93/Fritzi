import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle, RefreshCw, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface ErrorBoundaryProps {
  /** Child subtree protected by the error boundary. */
  children: ReactNode
}

interface ErrorBoundaryState {
  /** Whether an unhandled rendering error has been caught. */
  hasError: boolean
  /** Captured error instance for diagnostics and optional display. */
  error: Error | null
}

/**
 * Top-level React ErrorBoundary for Fritzi.
 * Catches unexpected rendering errors gracefully, reassures learners that their
 * browser-local IndexedDB progress is intact, and offers one-click recovery.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  }

  /** Transition boundary into fallback state when a descendant throws. */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  /** Log error details to the console for local debugging without sending data anywhere. */
  override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('[Fritzi] Unhandled UI error:', error, errorInfo.componentStack)
  }

  /** Attempt an in-place reset of the React tree without a full page reload. */
  private handleReset = (): void => {
    this.setState({ hasError: false, error: null })
  }

  /** Perform a clean browser reload to recover from stale state or chunk errors. */
  private handleReload = (): void => {
    window.location.reload()
  }

  override render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5 py-12 text-foreground">
        <Card className="w-full max-w-md border-border bg-card shadow-sm">
          <CardHeader className="space-y-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
              <AlertTriangle className="size-5" aria-hidden="true" />
            </div>
            <CardTitle className="font-editorial text-2xl font-normal text-foreground">
              Something went unexpectedly wrong
            </CardTitle>
            <CardDescription className="text-sm leading-relaxed text-muted-foreground">
              Fritzi ran into a rendering issue on this screen. Reloading will restore a
              clean session right away.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            <div className="flex items-start gap-2.5 rounded-lg border border-border bg-secondary/50 p-3.5 text-xs leading-relaxed text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
              <span>
                <strong className="font-medium text-foreground">Your progress is safe.</strong> All
                streaks, XP, and SM-2 vocabulary reviews remain safely stored in your browser’s
                local IndexedDB.
              </span>
            </div>

            {this.state.error?.message && (
              <p className="rounded-md bg-muted/60 px-3 py-2 font-mono text-[11px] text-muted-foreground break-words">
                {this.state.error.message}
              </p>
            )}
          </CardContent>

          <CardFooter className="flex flex-wrap items-center gap-2.5">
            <Button type="button" onClick={this.handleReload}>
              <RefreshCw className="size-4" aria-hidden="true" />
              Reload Fritzi
            </Button>
            <Button type="button" variant="outline" onClick={this.handleReset}>
              Try Again
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }
}
