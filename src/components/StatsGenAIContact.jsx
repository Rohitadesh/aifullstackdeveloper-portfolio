import { Button } from "@mui/material";

export default function StatsGenAIContact() {
  return (
    <section className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm sm:p-6 lg:col-span-3">
        <h3 className="text-3xl font-black">4+</h3>
        <p className="text-sm text-slate-500">Years Experience</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm sm:p-6 lg:col-span-3">
        <h3 className="text-3xl font-black">10+</h3>
        <p className="text-sm text-slate-500">Projects Completed</p>
      </div>

      <div
        id="genai"
        className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm sm:p-6 lg:col-span-3"
      >
        <h3 className="mb-2 text-xl font-black">GenAI & AI Tools</h3>

        <p className="text-sm leading-6 text-slate-600">
          Learning RAG, LangChain, embeddings, vector search and LLM application
          development.
        </p>
      </div>

      <div
        id="contact"
        className="rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm sm:p-6 lg:col-span-3"
      >
        <h3 className="text-xl font-black">Let’s build something amazing!</h3>

        <p className="mt-2 text-sm text-slate-600">
          Open to new opportunities and projects.
        </p>

        <Button
          fullWidth
          variant="contained"
          className="!mt-5 !rounded-2xl !bg-violet-600 !normal-case sm:!w-auto"
        >
          Get In Touch
        </Button>
      </div>
    </section>
  );
}
