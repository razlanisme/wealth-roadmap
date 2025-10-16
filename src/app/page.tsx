import Link from "next/link";

export default function Home() {
  return (
    <div className="container py-12">
      <div className="flex flex-col items-center justify-center space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Welcome to <span className="text-primary-600">Wealth Roadmap</span>
          </h1>
          <p className="mx-auto max-w-[700px] text-lg text-gray-600 md:text-xl">
            Your comprehensive financial planning companion. Build your path to financial freedom
            with personalized roadmaps and actionable insights.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link href="/roadmap" className="btn-primary">
            Get Started
          </Link>
          <Link href="#features" className="btn-secondary">
            Learn More
          </Link>
        </div>

        <div className="mt-16 grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="card">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
              <svg
                className="h-6 w-6 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold">Visual Planning</h3>
            <p className="text-sm text-gray-600">
              Create interactive financial roadmaps with intuitive visual tools
            </p>
          </div>

          <div className="card">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-secondary-100">
              <svg
                className="h-6 w-6 text-secondary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold">Track Progress</h3>
            <p className="text-sm text-gray-600">
              Monitor your financial goals and milestones in real-time
            </p>
          </div>

          <div className="card">
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-success-100">
              <svg
                className="h-6 w-6 text-success-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="mb-2 text-lg font-semibold">Smart Insights</h3>
            <p className="text-sm text-gray-600">
              Get personalized recommendations based on your financial situation
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
