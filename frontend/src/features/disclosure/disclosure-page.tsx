import { ArrowUpRight } from 'lucide-react';
import AppLink from '@/components/ui/navigation/app-link';
import Navbar from '@/components/layout/navigation/navbar';
import { disclosureLink } from '@/components/layout/navigation/navigation-config';

const documentBase = 'https://psspublicschool.com/wp-content/uploads/2020/11/';
const documents = [
  ['Calendar 2022–23', 'CALENDER%202022-23%20%281%29.pdf'],
  ['Fee', 'FEE2022-23.pdf'],
  ['PTC Members', 'PTC%20MEMBERS.pdf'],
  ['Affiliation', 'AFFILIATION.pdf'],
  ['DEO Certificate', 'DEO1.pdf'],
  ['Fire & Safety Certificate', 'FIRE.pdf'],
  ['NOC', 'NOC%20%281%29.pdf'],
  ['Water Health & Sanitation Certificate', 'WATER1.pdf'],
  ['Society Certificate', 'SOCIETY.pdf'],
  ['Result', 'RESULT.pdf'],
  ['Building Safety Certificate', 'BUILDING%20SAFTY.pdf'],
  ['Building Fitness Certificate', 'building%20fitness%20certificate.pdf'],
  ['Sanitation Certificate', 'sanitation%20certificate.pdf'],
];

export default function DisclosurePage() {
  return (
    <div className="bubbly-theme isolate min-h-screen bg-school-ivory font-body text-school-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: 'linear-gradient(180deg, rgb(245 242 234 / 88%), rgb(245 242 234 / 72%) 38%, rgb(245 242 234 / 45%)), url(/assets/images/hero-campus-courtyard.jpg)' }}
      />
      <Navbar currentPage={disclosureLink.href} />
      <main id="main-content" className="school-container pb-12 pt-6 sm:pb-16 sm:pt-8">
        <header className="mx-auto flex min-h-40 max-w-4xl items-end py-8 text-school-navy sm:min-h-56 sm:py-10">
          <h1 id="disclosure-title" className="max-w-4xl font-editorial text-4xl leading-tight sm:text-6xl">
            {disclosureLink.label}
          </h1>
        </header>
        <div className="mx-auto max-w-4xl">
          <div className="overflow-hidden rounded-school-panel border border-school-line bg-school-paper">
            <table aria-labelledby="disclosure-title" className="w-full text-left">
              <thead className="bg-school-navy text-white">
                <tr>
                  <th scope="col" className="px-4 py-4 sm:px-7">Document Name</th>
                  <th scope="col" className="px-4 py-4 text-right sm:px-7">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-school-line">
                {documents.map(([name, file]) => (
                  <tr key={file}>
                    <th scope="row" className="px-4 py-3 font-semibold sm:px-7">{name}</th>
                    <td className="px-4 py-1 text-right sm:px-7">
                      <AppLink
                        href={documentBase + file}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${name} (PDF, opens in a new tab)`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-2.5 font-bold text-school-navy underline-offset-4 hover:underline focus-visible:outline"
                      >
                        Open <ArrowUpRight aria-hidden="true" className="size-4" />
                      </AppLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
