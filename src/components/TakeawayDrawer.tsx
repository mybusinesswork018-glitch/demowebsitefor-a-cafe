import { useState } from 'react';
import {
  ArrowUpRight,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CAFE_INFO, MenuItem } from '../data/cafeData';
import type { TranslationBundle } from '../i18n/translations';

export type ItemPrepOption = 'Standard' | 'Less Sugar' | 'Extra Spicy' | 'Jain Prep';

export interface BagLine {
  item: MenuItem;
  quantity: number;
  prep?: ItemPrepOption;
}

interface TakeawayDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagLine[];
  onUpdateQty: (id: string, delta: number) => void;
  onUpdatePrep: (id: string, prep: ItemPrepOption) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
  t: TranslationBundle['drawer'];
  menuItemsText: TranslationBundle['menu']['items'];
}

const PREP_OPTIONS: ItemPrepOption[] = [
  'Standard',
  'Less Sugar',
  'Extra Spicy',
  'Jain Prep',
];

export function TakeawayDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onUpdatePrep,
  onRemoveItem,
  onClearBag,
  t,
  menuItemsText,
}: TakeawayDrawerProps) {
  const [serviceMode, setServiceMode] = useState<
    'Takeaway' | 'Dine-in' | 'Group'
  >('Takeaway');
  const [guestCount, setGuestCount] = useState<'2' | '4' | '6' | '8+'>('2');
  const [pickupWindow, setPickupWindow] = useState<
    'In 15 mins' | 'In 30 mins' | 'In 1 hour' | 'Evening (7–9 PM)'
  >('In 15 mins');
  const [guestName, setGuestName] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, line) => sum + line.item.price * line.quantity,
    0
  );

  const buildWhatsAppOrderUrl = () => {
    const orderLines = items
      .map((line) => {
        const displayName = menuItemsText[line.item.id]?.name ?? line.item.name;
        const prepText =
          line.prep && line.prep !== 'Standard'
            ? ` [${t.prepOptions[line.prep]}]`
            : '';
        return `- ${line.quantity}x ${displayName}${prepText} (₹${
          line.item.price * line.quantity
        })`;
      })
      .join('\n');

    const windowLabel = t.arrivalOptions[pickupWindow];
    const guestLabel = t.guestOptions[guestCount];
    const serviceLabel =
      serviceMode === 'Takeaway'
        ? `${t.modes.Takeaway} (${windowLabel})`
        : serviceMode === 'Dine-in'
        ? `${t.modes['Dine-in']} (${guestLabel} · ${windowLabel})`
        : `${t.modes.Group} (${guestLabel} · ${windowLabel})`;

    const message = [
      `Hello ${CAFE_INFO.name}!`,
      `Order Type: ${serviceLabel}`,
      guestName.trim() ? `Name: ${guestName.trim()}` : null,
      '',
      items.length > 0
        ? 'Order Items:\n' + orderLines
        : 'I would like to place a cafe order / reserve a table.',
      items.length > 0 ? `\n${t.subtotalLabel}: ₹${subtotal}` : null,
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
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="takeaway-drawer-title"
    >
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-[#15100D] text-[#F5EFE6] h-full flex flex-col border-l border-[#D4A359]/20 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#D4A359]/15 flex items-center justify-between gap-3">
          <div>
            <h2
              id="takeaway-drawer-title"
              className="font-serif text-2xl font-semibold text-[#F5EFE6]"
            >
              {t.title}
            </h2>
            <p className="text-xs text-[#C7B8A5] mt-0.5">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeAria}
            className="w-10 h-10 inline-flex items-center justify-center rounded-md hover:bg-[#241B15] text-[#F5EFE6] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Service Mode Switch */}
        <div className="px-6 pt-5 space-y-3">
          <div className="grid grid-cols-3 gap-1 p-1 bg-[#0E0B09] border border-[#D4A359]/15 rounded-lg">
            {(
              [
                { key: 'Takeaway', label: t.modes.Takeaway },
                { key: 'Dine-in', label: t.modes['Dine-in'] },
                { key: 'Group', label: t.modes.Group },
              ] as const
            ).map((mode) => (
              <button
                key={mode.key}
                type="button"
                onClick={() => setServiceMode(mode.key)}
                className={`py-2 px-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap truncate ${
                  serviceMode === mode.key
                    ? 'bg-[#D4A359] text-[#120D0A] font-semibold'
                    : 'text-[#C7B8A5] hover:text-[#F5EFE6]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="pickup-window"
                className="block text-[11px] font-medium text-[#C7B8A5] mb-1"
              >
                {t.arrivalLabel}
              </label>
              <select
                id="pickup-window"
                value={pickupWindow}
                onChange={(e) =>
                  setPickupWindow(
                    e.target.value as
                      | 'In 15 mins'
                      | 'In 30 mins'
                      | 'In 1 hour'
                      | 'Evening (7–9 PM)'
                  )
                }
                className="w-full px-3 py-2 text-xs bg-[#0E0B09] text-[#F5EFE6] border border-[#D4A359]/20 rounded-md focus:outline-none focus:border-[#D4A359]"
              >
                <option value="In 15 mins">{t.arrivalOptions['In 15 mins']}</option>
                <option value="In 30 mins">{t.arrivalOptions['In 30 mins']}</option>
                <option value="In 1 hour">{t.arrivalOptions['In 1 hour']}</option>
                <option value="Evening (7–9 PM)">
                  {t.arrivalOptions['Evening (7–9 PM)']}
                </option>
              </select>
            </div>

            {serviceMode !== 'Takeaway' ? (
              <div>
                <label
                  htmlFor="guest-count"
                  className="block text-[11px] font-medium text-[#C7B8A5] mb-1"
                >
                  {t.guestsLabel}
                </label>
                <select
                  id="guest-count"
                  value={guestCount}
                  onChange={(e) =>
                    setGuestCount(e.target.value as '2' | '4' | '6' | '8+')
                  }
                  className="w-full px-3 py-2 text-xs bg-[#0E0B09] text-[#F5EFE6] border border-[#D4A359]/20 rounded-md focus:outline-none focus:border-[#D4A359]"
                >
                  <option value="2">{t.guestOptions['2']}</option>
                  <option value="4">{t.guestOptions['4']}</option>
                  <option value="6">{t.guestOptions['6']}</option>
                  <option value="8+">{t.guestOptions['8+']}</option>
                </select>
              </div>
            ) : (
              <div className="flex items-end">
                <p className="text-[11px] text-[#B8A793] pb-2 leading-tight">
                  {t.takeawayNote}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bag Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#D4A359]/25 rounded-lg bg-[#1C1511]/60 px-6">
              <ShoppingBag
                className="w-8 h-8 text-[#D4A359] mx-auto mb-3"
                strokeWidth={1.5}
              />
              <p className="font-serif text-xl font-medium text-[#F5EFE6]">
                {t.emptyTitle}
              </p>
              <p className="text-sm text-[#C7B8A5] mt-1.5 leading-relaxed">
                {t.emptyBody}
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs text-[#C7B8A5]">
                <span>{t.selectedCount(items.length)}</span>
                <button
                  type="button"
                  onClick={onClearBag}
                  className="underline hover:text-[#D4A359] cursor-pointer"
                >
                  {t.clearAll}
                </button>
              </div>

              <ul className="divide-y divide-[#D4A359]/15 border-t border-b border-[#D4A359]/15">
                {items.map(({ item, quantity, prep = 'Standard' }) => {
                  const displayName = menuItemsText[item.id]?.name ?? item.name;
                  return (
                    <li key={item.id} className="py-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#F5EFE6] leading-snug">
                            {displayName}
                          </p>
                          <p className="text-xs text-[#C7B8A5] mt-0.5 tabular-nums">
                            ₹{item.price} {t.each}
                          </p>
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0">
                          <div className="inline-flex items-center border border-[#D4A359]/25 rounded-md bg-[#0E0B09]">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${displayName}`}
                              onClick={() => onUpdateQty(item.id, -1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${displayName}`}
                              onClick={() => onUpdateQty(item.id, 1)}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#F5EFE6] hover:bg-[#241B15] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="w-12 text-right text-sm font-semibold tabular-nums text-[#D4A359]">
                            ₹{item.price * quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Remove ${displayName}`}
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1.5 text-[#C7B8A5] hover:text-red-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Per-item prep customization */}
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor={`prep-${item.id}`}
                          className="text-[11px] text-[#9E8D79]"
                        >
                          {t.preferenceLabel}
                        </label>
                        <select
                          id={`prep-${item.id}`}
                          value={prep}
                          onChange={(e) =>
                            onUpdatePrep(
                              item.id,
                              e.target.value as ItemPrepOption
                            )
                          }
                          className="px-2.5 py-1 text-[11px] bg-[#0E0B09] text-[#F5EFE6] border border-[#D4A359]/20 rounded focus:outline-none focus:border-[#D4A359]"
                        >
                          {PREP_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {t.prepOptions[opt]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          {/* Optional Guest Details */}
          <div className="space-y-3 pt-2">
            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-medium text-[#C7B8A5] mb-1"
              >
                {t.nameLabel}
              </label>
              <input
                id="guest-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0E0B09] text-[#F5EFE6] placeholder:text-[#7D6E5D] border border-[#D4A359]/20 rounded-md focus:outline-none focus:border-[#D4A359]"
              />
            </div>
            <div>
              <label
                htmlFor="order-notes"
                className="block text-xs font-medium text-[#C7B8A5] mb-1"
              >
                {t.notesLabel}
              </label>
              <input
                id="order-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.notesPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#0E0B09] text-[#F5EFE6] placeholder:text-[#7D6E5D] border border-[#D4A359]/20 rounded-md focus:outline-none focus:border-[#D4A359]"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-5 border-t border-[#D4A359]/15 bg-[#0E0B09] space-y-3">
          {items.length > 0 && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#C7B8A5]">{t.subtotalLabel}</span>
              <span className="font-serif text-2xl font-semibold text-[#D4A359] tabular-nums">
                ₹{subtotal}
              </span>
            </div>
          )}

          <a
            href={buildWhatsAppOrderUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D4A359] text-[#120D0A] rounded-md hover:bg-[#E2B66E] transition-colors"
          >
            <span>{t.sendWhatsapp(t.modes[serviceMode])}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={CAFE_INFO.phoneHref}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium border border-[#D4A359]/25 text-[#F5EFE6] rounded-md hover:bg-[#1C1511] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4A359]" />
            <span>
              {t.callLabel} {CAFE_INFO.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default TakeawayDrawer;
