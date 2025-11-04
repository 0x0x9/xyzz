
'use client';

import { Button } from "../ui/button";

interface ResultCardProps {
    resultText: string;
    onApply: () => void;
    onCopy: () => void;
}

export function ResultCard({ resultText, onApply, onCopy }: ResultCardProps) {
    return (
        <div className="mt-4 p-4 rounded-lg bg-black/10 border border-white/15 w-full">
            <p className="text-white/90">{resultText}</p>
            <div className="mt-4 flex justify-end gap-2">
                <Button variant="secondary" onClick={onCopy}>Copier</Button>
                <Button onClick={onApply}>Appliquer</Button>
            </div>
        </div>
    );
}
