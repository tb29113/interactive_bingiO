import {IconBrandGithubFilled, IconBrandLinkedinFilled} from "@tabler/icons-react";

export function Footer() {
  return (
    <footer className="p-6 text-sm flex justify-between">
        <div className="flex flex-col gap-2">
            <h3 className="text-xl font-bold">Toon Bellens</h3>
            <p className="text-lg font-semibold text-gray-500">Software Developer & Data Engineer</p>
        </div>

        <div className="flex gap-2">
            <IconBrandLinkedinFilled className="w-16 h-16 text-gray-700 hover:text-gray-900 cursor-pointer" />
            <IconBrandGithubFilled className="w-16 h-16 text-gray-700 hover:text-gray-900 cursor-pointer" />
        </div>

        <div className="flex flex-col my-auto gap-2 ">
            <p className="text-gray-500 ">
                © {new Date().getFullYear()} Toon Bellens. Alle rechten voorbehouden.
            </p>
        </div>

    </footer>
  );
}