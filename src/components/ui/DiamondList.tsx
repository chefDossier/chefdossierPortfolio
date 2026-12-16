/** Liste à puces losanges framboise (points clés), séparée par des filets. Pour fond clair. */
export default function DiamondList({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item} className="flex gap-4 border-t border-noir/15 py-[22px] text-[17px] leading-relaxed">
          <span aria-hidden className="mt-1.5 h-3 w-3 shrink-0 rotate-45 bg-framboise" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
