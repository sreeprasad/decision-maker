import { ComparisonTool } from '@/components/comparison-tool'

export default function Page() {
  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
            Decision Maker
          </h1>
          <p className="mt-3 text-pretty text-lg text-muted-foreground">
            Compare pros and cons side by side to make better decisions
          </p>
        </div>
        <ComparisonTool />
      </div>
    </main>
  )
}
