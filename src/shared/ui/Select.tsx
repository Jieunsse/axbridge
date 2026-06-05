"use client";

import { useEffect, useId, useRef, useState } from "react";
import { PhI } from "./icon";

export type SelectOption = { value: string; label: string };

const TRIGGER =
  "flex h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border-default bg-surface px-[14px] text-[15px] outline-none transition-[border-color,box-shadow] duration-150 focus:border-primary focus:shadow-[var(--ring-primary)]";
const MENU =
  "absolute left-0 right-0 top-[calc(100%+6px)] z-20 overflow-hidden rounded-[var(--radius-md)] border border-border-default bg-surface p-[6px] shadow-[var(--shadow-md)]";
const ITEM =
  "flex cursor-pointer items-center justify-between gap-2 rounded-[6px] px-[12px] py-[9px] text-[15px] text-default transition-colors";

export function Select({
  value,
  onChange,
  options,
  placeholder = "선택해 주세요",
}: {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  useEffect(() => {
    if (open) setActive(options.findIndex((o) => o.value === value));
  }, [open, options, value]);

  const choose = (v: string) => {
    onChange(v);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return setOpen(true);
      const dir = e.key === "ArrowDown" ? 1 : -1;
      setActive((i) => (i + dir + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open && active >= 0) choose(options[active].value);
      else setOpen((o) => !o);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className={TRIGGER}
      >
        <span className={selected ? "text-default" : "text-subtle"}>
          {selected ? selected.label : placeholder}
        </span>
        <PhI
          name="caret-down"
          weight="regular"
          className={`flex-none text-subtle transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul role="listbox" id={listId} className={MENU}>
          {options.map((o, i) => {
            const isSel = o.value === value;
            return (
              <li
                key={o.value || "__placeholder"}
                role="option"
                aria-selected={isSel}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(o.value);
                }}
                className={`${ITEM} ${i === active ? "bg-content" : ""} ${isSel ? "font-semibold" : ""}`}
              >
                <span>{o.label}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
