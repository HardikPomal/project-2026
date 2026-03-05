"use client";

import { useRef, useState, KeyboardEvent, ClipboardEvent, ChangeEvent } from "react";

interface OtpInputProps {
    length?: number;
    value: string;
    onChange: (value: string) => void;
}

export default function OtpInput({ length = 6, value, onChange }: OtpInputProps) {
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const focusInput = (index: number) => {
        const input = inputs.current[index];
        if (input) {
            input.focus();
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const char = e.target.value;

        // Only allow numbers
        if (!/^\d*$/.test(char)) return;

        // Handle single character input
        if (char.length <= 1) {
            const newValue = value.split("");
            newValue[index] = char;
            const combined = newValue.join("").substring(0, length);
            onChange(combined);

            // Move to next input if character was entered
            if (char !== "" && index < length - 1) {
                focusInput(index + 1);
            }
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace") {
            if (!value[index] && index > 0) {
                // If empty and backspace pressed, move to previous
                focusInput(index - 1);
            }
            // If current has value, it will be cleared by onChange naturally, but we want to handle the focus logic
            // Actually, onChange handles the value update.
        } else if (e.key === "ArrowLeft" && index > 0) {
            focusInput(index - 1);
        } else if (e.key === "ArrowRight" && index < length - 1) {
            focusInput(index + 1);
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
        if (pastedData) {
            onChange(pastedData);
            focusInput(Math.min(pastedData.length, length - 1));
        }
    };

    return (
        <div className="flex gap-2 sm:gap-3 justify-center">
            {Array.from({ length }).map((_, index) => (
                <input
                    key={index}
                    ref={(el) => {
                        inputs.current[index] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value[index] || ""}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className="w-10 h-10 sm:w-12 sm:h-12 text-center h6-text bg-base-100 dark:bg-dark-base-100 border-0 ring-1 ring-inset ring-base-300 dark:ring-dark-base-300 hover:ring-primary-700 dark:hover:ring-dark-primary-700 focus:ring-2 focus:ring-primary-500 dark:focus:ring-dark-primary-500 focus:bg-base-50 dark:focus:bg-dark-base-50 rounded-xl outline-none transition-all duration-200 shadow-sm text-base-950 dark:text-dark-base-950"
                />
            ))}
        </div>
    );
}
