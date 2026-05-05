import {Button} from "../../components/ui/Button";
import {Section} from "../../components/ui/Section";
import {IconSend} from "@tabler/icons-react";

export function Contact() {
    return (
        <Section id="contact" className=" col-span-2">
            <div className="flex gap-4 justify-between bg-blue-100 rounded-lg p-6 ">
                <div className="flex gap-4">
                    <iconSection className="bg-blue-600 text-white flex items-center justify-center rounded-full w-16 h-16" >
                        <IconSend className="w-8 h-8" />
                    </iconSection>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-2xl font-bold">Interesse in samenwerken?</h3>
                        <p className="text-gray-700 text-lg">Ik sta open voor stages, freelance opdrachten en startersfuncties.</p>
                    </div>
                </div>

                <Button className="text-lg font-semibold">Neem contact op</Button>
            </div>
        </Section>
    );
}
