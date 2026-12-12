import { useForm, ValidationError } from "@formspree/react";

export default function ModuloContatti() {
  const [state, handleSubmit] = useForm("mqpbpbea");
  if (state.succeeded) {
    return <p className="text-lg">Grazie, ti risponderò al più presto!</p>;
  }
  return (
    <form onSubmit={handleSubmit} className="grid max-w-xl gap-4">
        <input 
          id="email" 
          type="email" 
          name="email"
          required
          placeholder="Email address"
          className="w-full rounded-lg border border-line bg-white px-4 py-3" 
        />

      <ValidationError prefix="Email" field="email" errors={state.errors} />
      <textarea 
        id="message" 
        name="message" 
        required
        rows={6}
        placeholder="Messaggio..."
        className="field-sizing-content w-full min-h-[calc(3lh+26px)] max-h-[calc(6lh+26px)] rounded-lg border border-line bg-white px-4 py-3"/>
      <ValidationError prefix="Message" field="message" errors={state.errors} />
      <button
        type="submit"
        disabled={state.submitting}
        className="justify-self-start rounded-full bg-cobalt px-6 py-3 font-semibold text-white hover:bg-ink disabled:opacity-50"
      >
        {state.submitting ? 'Invio in corso…' : 'Invia'}
      </button>
    </form>
  );
}
