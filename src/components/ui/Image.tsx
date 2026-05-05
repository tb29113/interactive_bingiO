import { Image as ImageIcon } from "lucide-react";

export function Image({ src, alt = "", className = "" }: any) {
    if (!src) {
        return (
            <div
                className={`flex items-center justify-center bg-slate-800 border border-slate-700 rounded-xl ${className}`}
            >
                <ImageIcon className="w-10 h-10 text-gray-500" />
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={`object-cover rounded-xl ${className}`}
        />
    );
}