import Image from "next/image"

const details = [
  { label: "From", value: "Hanoi" },
  { label: "To", value: "Mui Ne" },
  { label: "Flight", value: "VN235" },
  { label: "Date", value: "15 Jul 2026" },
  { label: "Seat", value: "99A" },
  { label: "Boarding", value: "10:15" },
]

export function FlightTicket() {
  return (
    <figure className="w-full">
      <div className="relative mx-auto w-full max-w-2xl rounded-xl border border-border bg-card p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)]">
        <div className="overflow-hidden rounded-lg">
          <Image
            src="/images/boarding-pass.jpeg"
            alt="Vietnam Airlines Economy Class boarding pass from Hanoi to Mui Ne for Melanie, flight VN235 on 15 July 2026, seat 99A"
            width={1600}
            height={680}
            className="h-auto w-full"
            priority
          />
        </div>
      </div>

      <figcaption className="mx-auto mt-8 grid w-full max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-6">
        {details.map((d) => (
          <div key={d.label} className="bg-card px-3 py-4 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {d.label}
            </div>
            <div className="mt-1 font-mono text-sm font-medium text-foreground">{d.value}</div>
          </div>
        ))}
      </figcaption>
    </figure>
  )
}
