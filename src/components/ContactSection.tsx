import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';

interface SavedBooking {
  id: string;
  name: string;
  contact: string;
  neighborhood: string;
  roomSize: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'atrio_visit_booking_v1';

const NEIGHBORHOODS = [
  'Bandra / Khar',
  'Worli / Lower Parel',
  'Powai / Chandivali',
  'Juhu / Versova',
  'South Mumbai',
  'Other Mumbai suburb',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [neighborhood, setNeighborhood] = useState(NEIGHBORHOODS[0]);
  const [roomSize, setRoomSize] = useState('350–550 sq ft');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [savedBooking, setSavedBooking] = useState<SavedBooking | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedBooking(JSON.parse(raw) as SavedBooking);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (trimmedContact.length < 5) {
      setError('Please enter a valid phone number or email address.');
      return;
    }

    setError('');
    const booking: SavedBooking = {
      id: `ATR-${Math.floor(1000 + Math.random() * 9000)}`,
      name: trimmedName,
      contact: trimmedContact,
      neighborhood,
      roomSize,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
    } catch {
      // Ignore storage errors
    }
    setSavedBooking(booking);
  };

  const handleReset = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setSavedBooking(null);
    setName('');
    setContact('');
    setNotes('');
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F4EC] py-20 text-[#14181F] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Studio details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14181F]/60">
              Mumbai Studio
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              Start with a free visit.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#14181F]/75">
              We bring timber, linen, and lighting samples straight to your living
              room, laser-measure the hall, and send a fixed 5-week build quote
              within 48 hours.
            </p>

            <div className="mt-10 space-y-5 border-t border-[#14181F]/15 pt-8 text-sm">
              <a
                href="tel:+912248903140"
                className="flex items-center gap-3 font-medium text-[#14181F] transition-opacity hover:opacity-70"
              >
                <Phone className="h-4 w-4 text-[#14181F]/65" />
                <span>+91 22 4890 3140</span>
              </a>
              <a
                href="mailto:hello@atrio.studio"
                className="flex items-center gap-3 font-medium text-[#14181F] transition-opacity hover:opacity-70"
              >
                <Mail className="h-4 w-4 text-[#14181F]/65" />
                <span>hello@atrio.studio</span>
              </a>
              <div className="flex items-start gap-3 text-[#14181F]/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14181F]/65" />
                <span>
                  Unit 4B, Raghuvanshi Mills Compound, Lower Parel, Mumbai 400013
                </span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive booking form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#14181F]/10 bg-white p-6 shadow-sm sm:p-10">
              {savedBooking ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EBC32E]/25 text-[#14181F]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14181F]/55">
                      Request {savedBooking.id} · {savedBooking.submittedAt}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight">
                      Visit request received, {savedBooking.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#14181F]/75">
                      Our senior site architect will reach out via{' '}
                      <span className="font-semibold text-[#14181F]">
                        {savedBooking.contact}
                      </span>{' '}
                      within 24 hours to confirm your measurement slot in{' '}
                      <span className="font-semibold text-[#14181F]">
                        {savedBooking.neighborhood}
                      </span>
                      .
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#F7F4EC] p-4 text-sm text-[#14181F]/80">
                    <div className="flex justify-between py-1">
                      <span className="text-[#14181F]/55">Room size</span>
                      <span className="font-medium">{savedBooking.roomSize}</span>
                    </div>
                    {savedBooking.notes && (
                      <div className="mt-2 border-t border-[#14181F]/10 pt-2">
                        <span className="block text-xs text-[#14181F]/55">Notes</span>
                        <p className="mt-0.5">{savedBooking.notes}</p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-[#14181F]/20 px-5 py-2.5 text-sm font-medium text-[#14181F] transition-colors hover:bg-[#F7F4EC]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="atrio-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14181F]/70"
                      >
                        Your name
                      </label>
                      <input
                        id="atrio-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Mehta"
                        required
                        className="mt-2 w-full rounded-xl border border-[#14181F]/15 bg-[#F7F4EC]/50 px-4 py-3 text-sm text-[#14181F] placeholder:text-[#14181F]/40 focus:border-[#14181F] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#14181F] focus-visible:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="atrio-contact"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14181F]/70"
                      >
                        Phone or email
                      </label>
                      <input
                        id="atrio-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+91 98200 12345"
                        required
                        className="mt-2 w-full rounded-xl border border-[#14181F]/15 bg-[#F7F4EC]/50 px-4 py-3 text-sm text-[#14181F] placeholder:text-[#14181F]/40 focus:border-[#14181F] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#14181F] focus-visible:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="atrio-neighborhood"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14181F]/70"
                      >
                        Neighborhood
                      </label>
                      <select
                        id="atrio-neighborhood"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#14181F]/15 bg-[#F7F4EC]/50 px-4 py-3 text-sm text-[#14181F] focus:border-[#14181F] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#14181F] focus-visible:outline-none"
                      >
                        {NEIGHBORHOODS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="atrio-size"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#14181F]/70"
                      >
                        Living room size
                      </label>
                      <select
                        id="atrio-size"
                        value={roomSize}
                        onChange={(e) => setRoomSize(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-[#14181F]/15 bg-[#F7F4EC]/50 px-4 py-3 text-sm text-[#14181F] focus:border-[#14181F] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#14181F] focus-visible:outline-none"
                      >
                        <option value="Under 350 sq ft">Under 350 sq ft</option>
                        <option value="350–550 sq ft">350–550 sq ft</option>
                        <option value="550+ sq ft">550+ sq ft</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="atrio-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#14181F]/70"
                    >
                      What are you hoping to build? (Optional)
                    </label>
                    <textarea
                      id="atrio-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Bare builder shell in Worli, looking for fluted walnut wall, sofa, and layered lighting..."
                      className="mt-2 w-full resize-none rounded-xl border border-[#14181F]/15 bg-[#F7F4EC]/50 px-4 py-3 text-sm text-[#14181F] placeholder:text-[#14181F]/40 focus:border-[#14181F] focus:bg-white focus-visible:ring-2 focus-visible:ring-[#14181F] focus-visible:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-sm font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <span className="text-xs text-[#14181F]/55">
                      No obligation · Sample box brought to your home
                    </span>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14181F] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#232A35] active:scale-[0.99] sm:w-auto"
                    >
                      <span>Request free visit</span>
                      <Send className="h-4 w-4 text-[#EBC32E]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
