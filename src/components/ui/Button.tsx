import { Icon } from "lucide-react";

export function Button({ children, variant = "primary", icon = Icon, className, to}: any) {
  const base = "px-6 py-3 rounded-xl cursor-pointer transition ";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-800 focus:outline-none",
    outline: "border-2 border-gray-600 hover:border-gray-800 hover:bg-gray-50/10 focus:outline-none",
  };
  return <button className={`${base} ${styles[variant]} ${className}`}> {children}</button>;
}
