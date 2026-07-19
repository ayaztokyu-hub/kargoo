type WorkerPageProps = {
  params: {
    id: string;
  };
};

export default function WorkerDetailsPage({
  params,
}: WorkerPageProps) {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-900">
          Worker #{params.id}
        </h1>

        <p className="mt-4 text-slate-600">
          This is the Worker Details Page.
        </p>
      </div>
    </main>
  );
}