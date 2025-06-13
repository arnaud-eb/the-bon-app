import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function EventNotFound() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-flex text-bluepurple text-2xl mb-4">
          Event not found
        </h1>
        <Link href="/events">
          <Button className="bg-cerise-500 hover:bg-cerise-800 text-white font-flex rounded-lg transition-colors duration-200">
            Back to Events
          </Button>
        </Link>
      </div>
    </div>
  );
}
