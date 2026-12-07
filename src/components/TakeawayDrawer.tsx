import { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowUpRight, Phone } from 'lucide-react';
import { CAFE_INFO, MenuItem } from '../data/cafeData';

export interface BagLine {
  item: MenuItem;
  quantity: number;
}

interface TakeawayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagLine[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export function TakeawayDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: TakeawayDrawerProps) {
  const [serviceMode, setServiceMode] = useState<'Takeaway' | 'Dine-in'>('Takeaway');
  const [guestName, setGuestName] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, line) => sum + line.item.price * line.quantity,
    0
  );

  const buildWhatsAppOrderUrl = () => {
    const orderLines = items
      .map(
        (line) =>
          `- ${line.quantity}x ${line.item.name} (₹${line.item.price * line.quantity})`
      )
      .join('\n');

    const message = [
      `Hello ${CAFE_INFO.name}!`,
      `Order Type: ${serviceMode}`,
      guestName.trim() ? `Name: ${guestName.trim()}` : null,
      '',
      items.length > 0 ? 'Order Items:\n' + orderLines : 'I would like to place a cafe order / reserve a table.',
      items.length > 0 ? `\nEstimated Total: ₹${subtotal}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#161514]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="takeaway-drawer-title"
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-[#F8F8F6] text-[#161514] h-full flex flex-col border-l border-[#161514]/10 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#161514]/10 flex items-center justify-between">
          <div>
            <h2
              id="takeaway-drawer-title"
              className="font-serif text-2xl font-semibold text-[#161514]"
            >
              Your Cafe Order
            </h2>
            <p className="text-xs text-[#5C5852] mt-0.5">
              Dine-in &amp; Takeaway · Ready in 10–15 mins
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md hover:bg-[#EFEFED] text-[#161514] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Service Mode Switch */}
        <div className="px-6 pt-5">
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#EFEFED] rounded-lg">
            {(['Takeaway', 'Dine-in'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setServiceMode(mode)}
                className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  serviceMode === mode
                    ? 'bg-[#FFFFFF] text-[#161514] shadow-sm'
                    : 'text-[#5C5852] hover:text-[#161514]'
                }`}
              >
                {mode === 'Takeaway' ? 'Takeaway Pickup' : 'Dine-in Table'}
              </button>
            ))}
          </div>
        </div>

        {/* Bag Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-14 text-center border border-dashed border-[#161514]/15 rounded-lg px-6">
              <ShoppingBag
                className="w-8 h-8 text-[#5C5852] mx-auto mb-3"
                strokeWidth={1.5}
              />
              <p className="font-serif text-xl font-medium text-[#161514]">
                Your order bag is empty
              </p>
              <p className="text-sm text-[#5C5852] mt-1.5 leading-relaxed">
                Add specialty brews, kulhad chai, toasties, or waffles from the
                menu, or message us directly on WhatsApp.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-[#5C5852]">
                <span>{items.length} item(s) selected</span>
                <button
                  type="button"
                  onClick={onClearBag}
                  className="underline hover:text-[#161514] cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <ul className="divide-y divide-[#161514]/10 border-t border-b border-[#161514]/10">
                {items.map(({ item, quantity }) => (
                  <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#161514] leading-snug">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5C5852] mt-0.5 tabular-nums">
                        ₹{item.price} each
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="inline-flex items-center border border-[#161514]/15 rounded-md bg-white">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.name}`}
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#161514] hover:bg-[#EFEFED] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.name}`}
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-8 h-8 inline-flex items-center justify-center text-[#161514] hover:bg-[#EFEFED] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="w-12 text-right text-sm font-semibold tabular-nums text-[#161514]">
                        ₹{item.price * quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1.5 text-[#5C5852] hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* Optional Guest Details */}
          <div className="space-y-3 pt-2">
            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-medium text-[#4A4640] mb-1"
              >
                Your Name (optional)
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Aarav Patel"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#161514]/15 rounded-md focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>
            <div>
              <label
                htmlFor="order-notes"
                className="block text-xs font-medium text-[#4A4640] mb-1"
              >
                Spice / Sugar Preference or Arrival Time
              </label>
              <input
                id="order-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Less sugar in cold brew, arriving at 5:30 PM"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#161514]/15 rounded-md focus:outline-none focus:border-[#1B3B2B]"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-5 border-t border-[#161514]/10 bg-white space-y-3">
          {items.length > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5C5852]">Estimated Subtotal</span>
              <span className="font-serif text-2xl font-semibold text-[#161514] tabular-nums">
                ₹{subtotal}
              </span>
            </div>
          )}

          <a
            href={buildWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#1B3B2B] text-[#F8F8F6] rounded-md hover:bg-[#142D20] transition-colors"
          >
            <span>Send {serviceMode} Order via WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href={CAFE_INFO.phoneHref}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium border border-[#161514]/20 text-[#161514] rounded-md hover:bg-[#F8F8F6] transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call {CAFE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
