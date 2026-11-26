export default function AnnouncementBar() {
  return (
    <div className="bg-[#090A0C]" role="region" aria-label="Announcement">
      <p className="px-4 py-2.5 text-center text-[10px] leading-relaxed tracking-[0.14em] text-[#C8CDD4] uppercase sm:text-[11px] sm:tracking-[0.22em]">
        <span className="mr-2 inline-block h-1 w-1 translate-y-[-1px] rounded-full bg-[#4F8DFF]" aria-hidden="true" />
        Next-gen technology. Free shipping on orders above ₹5,000.
      </p>
      <div className="h-px bg-gradient-to-r from-transparent via-[#4F8DFF]/80 to-transparent" />
    </div>
  )
}
