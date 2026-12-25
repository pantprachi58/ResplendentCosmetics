import Breadcrumb from "@/components/treatment/Breadcrumb";
import TreatmentHero from "@/components/treatment/TreatmentHero";
import BeforeAfter from "@/components/treatment/BeforeAfter";
import RegenerativeTreatments from "@/components/treatment/RegenerativeTreatments";
import ProcessSteps from "@/components/treatment/ProcessSteps";
import CalloutBanner from "@/components/treatment/CalloutBanner";
import CtaBand from "@/components/treatment/CtaBand";
import {
  genderReassignmentCta,
  genderReassignmentHero,
  genderReassignmentMeta,
  genderReassignmentPrivacy,
  genderReassignmentProcess,
  regenerativeTreatments,
} from "@/data/treatments/gender-reassignment";
import { treatmentsCrumb } from "@/data/treatments/shared";
import { beforeAfter } from "@/data/treatments/beforeAfter";
import ui from "@/components/shared/ui.module.css";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: genderReassignmentMeta.title,
  description: genderReassignmentMeta.description,
  path: "/treatments/gender-reassignment",
  image: genderReassignmentHero.image,
});

export default function GenderReassignmentPage() {
  return (
    <main className={ui.page}>
      <Breadcrumb current={genderReassignmentHero.breadcrumb} trail={treatmentsCrumb} />
      <TreatmentHero data={genderReassignmentHero} />
      <BeforeAfter data={beforeAfter["gender-reassignment"]} />
      <RegenerativeTreatments data={regenerativeTreatments} />
      <ProcessSteps data={genderReassignmentProcess} />
      <CalloutBanner data={genderReassignmentPrivacy} />
      <CtaBand data={genderReassignmentCta} />
    </main>
  );
}
