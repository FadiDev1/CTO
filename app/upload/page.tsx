import { redirect } from "next/navigation";
import CsvUpload from "@/components/CsvUpload";

export default async function UploadPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;
  const sessionId = params.session_id;

  if (!sessionId) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Upload Your Amazon Order History
          </h1>
          <p className="text-xl text-gray-300">
            Payment successful! Now upload your CSV to generate your report.
          </p>
        </div>

        <CsvUpload sessionId={sessionId} />
      </div>
    </div>
  );
}
